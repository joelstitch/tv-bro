package com.phlox.tvwebbrowser.browser.adblock

import com.phlox.tvwebbrowser.adblock.parser.Preprocessor
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.net.URI

/**
 * The `!#include` files of a downloaded filter list (the lists of uBlock Origin are published as entry files
 * that include their sublists, see [Preprocessor]): reads the list, fetches the included files relative to
 * its address through the [fetcher], and writes the list with the contents of the includes in their places.
 * An include is fetched only in a branch that applies (its `!#if` evaluated as the parser will), each file
 * once, at most [MAX_DEPTH] deep; a file that can not be fetched throws (uBlock Origin then does not use the
 * whole list).
 */
object ListPreprocessor {
    private const val MAX_DEPTH = 5

    @Throws(IOException::class)
    fun expand(file: File, baseUrl: String, fetcher: ListFetcher,
               capabilities: Set<String> = Preprocessor.WEBVIEW_CAPABILITIES) {
        val expanded = StringBuilder(file.length().toInt().coerceAtLeast(16 * 1024))
        //the entry file is being expanded: an include back to it (a cycle) is skipped
        val visiting = HashSet<String>().apply { add(baseUrl) }
        appendExpanded(file, baseUrl, fetcher, capabilities, expanded, HashMap(), visiting, 0)
        val temp = File(file.parentFile, file.name + ".expanded")
        FileOutputStream(temp).use { out ->
            out.write(expanded.toString().toByteArray())
            out.fd.sync()
        }
        ListUpdates.replace(temp, file)
    }

    /** Appends the lines of the [file] to [out], with the includes of its active branches resolved */
    private fun appendExpanded(file: File, baseUrl: String, fetcher: ListFetcher, capabilities: Set<String>,
                               out: StringBuilder, cache: MutableMap<String, String>, visiting: MutableSet<String>,
                               depth: Int) {
        if (depth >= MAX_DEPTH) throw IOException("includes of $baseUrl deeper than $MAX_DEPTH")
        val lines = file.readLines()
        Preprocessor.process(lines.asSequence(), capabilities, onDirective = { _ -> }, onLine = onLine@ { line ->
            val include = includePath(line.trim())
            if (include == null) {
                out.append(line).append('\n')
                return@onLine
            }
            val url = includeUrl(baseUrl, include)
            if (url in visiting) return@onLine // an include cycle: nothing more of the file
            val text = cache.getOrPut(url) {
                val target = File.createTempFile("list-include", ".txt").apply { deleteOnExit() }
                try {
                    val result = fetcher.fetch(url, null, null, target)
                    if (result !is ListFetcher.Result.Downloaded) throw IOException("no list at $url")
                } catch (e: IOException) {
                    throw IOException("can not fetch the include $url of $baseUrl", e)
                }
                visiting += url
                val nested = StringBuilder(target.length().toInt().coerceAtLeast(4096))
                appendExpanded(target, url, fetcher, capabilities, nested, cache, visiting, depth + 1)
                visiting -= url
                nested.toString()
            }
            out.append(text)
        })
    }

    /** The path of a `!#include` line of an active branch, null for any other line */
    fun includePath(line: String): String? {
        if (!line.startsWith("!#include")) return null
        val path = line.substring("!#include".length).trim()
        return if (path.isEmpty()) null else path
    }

    /** The address of an [include] relative to the [baseUrl] of its list; only relative paths are allowed */
    private fun includeUrl(baseUrl: String, include: String): String {
        if (include.startsWith("/") || include.contains("..")) throw IOException("bad include $include of $baseUrl")
        val base = URI(baseUrl)
        val path = base.path.substringBeforeLast('/') + "/" + include
        return URI(base.scheme, base.host, path, null).toString()
    }
}
