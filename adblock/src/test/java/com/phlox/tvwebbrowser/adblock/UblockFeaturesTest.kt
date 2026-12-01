package com.phlox.tvwebbrowser.adblock

import com.phlox.tvwebbrowser.adblock.MatchResult.BLOCK
import com.phlox.tvwebbrowser.adblock.MatchResult.NONE
import com.phlox.tvwebbrowser.adblock.TestPsl.compile
import com.phlox.tvwebbrowser.adblock.parser.FilterParser
import com.phlox.tvwebbrowser.adblock.parser.Preprocessor
import com.phlox.tvwebbrowser.adblock.parser.ScriptletFilter
import com.phlox.tvwebbrowser.adblock.parser.SkipReason
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/** The features of uBlock Origin: scriptlets, procedural filters, redirects, badfilters, the preprocessor */
class UblockFeaturesTest {

    // --- Preprocessor ---

    @Test
    fun preprocessorEvaluation() {
        assertEquals(true, Preprocessor.evaluate("env_chromium"))
        assertEquals(true, Preprocessor.evaluate("env_mobile"))
        assertEquals(false, Preprocessor.evaluate("env_firefox"))
        assertEquals(false, Preprocessor.evaluate("cap_html_filtering"))
        assertEquals(true, Preprocessor.evaluate("!cap_html_filtering"))
        assertEquals(true, Preprocessor.evaluate("env_chromium && env_mobile"))
        assertEquals(false, Preprocessor.evaluate("env_chromium && env_firefox"))
        assertEquals(true, Preprocessor.evaluate("env_firefox || env_chromium"))
        assertEquals(null, Preprocessor.evaluate("env_newthing"))
        assertEquals(false, Preprocessor.evaluate("ext_ublock"))
    }

    @Test
    fun preprocessorDropsInactiveBranches() {
        val e = compile("||keep.com^", "!#if env_firefox", "||dropped.com^", "!#endif", "||after.com^")
        assertEquals(BLOCK, e.check("https://keep.com/x.js"))
        assertEquals(NONE, e.check("https://dropped.com/x.js"))
        assertEquals(BLOCK, e.check("https://after.com/x.js"))
    }

    @Test
    fun preprocessorElseBranch() {
        val e = compile("!#if env_firefox", "||dropped.com^", "!#else", "||kept.com^", "!#endif")
        assertEquals(NONE, e.check("https://dropped.com/x.js"))
        assertEquals(BLOCK, e.check("https://kept.com/x.js"))
    }

    @Test
    fun preprocessorUnknownTokenKeepsBothBranches() {
        val e = compile("!#if env_newthing", "||a.com^", "!#else", "||b.com^", "!#endif")
        assertEquals(BLOCK, e.check("https://a.com/x.js"))
        assertEquals(BLOCK, e.check("https://b.com/x.js"))
    }

    // --- Scriptlets ---

    @Test
    fun scriptletParsed() {
        val parser = FilterParser()
        val filter = parser.parse("example.com##+js(noeval-if, /adframe/)") as ScriptletFilter
        assertEquals("noeval-if", filter.name)
        assertEquals("/adframe/", filter.rawArgs)
        assertTrue(!filter.isException)
        assertEquals(listOf("example.com"), filter.domains?.include)
    }

    @Test
    fun scriptletQuery() {
        val e = compile("example.com##+js(noeval-if)", "other.com##+js(abort-on-property-read, googletag)", "##+js(set-constant, a, 1)")
        assertEquals(
            listOf(Scriptlet("noeval-if", ""), Scriptlet("set-constant", "a, 1")),
            e.hidingScriptlets("https://example.com/", "example.com").sortedBy { it.name },
        )
        val other = e.hidingScriptlets("https://other.com/", "other.com").sortedBy { it.name }
        assertEquals(2, other.size)
        assertEquals(Scriptlet("abort-on-property-read", "googletag"), other[0])
        assertEquals(Scriptlet("set-constant", "a, 1"), other[1])
    }

    @Test
    fun scriptletExceptions() {
        val e = compile("##+js(set-constant, a, 1)", "##+js(noeval-if)",
            "example.com#@#+js(set-constant, a, 1)")
        val onExample = e.hidingScriptlets("https://example.com/", "example.com").sortedBy { it.name }
        assertEquals(listOf(Scriptlet("noeval-if", "")), onExample)
        val elsewhere = e.hidingScriptlets("https://other.com/", "other.com").sortedBy { it.name }
        assertEquals(2, elsewhere.size)
    }

