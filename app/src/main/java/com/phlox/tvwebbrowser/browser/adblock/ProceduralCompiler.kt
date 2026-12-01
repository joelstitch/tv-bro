package com.phlox.tvwebbrowser.browser.adblock

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONArray
import org.json.JSONObject
import kotlin.coroutines.resume
import kotlinx.coroutines.suspendCancellableCoroutine

/**
 * Compiles the procedural cosmetic filters of the lists with the compiler of uBlock Origin (its
 * `ExtSelectorCompiler` and CSSTree, bundled in assets/ublock_compiler.js), once per build of the engine, in
 * a WebView of its own on the main thread. The pages then only run the compiled forms
 * ([com.phlox.tvwebbrowser.adblock.FilterEngine.withCompiledProcedurals]); without a compilation (no WebView
 * provider, an error) the engine leaves the filters out and only blocks requests.
 */
class ProceduralCompiler(private val context: Context) {
    /**
     * The compiled form of each [selector] (the JSON object of uBlock Origin, or the plain selector for a
     * CSS-representable one); selectors it could not compile are left out. Takes seconds.
     */
    suspend fun compile(selectors: List<String>): Map<String, String> {
        if (selectors.isEmpty()) return emptyMap()
        return suspendCancellableCoroutine { continuation ->
            val handler = Handler(Looper.getMainLooper())
            handler.post {
                val webView = try {
                    WebView(context)
                } catch (e: Exception) {
                    Log.w(TAG, "no WebView for the procedural filters", e)
                    continuation.resume(emptyMap())
                    return@post
                }
                lateinit var finish: (Map<String, String>) -> Unit
                val timeout = Runnable {
                    if (continuation.isActive) {
                        Log.w(TAG, "the compilation of the procedural filters timed out")
                        finish(emptyMap())
                    }
                }
                finish = { compiled ->
                    handler.removeCallbacks(timeout)
                    webView.destroy()
                    if (continuation.isActive) continuation.resume(compiled)
                }
                handler.postDelayed(timeout, TIMEOUT_MS)
                webView.settings.javaScriptEnabled = true
                webView.webViewClient = object : WebViewClient() {
                    override fun onPageFinished(view: WebView, url: String?) {
                        view.evaluateJavascript("uBOCompiler.compile(${JSONArray(selectors)})") { result ->
                            finish(compiledOf(result))
                        }
                    }
                }
                val html = "<html><head><script>" + script(context) + "</script></head><body></body></html>"
                webView.loadDataWithBaseURL(null, html, "text/html", "utf-8", null)
            }
        }
    }

    /** The JSON object the compiler gives ({"selector": "compiled"}), empty for no result */
    private fun compiledOf(result: String): Map<String, String> {
        if (result == "null") return emptyMap()
        return try {
            //the result of evaluateJavascript is a JSON-encoded string
            val text = JSONObject("{\"result\":$result}").getString("result")
            val compiledObject = JSONObject(text)
            val compiled = HashMap<String, String>(compiledObject.length())
            for (key in compiledObject.keys()) {
                if (!compiledObject.isNull(key)) compiled[key] = compiledObject.getString(key)
            }
            compiled
        } catch (e: Exception) {
            Log.w(TAG, "bad compilation result", e)
            emptyMap()
        }
    }

    companion object {
        private const val TAG = "ProceduralCompiler"
        private const val TIMEOUT_MS = 60_000L
        private var script: String? = null

        private fun script(context: Context): String = script ?: ("(function () {\n" +
                context.assets.open("ublock_compiler.js").bufferedReader().use { it.readText() } +
                "\n})();").also { script = it }
    }
}
