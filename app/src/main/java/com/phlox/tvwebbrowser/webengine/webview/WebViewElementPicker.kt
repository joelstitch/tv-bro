package com.phlox.tvwebbrowser.webengine.webview

import android.app.Activity
import android.content.Context
import android.webkit.JavascriptInterface
import androidx.appcompat.app.AlertDialog
import com.phlox.tvwebbrowser.R
import com.phlox.tvwebbrowser.webengine.WebEngineFactory
import org.json.JSONObject

/**
 * The element picker of the ad blocker in a WebView: `element_picker.js` lets the user pick an element of the
 * page with the mouse cursor and gives its filters to the `TVBroPicker` bridge. The app shows them in a
 * dialog (D-pad friendly), previews each (the script highlights its elements), and on Create adds the chosen
 * one to the filters of the user ([WebEngineFactory.adBlocker]); the script then hides its elements right
 * away. The engine of the next page load has the filter. A page can not pretend the user picked: only
 * trusted events pick.
 */
internal class WebViewElementPicker(private val webView: WebViewEx) {
    private var active = false

    init {
        webView.addJavascriptInterface(Bridge(), BRIDGE)
    }

    /** Starts the picking on the page shown; nothing on a page without the script (an internal page) */
    fun start() {
        if (active) return
        active = true
        webView.evaluateJavascript(script(webView.context) + "tvBroPicker.start();", null)
    }

    private fun quit() {
        active = false
        webView.evaluateJavascript("tvBroPicker && tvBroPicker.quit()", null)
    }

    private fun preview(selector: String) {
        webView.evaluateJavascript("tvBroPicker && tvBroPicker.preview(" + JSONObject.quote(selector) + ")", null)
    }

    private fun apply(selector: String) {
        webView.evaluateJavascript("tvBroPicker && tvBroPicker.apply(" + JSONObject.quote(selector) + ")", null)
    }

    private inner class Bridge {
        @JavascriptInterface
        fun picked(json: String) {
            val candidates = try {
                val array = JSONObject(json).getJSONArray("candidates")
                List(array.length()) { i ->
                    val candidate = array.getJSONObject(i)
                    Candidate(candidate.getString("filter"), candidate.getString("selector"),
                        candidate.getInt("count"), candidate.getString("kind"))
                }
            } catch (e: Exception) {
                quit()
                return
            }
            webView.uiHandler.post { showDialog(candidates) }
        }
    }

    private data class Candidate(val filter: String, val selector: String, val count: Int, val kind: String)

    private fun showDialog(candidates: List<Candidate>) {
        val activity: Activity = webView.callback.getActivity() ?: return
        val titles = candidates.map { candidate ->
            val count = if (candidate.count < 0) activity.getString(R.string.block_element_pick_matches_unknown)
            else activity.resources.getQuantityString(R.plurals.block_element_pick_matches, candidate.count, candidate.count)
            candidate.filter + "\n" + count
        }.toTypedArray()
        var selected = 0
        val dialog = AlertDialog.Builder(activity)
            .setTitle(R.string.block_element_title)
            .setSingleChoiceItems(titles, 0) { _, which ->
                selected = which
                preview(candidates[which].selector)
            }
            .setPositiveButton(R.string.block_element_create) { _, _ ->
                val candidate = candidates[selected]
                if (WebEngineFactory.adBlocker?.addUserFilter(candidate.filter) == true) {
                    apply(candidate.selector)
                } else {
                    quit()
                }
            }
            .setNegativeButton(android.R.string.cancel) { _, _ -> quit() }
            .setOnDismissListener { if (active) quit() }
            .show()
        //the first candidate is previewed at once, as uBlock Origin previews its own
        preview(candidates[0].selector)
    }

    companion object {
        private const val BRIDGE = "TVBroPicker"
        private var script: String? = null

        private fun script(context: Context): String = script ?: ("(function () {\n" +
                context.assets.open("element_picker.js").bufferedReader().use { it.readText() } +
                "\n})();").also { script = it }
    }
}