    @Test
    fun tokenlessScriptletExceptionDisablesAll() {
        val e = compile("##+js(noeval-if)", "##+js(set-constant, a, 1)", "example.com#@#+js()")
        assertTrue(e.hidingScriptlets("https://example.com/", "example.com").isEmpty())
        assertEquals(2, e.hidingScriptlets("https://other.com/", "other.com").size)
    }

    @Test
    fun scriptletsRespectDocumentException() {
        val e = compile("##+js(noeval-if)", "@@||example.com^\$document")
        assertTrue(e.hidingScriptlets("https://example.com/", "example.com").isEmpty())
    }

    // --- Procedural cosmetic filters ---

    @Test
    fun proceduralParsedAndQueried() {
        val e = compile("example.com##div:has-text(Sponsored)", "##.ads:upward(2)")
        //without compilation the filters are not given to the page
        assertTrue(e.hidingProcedural("https://example.com/", "example.com").isEmpty())
        val compiled = e.withCompiledProcedurals(mapOf(
            "div:has-text(Sponsored)" to """{"selector":"div","tasks":[["has-text","Sponsored"]],"action":"","raw":"div:has-text(Sponsored)"}""",
            ".ads:upward(2)" to """{"selector":".ads","tasks":[["upward",2]],"action":"","raw":".ads:upward(2)"}""",
        ))
        val onExample = compiled.hidingProcedural("https://example.com/", "example.com")
        assertEquals(2, onExample.size)
        val elsewhere = compiled.hidingProcedural("https://other.com/", "other.com")
        assertEquals(listOf("""{"selector":".ads","tasks":[["upward",2]],"action":"","raw":".ads:upward(2)"}"""), elsewhere)
    }

    @Test
    fun proceduralExceptions() {
        val e = compile("##div:has-text(Sponsored)", "example.com#@?#div:has-text(Sponsored)")
        val compiled = e.withCompiledProcedurals(mapOf(
            "div:has-text(Sponsored)" to "compiled-json",
        ))
        assertTrue(compiled.hidingProcedural("https://example.com/", "example.com").isEmpty())
        assertEquals(listOf("compiled-json"), compiled.hidingProcedural("https://other.com/", "other.com"))
    }

    // --- Redirects ---

