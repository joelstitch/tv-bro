# uBlock Origin assets

Generates the ad blocking assets the app uses from the pinned revision of
[gorhill/uBlock](https://github.com/gorhill/uBlock) (GPLv3), bundled with esbuild:

- `app/src/main/assets/scriptlets.js` — the scriptlet library of uBO (`src/js/resources/*.js`) and its
  page-side runner (`self.uBOScriptlets.run(name, rawArgs)`); the element hiding script runs it at the start
  of every document.
- `app/src/main/assets/procedural.js` — the procedural cosmetic engine (`src/js/contentscript-extra.js`) with
  the few page services it expects (`self.uBOProcedural.apply(compiled)`).
- `app/src/main/assets/ublock_compiler.js` — the selector compiler (`ExtSelectorCompiler` of
  `src/js/static-filtering-parser.js` with CSSTree); the app runs it once in a hidden WebView when it builds
  the filter engine, to compile the procedural filters.
- `app/src/main/assets/adblock_resources/` — the redirect resources (`src/web_accessible_resources/`),
  answered for the requests `$redirect=` filters block.
- `app/src/main/java/.../browser/adblock/RedirectResources.kt` — the table of the redirect tokens, their
  files and MIME types, generated from `src/js/redirect-resources.js`.

The generated files are committed: regenerate them only to update to another revision of uBO. The revision is
`PINNED` in `build.mjs`.

```
npm install
node build.mjs
```

Known simplifications (see the code): scriptlets of uBO's isolated world run in the page's world (WebView has
no isolated world for scripts), and `requiresTrust` resources are served as any other (the resources are all
uBO's own).
