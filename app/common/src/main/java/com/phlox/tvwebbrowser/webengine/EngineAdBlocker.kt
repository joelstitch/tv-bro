package com.phlox.tvwebbrowser.webengine

import android.net.Uri

/**
 * Ad blocking for the engines, set by the app in [WebEngineFactory.adBlocker] when it starts. Engines ask
 * it for every request of every tab (current or not), on their own threads; it knows the site settings.
 */
interface EngineAdBlocker {
    /**
     * Whether to block the request.
     *
     * @param type the type of the request as the WebExtensions API names it (GeckoView); null when the
     *  engine does not tell (WebView)
     * @param acceptHeader the Accept header, for engines that do not tell the type
     * @param isMainFrame the request loads the page of the tab itself
     * @param documentUrl the page or frame that made the request (WebView knows only the page); null if not known
     * @param topUrl the page of the tab, whose site settings apply; null if not known
     */
    fun shouldBlock(url: Uri, type: String?, acceptHeader: String?, isMainFrame: Boolean, documentUrl: Uri?,
                    topUrl: Uri?): Boolean

    /**
     * The redirect resource of a request [shouldBlock] blocks (`$redirect` of uBlock Origin): the name of the
     * resource to answer it with (an app asset), or null to answer it with nothing (a blank response). Engines
     * that serve resources only ask for requests they block; others need not ([null]).
     *
     * @param type the type of the request as the WebExtensions API names it (GeckoView); null when the
     *  engine does not tell (WebView)
     * @param acceptHeader the Accept header, for engines that do not tell the type
     * @param documentUrl the page or frame that made the request; null if not known
     * @param topUrl the page of the tab, whose site settings apply; null if not known
     */
    fun redirectResource(url: Uri, type: String?, acceptHeader: String?, isMainFrame: Boolean, documentUrl: Uri?,
                         topUrl: Uri?): String? = null

    /**
     * The scriptlets of a page or frame at [documentUrl] in the tab of [topUrl] (whose site setting applies),
     * to inject at the start of its document: the name of each and its raw argument text (the script of the
     * page parses it, as uBlock Origin does).
     */
    fun scriptlets(documentUrl: Uri, topUrl: Uri?): List<Scriptlet> = emptyList()

    /**
     * The procedural cosmetic filters of a page or frame at [documentUrl], compiled (each is the JSON object
     * of uBlock Origin the script of the page applies, or a plain selector).
     */
    fun procedural(documentUrl: Uri, topUrl: Uri?): List<String> = emptyList()

    /**
     * Adds a filter of the user (of the element picker, or typed in the settings) to their own list, and
     * rebuilds the engine. Whether the line is a filter of a kind the app can apply.
     */
    fun addUserFilter(text: String): Boolean = false

    /**
     * Whether to block a window (tab) a page opens at [url] (`$popup` filters): asked with the first address of
     * the window, which an engine knows only when it loads (WebView, a window opened at about:blank).
     *
     * @param openerUrl the page that opened it, whose site setting applies; null if not known
     */
    fun shouldBlockPopup(url: Uri, openerUrl: Uri?): Boolean

    /**
     * Whether to cancel a navigation of a tab to [url] that its page started (a script, a link, a redirect; not a
     * url the app loads): ads take the tab away to their sites. The page stays as it is.
     *
     * @param pageUrl the page the tab shows, whose site setting applies; null if none
     */
    fun shouldCancelNavigation(url: Uri, pageUrl: Uri?): Boolean

    /** Whether some filters block pages themselves: engines that can leave main frames unchecked must check them */
    val blocksPages: Boolean

    /**
     * The element hiding of a page or frame at [documentUrl], in the tab of [topUrl] (whose site setting applies):
     * the CSS to put into it at once, and whether to ask [genericHidingStyles] for its classes and ids.
     * Called on threads of the engine.
     */
    fun hidingStyles(documentUrl: Uri, topUrl: Uri?): PageHidingStyles

    /** The CSS hiding the elements of these [classes] and [ids] (as they appear) on a page of [hidingStyles] */
    fun genericHidingStyles(documentUrl: Uri, topUrl: Uri?, classes: List<String>, ids: List<String>): String
}

/** See [EngineAdBlocker.hidingStyles] */
data class PageHidingStyles(val css: String, val generic: Boolean) {
    companion object {
        val NONE = PageHidingStyles("", false)
    }
}

/** A scriptlet to inject into a page, see [EngineAdBlocker.scriptlets] */
data class Scriptlet(val name: String, val args: String)