    @Test
    fun redirectFiltersBlockAndRedirect() {
        val e = compile("||ads.example.com^\$script,redirect=noop.js")
        assertEquals(BLOCK, e.check("https://ads.example.com/ad.js"))
        assertEquals("noop.js", e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
        //other types are not redirected nor blocked
        assertEquals(NONE, e.check("https://ads.example.com/ad.png", types = ResourceType.IMAGE))
    }

    @Test
    fun redirectRuleDoesNotBlockAndRedirectsOnlyBlockedRequests() {
        val e = compile("||ads.example.com^\$script,redirect-rule=noop.js")
        assertEquals(NONE, e.check("https://ads.example.com/ad.js"))
        assertEquals(null, e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
        val withBlock = compile("||ads.example.com^\$script", "||ads.example.com^\$script,redirect-rule=noop.js")
        assertEquals(BLOCK, withBlock.check("https://ads.example.com/ad.js"))
        assertEquals("noop.js", withBlock.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
    }

    @Test
    fun redirectExceptionsCancelTheRedirectOnly() {
        //an exception with `$redirect` allows the requests (as any exception) and cancels their redirect
        val e = compile("||ads.example.com^\$script,redirect=noop.js", "@@||ads.example.com^\$script,redirect")
        assertEquals(MatchResult.ALLOW, e.check("https://ads.example.com/ad.js"))
        assertEquals(null, e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
        //an important block survives the exception: its redirect is then cancelled
        val important = compile("||ads.example.com^\$script,important,redirect=noop.js",
            "@@||ads.example.com^\$script,redirect")
        assertEquals(BLOCK, important.check("https://ads.example.com/ad.js"))
        assertEquals(null, important.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
    }

    @Test
    fun redirectNoneCancels() {
        val e = compile("||ads.example.com^\$script,redirect=noop.js", "||ads.example.com^\$script,redirect=none")
        assertEquals(BLOCK, e.check("https://ads.example.com/ad.js"))
        assertEquals(null, e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
    }

    @Test
    fun redirectPriority() {
        val e = compile("||ads.example.com^\$script,redirect-rule=low.js",
            "||ads.example.com^\$script,redirect-rule=high.js:42", "||ads.example.com^\$script")
        assertEquals("high.js", e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
    }

    // --- Badfilters ---

    @Test
    fun badfilterDisablesInAnyOrder() {
        for (order in listOf(listOf("||ads.example.com^", "||ads.example.com^\$badfilter"),
                listOf("||ads.example.com^\$badfilter", "||ads.example.com^"))) {
            val e = compile(*order.toTypedArray())
            assertEquals(NONE, e.check("https://ads.example.com/ad.js"))
        }
    }

    @Test
    fun badfilterMatchesOptionsExactly() {
        //the same pattern with other options is not disabled
        val e = compile("||ads.example.com^\$script,redirect=noop.js",
            "||ads.example.com^\$script,badfilter", "||ads.example.com^\$script")
        assertEquals(BLOCK, e.check("https://ads.example.com/ad.js"))
        assertEquals("noop.js", e.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
        val disabled = compile("||ads.example.com^\$script", "||ads.example.com^\$script,badfilter")
        assertEquals(NONE, disabled.check("https://ads.example.com/ad.js"))
    }

    @Test
    fun cosmeticBadfilter() {
        val e = compile("example.com##.ad", "example.com##.ad\$badfilter", "other.com##.ad")
        assertEquals("", e.hidingStyles("https://example.com/", "example.com").css)
        val other = e.hidingStyles("https://other.com/", "other.com")
        assertTrue(other.css.contains(".ad"))
        //a badfilter with domains disables only the rule of those domains: the generic rule stays
        val generic = compile("##.ad", "example.com##.ad\$badfilter")
        assertTrue(generic.genericHidingStyles("https://example.com/", "example.com",
            listOf("ad"), emptyList()).contains(".ad"))
        val genericDisabled = compile("##.ad", "##.ad\$badfilter")
        assertEquals("", genericDisabled.genericHidingStyles("https://example.com/", "example.com",
            listOf("ad"), emptyList()))
    }

    // --- Engine file roundtrip ---

    @Test
    fun engineFileRoundtripWithNewSections() {
        val compiled = compile("||ads.example.com^\$script,redirect=noop.js", "example.com##+js(noeval-if)",
            "example.com##div:has-text(Sponsored)", "||x.com^\$badfilter", "||x.com^").withCompiledProcedurals(
            mapOf("div:has-text(Sponsored)" to """{"selector":"div","tasks":[["has-text","Sponsored"]],"action":""}""")
        )
        val file = File.createTempFile("engine", ".bin")
        file.deleteOnExit()
        compiled.writeTo(file)
        val loaded = FilterEngine.load(file, TestPsl.psl)
        assertEquals(BLOCK, loaded.check("https://ads.example.com/ad.js"))
        assertEquals("noop.js", loaded.redirect("https://ads.example.com/ad.js", "ads.example.com",
            "https://example.com/", "example.com", ResourceType.SCRIPT))
        assertEquals(listOf(Scriptlet("noeval-if", "")), loaded.hidingScriptlets("https://example.com/", "example.com"))
        assertEquals(1, loaded.hidingProcedural("https://example.com/", "example.com").size)
        assertEquals(NONE, loaded.check("https://x.com/a.js"))
    }

    // --- Parser stats ---

    @Test
    fun parseStatsCountScriptletsAndProcedurals() {
        val parser = FilterParser()
        val stats = parser.parseList(listOf("##+js(a)", "##div:has-text(x)", "##.plain").asSequence()) {}
        assertEquals(1, stats.scriptlets)
        assertEquals(1, stats.procedural)
        assertEquals(1, stats.cosmetic)
        assertEquals(0, stats.skippedTotal)
    }

    @Test
    fun unsupportedOptionsAreSkippedAndCounted() {
        val parser = FilterParser()
        val stats = parser.parseList(listOf("||x.com^\$csp=script-src 'none'", "||y.com^\$to=~z.com").asSequence()) {}
        assertEquals(2, stats.skippedTotal)
        assertTrue(stats.skipped.containsKey("option:csp"))
        assertTrue(stats.skipped.containsKey("option:to"))
    }

    @Test
    fun cssInjectionAndHtmlStillSkipped() {
        val parser = FilterParser()
        val stats = parser.parseList(listOf("example.com#\$#.ad {display:none!important}",
            "example.com##^script:has-text(ad)").asSequence()) {}
        //`#$#` are the snippets of Adblock Plus (skipped as scriptlets), `##^` the HTML filters
        assertTrue(stats.skipped.containsKey(SkipReason.SCRIPTLET))
        assertTrue(stats.skipped.containsKey(SkipReason.HTML))
    }
}
