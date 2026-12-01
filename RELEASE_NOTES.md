# Next

* Ad blocking with the lists of uBlock Origin (uBlock filters, Privacy, Annoyances, Badware risks, Quick fixes
  and Unbreak, on by default): its scriptlets, redirect resources and procedural cosmetic filters, and its
  syntax (`!#if` branches, `$redirect`, `$badfilter` and the like). The lists update with the others.
* Element picker: pick an element of a page with the mouse cursor (More ⋮ → Block element) and create a
  filter that hides it, with a preview of what it matches. The filters you make (and the ones you type in
  the settings) live in My filters.
* The engine is built with the compiler of uBlock Origin itself; the pages run its scriptlet and procedural
  filter libraries (GPL-3.0, see Settings → About → Third-party licenses).

# 3.1.0

* Kids profile behind a PIN (TV interface): own tabs, bookmarks, history and sign-ins, site filters
* Custom DNS: DNS-over-HTTPS servers (Cloudflare, Google, AdGuard, Quad9, DNS.SB or your own)
* Clear browsing data of each profile from the settings or a hotkey
* New cursor setting: act as a mouse or a finger
* Thanks to the migration to new WebView APIs, Incognito mode has been optimized.
* WebView version: incognito mode and the kids profile need WebView 119 or newer
* Bugfixes and minor UI improvements
