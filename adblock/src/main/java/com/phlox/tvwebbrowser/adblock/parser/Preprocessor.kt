package com.phlox.tvwebbrowser.adblock.parser

/**
 * The `!#if` / `!#else` / `!#endif` directives of the filter lists of uBlock Origin, and the evaluation of
 * their expressions ([evaluate]). A filter line in an inactive branch is dropped whole.
 *
 * [capabilities] are the features of the environment the lists were made for: a token of it is true, any
 * other token the lists know is false (the branch guarded by a feature the app does not have is dropped),
 * and an unknown token keeps both branches (the lists of uBlock Origin may use a new one; the filters of
 * both branches are better than none).
 *
 * The parser drops inactive lines; the download side of the app uses the same evaluation to fetch the
 * `!#include` files of active branches only.
 */
object Preprocessor {
    /** What a browser knows: Chromium (WebView) on a mobile device; uBO's lists expect the others as false */
    val WEBVIEW_CAPABILITIES = setOf("env_chromium", "env_mobile")

    /**
     * Whether the lines after `!#if expr` apply: true for yes, false for no, null when the expression has a
     * token this environment does not know (then both branches apply).
     */
    fun evaluate(expression: String, capabilities: Set<String> = WEBVIEW_CAPABILITIES): Boolean? {
        var text = expression.trim()
        if (text.isEmpty()) return false
        // outer parentheses do not group, uBlock Origin strips them
        while (text.startsWith('(') && text.endsWith(')')) {
            text = text.substring(1, text.length - 1).trim()
            if (text.isEmpty()) return false
        }
        val parts = text.split(OR)
        if (parts.size > 1) {
            var known = false
            for (part in parts) {
                when (val value = evaluate(part, capabilities)) {
                    true -> return true
                    null -> known = true
                    false -> {}
                }
            }
            return if (known) null else false
        }
        val terms = text.split(AND)
        if (terms.size > 1) {
            var known = false
            for (term in terms) {
                when (val value = evaluate(term, capabilities)) {
                    false -> return false
                    null -> known = true
                    true -> {}
                }
            }
            return if (known) null else true
        }
        var token = text.trim()
        if (token.isEmpty()) return false
        var negated = false
        if (token.startsWith('!')) {
            negated = true
            token = token.substring(1).trim()
        }
        while (token.startsWith('(') && token.endsWith(')')) {
            token = token.substring(1, token.length - 1).trim()
        }
        val value = when {
            token == "true" -> true
            token == "false" -> false
            token in KNOWN_TOKENS -> token in capabilities
            else -> null
        }
        return if (value == null) null else if (negated) !value else value
    }

    /**
     * Walks the [lines] of a list: gives [onDirective] each directive of an active branch (`if` with its
     * expression, `else`, `endif`) and [onLine] the filter lines that apply. Inactive branches are dropped
     * whole, their directives and lines too.
     */
    fun process(lines: Sequence<String>, capabilities: Set<String> = WEBVIEW_CAPABILITIES,
                onDirective: (Directive) -> Unit = {}, onLine: (String) -> Unit) {
        // for each open #if: whether its parent branch is active, its taken branch, whether it is known
        // (null: both branches apply), and whether its else came
        val frames = ArrayList<Frame>()
        var active = true
        for (line in lines) {
            val text = line.trim()
            if (!text.startsWith("!#")) {
                if (active) onLine(line)
                continue
            }
            val space = text.indexOfFirst { it == ' ' || it == '\t' }
            val keyword = if (space < 0) text else text.substring(0, space)
            when (keyword) {
                "!#if" -> {
                    val parent = active
                    val value = if (parent) evaluate(text.substring(space + 1).trim(), capabilities) else false
                    frames.add(Frame(parent, value ?: true, value == null))
                    if (parent) {
                        onDirective(Directive.If(text.substring(space + 1).trim(), value ?: true))
                        if (value == false) active = false
                    } else {
                        active = false
                    }
                }
                "!#else" -> {
                    val frame = frames.lastOrNull() ?: continue
                    if (frame.elseSeen) {
                        //a second else is inactive, as in uBlock Origin
                        active = false
                    } else {
                        frame.elseSeen = true
                        active = frame.parent && (frame.unknown || !frame.taken)
                        if (frame.parent && !frame.unknown) onDirective(Directive.Else)
                    }
                }
                "!#endif" -> {
                    val frame = frames.removeLastOrNull() ?: continue
                    active = frame.parent
                }
                //not a branch directive (an `!#include`, which the download side of the app handles, or
                //something unknown): a line like any other
                else -> if (active) onLine(line)
            }
        }
    }

    /** A directive of an active branch, told to [process] */
    sealed interface Directive {
        data class If(val expression: String, val value: Boolean) : Directive
        data object Else : Directive
    }

    private class Frame(val parent: Boolean, val taken: Boolean, val unknown: Boolean) {
        var elseSeen = false
    }

    /** The tokens the lists of uBlock Origin know; see [evaluate] */
    private val KNOWN_TOKENS = setOf(
        "cap_html_filtering", "cap_ipaddress", "ext_ublock", "ext_ubol", "ext_devbuild", "env_brave",
        "env_chromium", "env_edge", "env_firefox", "env_legacy", "env_mobile", "env_mv3", "env_safari",
    )

    private val OR = Regex("""\|\|""")
    private val AND = Regex("""&&""")
}
