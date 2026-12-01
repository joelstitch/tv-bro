package com.phlox.tvwebbrowser.browser.adblock

/**
 * The redirect resources of uBlock Origin (its `$redirect=` tokens): the file of each in
 * assets/adblock_resources/ and the MIME type to answer its requests with. Generated from its
 * redirect-resources.js by tools/ublock, do not edit.
 */
object RedirectResources {
    data class Resource(val file: String?, val mime: String, val aliases: List<String>)

    val resources: Map<String, Resource> = mapOf(
        "1x1.gif" to RedirectResources.Resource("1x1.gif", "image/gif", listOf("1x1-transparent.gif")),
        "2x2.png" to RedirectResources.Resource("2x2.png", "image/png", listOf("2x2-transparent.png")),
        "3x2.png" to RedirectResources.Resource("3x2.png", "image/png", listOf("3x2-transparent.png")),
        "32x32.png" to RedirectResources.Resource("32x32.png", "image/png", listOf("32x32-transparent.png")),
        "amazon_ads.js" to RedirectResources.Resource("amazon_ads.js", "application/javascript", listOf("amazon-adsystem.com/aax2/amzn_ads.js")),
        "amazon_apstag.js" to RedirectResources.Resource("amazon_apstag.js", "application/javascript", listOf()),
        "ampproject_v0.js" to RedirectResources.Resource("ampproject_v0.js", "application/javascript", listOf("ampproject.org/v0.js")),
        "adthrive_abd.js" to RedirectResources.Resource("adthrive_abd.js", "application/javascript", listOf()),
        "chartbeat.js" to RedirectResources.Resource("chartbeat.js", "application/javascript", listOf("static.chartbeat.com/chartbeat.js")),
        "click2load.html" to RedirectResources.Resource("click2load.html", "text/html", listOf()),
        "doubleclick_instream_ad_status.js" to RedirectResources.Resource("doubleclick_instream_ad_status.js", "application/javascript", listOf("doubleclick.net/instream/ad_status.js")),
        "empty" to RedirectResources.Resource(null, "", listOf()),
        "fingerprint2.js" to RedirectResources.Resource("fingerprint2.js", "application/javascript", listOf()),
        "fingerprint3.js" to RedirectResources.Resource("fingerprint3.js", "application/javascript", listOf()),
        "freestar_pubfig.js" to RedirectResources.Resource("freestar_pubfig.js", "application/javascript", listOf()),
        "google-analytics_analytics.js" to RedirectResources.Resource("google-analytics_analytics.js", "application/javascript", listOf("google-analytics.com/analytics.js", "googletagmanager_gtm.js", "googletagmanager.com/gtm.js")),
        "google-analytics_cx_api.js" to RedirectResources.Resource("google-analytics_cx_api.js", "application/javascript", listOf("google-analytics.com/cx/api.js")),
        "google-analytics_ga.js" to RedirectResources.Resource("google-analytics_ga.js", "application/javascript", listOf("google-analytics.com/ga.js")),
        "google-analytics_inpage_linkid.js" to RedirectResources.Resource("google-analytics_inpage_linkid.js", "application/javascript", listOf("google-analytics.com/inpage_linkid.js")),
        "google-ima.js" to RedirectResources.Resource("google-ima.js", "application/javascript", listOf("google-ima3")),
        "google-ima-dai.js" to RedirectResources.Resource("google-ima-dai.js", "application/javascript", listOf("google-ima3-dai")),
        "googlesyndication_adsbygoogle.js" to RedirectResources.Resource("googlesyndication_adsbygoogle.js", "application/javascript", listOf("googlesyndication.com/adsbygoogle.js", "googlesyndication-adsbygoogle")),
        "googletagservices_gpt.js" to RedirectResources.Resource("googletagservices_gpt.js", "application/javascript", listOf("googletagservices.com/gpt.js", "googletagservices-gpt")),
        "hd-main.js" to RedirectResources.Resource("hd-main.js", "application/javascript", listOf()),
        "nitropay_ads.js" to RedirectResources.Resource("nitropay_ads.js", "application/javascript", listOf()),
        "nobab2.js" to RedirectResources.Resource("nobab2.js", "application/javascript", listOf()),
        "noeval.js" to RedirectResources.Resource("noeval.js", "application/javascript", listOf()),
        "noeval-silent.js" to RedirectResources.Resource("noeval-silent.js", "application/javascript", listOf("silent-noeval.js")),
        "nofab.js" to RedirectResources.Resource("nofab.js", "application/javascript", listOf("fuckadblock.js-3.2.0")),
        "noop-0.1s.mp3" to RedirectResources.Resource("noop-0.1s.mp3", "audio/mpeg", listOf("noopmp3-0.1s", "abp-resource:blank-mp3")),
        "noop-0.5s.mp3" to RedirectResources.Resource("noop-0.5s.mp3", "audio/mpeg", listOf()),
        "noop-1s.mp4" to RedirectResources.Resource("noop-1s.mp4", "video/mp4", listOf("noopmp4-1s", "abp-resource:blank-mp4")),
        "noop.css" to RedirectResources.Resource("noop.css", "text/css", listOf()),
        "noop.html" to RedirectResources.Resource("noop.html", "text/html", listOf("noopframe")),
        "noop.js" to RedirectResources.Resource("noop.js", "application/javascript", listOf("noopjs", "abp-resource:blank-js")),
        "noop.json" to RedirectResources.Resource("noop.json", "application/json", listOf("noopjson")),
        "noop.txt" to RedirectResources.Resource("noop.txt", "text/plain", listOf("nooptext")),
        "noop-vast2.xml" to RedirectResources.Resource("noop-vast2.xml", "text/xml", listOf("noopvast-2.0")),
        "noop-vast3.xml" to RedirectResources.Resource("noop-vast3.xml", "text/xml", listOf("noopvast-3.0")),
        "noop-vast4.xml" to RedirectResources.Resource("noop-vast4.xml", "text/xml", listOf("noopvast-4.0")),
        "noop-vmap1.xml" to RedirectResources.Resource("noop-vmap1.xml", "text/xml", listOf("noop-vmap1.0.xml", "noopvmap-1.0")),
        "optimizely.js" to RedirectResources.Resource("optimizely.js", "application/javascript", listOf()),
        "outbrain-widget.js" to RedirectResources.Resource("outbrain-widget.js", "application/javascript", listOf("widgets.outbrain.com/outbrain.js")),
        "piano-analytics.js" to RedirectResources.Resource("piano-analytics.js", "application/javascript", listOf()),
        "popads.js" to RedirectResources.Resource("popads.js", "application/javascript", listOf("popads.net.js", "prevent-popads-net.js")),
        "popads-dummy.js" to RedirectResources.Resource("popads-dummy.js", "application/javascript", listOf()),
        "prebid-ads.js" to RedirectResources.Resource("prebid-ads.js", "application/javascript", listOf()),
        "scorecardresearch_beacon.js" to RedirectResources.Resource("scorecardresearch_beacon.js", "application/javascript", listOf("scorecardresearch.com/beacon.js")),
        "sensors-analytics.js" to RedirectResources.Resource("sensors-analytics.js", "application/javascript", listOf())
    )

    /** The resource of a `$redirect=` token, its aliases resolved; null for an unknown token */
    fun find(token: String): Resource? = resources[token]
}
