#!/usr/bin/env node
// Regenerates the ad blocking assets of uBlock Origin from the pinned revision of gorhill/uBlock
// (GPLv3, https://github.com/gorhill/uBlock). Run `npm install` once, then: node build.mjs
//
// Writes:
//   app/src/main/assets/scriptlets.js          the scriptlet library + the runner (self.uBOScriptlets)
//   app/src/main/assets/procedural.js          the procedural cosmetic engine (self.uBOProcedural)
//   app/src/main/assets/ublock_compiler.js     the selector compiler for the scratch WebView
//   app/src/main/assets/adblock_resources/     the redirect resources (web_accessible_resources)
//   app/src/main/java/.../adblock/RedirectResources.kt   the table of the redirect resources

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const PINNED = '1.77.4';
const BASE = `https://raw.githubusercontent.com/gorhill/uBlock/${PINNED}`;
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..', '..');
const ASSETS = join(ROOT, 'app', 'src', 'main', 'assets');
const SRC = '/tmp/ublock-src-' + PINNED;

const LICENSE_BANNER = `/*!
    uBlock Origin - a comprehensive, efficient content blocker
    Copyright (C) 2014-present Raymond Hill

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    Source: https://github.com/gorhill/uBlock (revision ${PINNED}), bundled by tools/ublock.
*/`;

const FILES = [
    'src/js/resources/scriptlets.js',
    'src/js/resources/abort-current-script.js',
    'src/js/resources/attribute.js',
    'src/js/resources/base.js',
    'src/js/resources/cookie.js',
    'src/js/resources/create-html.js',
    'src/js/resources/href-sanitizer.js',
    'src/js/resources/json-edit.js',
    'src/js/resources/json-prune.js',
    'src/js/resources/localstorage.js',
    'src/js/resources/noeval.js',
    'src/js/resources/object-prune.js',
    'src/js/resources/parse-replace.js',
    'src/js/resources/prevent-addeventlistener.js',
    'src/js/resources/prevent-bab.js',
    'src/js/resources/prevent-clipboard-write.js',
    'src/js/resources/prevent-dialog.js',
    'src/js/resources/prevent-fetch.js',
    'src/js/resources/prevent-innerHTML.js',
    'src/js/resources/prevent-navigation.js',
    'src/js/resources/prevent-settimeout.js',
    'src/js/resources/prevent-xhr.js',
    'src/js/resources/proxy-apply.js',
    'src/js/resources/replace-argument.js',
    'src/js/resources/run-at.js',
    'src/js/resources/safe-self.js',
    'src/js/resources/set-constant.js',
    'src/js/resources/shared.js',
    'src/js/resources/spoof-css.js',
    'src/js/resources/stack-trace.js',
    'src/js/resources/utils.js',
    'src/js/resources/vod.js',
    'src/js/arglist-parser.js',
    'src/js/contentscript-extra.js',
    'src/js/static-filtering-parser.js',
    'src/js/jsonpath.js',
    'src/js/redirect-resources.js',
    'src/lib/csstree/css-tree.js',
];

/** Downloads the pinned revision into SRC (its sources and the redirect resources) */
async function download() {
    if (existsSync(SRC)) { console.log('using ' + SRC); return; }
    const tarFile = '/tmp/ublock-src-' + PINNED + '.tar.gz';
    console.log('fetch the sources of ' + PINNED);
    const response = await fetch(`https://codeload.github.com/gorhill/uBlock/tar.gz/refs/tags/${PINNED}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    writeFileSync(tarFile, Buffer.from(await response.arrayBuffer()));
    mkdirSync(SRC, { recursive: true });
    execFileSync('tar', ['-xzf', tarFile, '--strip-components=1', '-C', SRC]);
    for (const file of FILES) {
        if (!existsSync(join(SRC, file))) throw new Error('missing ' + file);
    }
}

const RESOURCE_MIME = {
    '.js': 'application/javascript',
    '.gif': 'image/gif',
    '.png': 'image/png',
    '.mp3': 'audio/mpeg',
    '.mp4': 'video/mp4',
    '.html': 'text/html',
    '.txt': 'text/plain',
    '.css': 'text/css',
    '.json': 'application/json',
    '.xml': 'text/xml',
};

function mimeOf(name) {
    for (const [ext, mime] of Object.entries(RESOURCE_MIME)) {
        if (name.endsWith(ext)) return mime;
    }
    return '';
}

function ktString(s) {
    return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$') + '"';
}

async function main() {
    await download();

    const scriptlets = await build({
        stdin: {
            contents: [
                `export { builtinScriptlets } from '${SRC}/src/js/resources/scriptlets.js';`,
                `export { ArglistParser } from '${SRC}/src/js/arglist-parser.js';`,
            ].join('\n'),
            resolveDir: SRC, loader: 'js',
        },
        bundle: true, write: false, format: 'iife', globalName: '__uBO', platform: 'browser', target: ['es2019'],
    });
    writeFileSync(join(ASSETS, 'scriptlets.js'), `${LICENSE_BANNER}\n` + scriptlets.outputFiles[0].text + `
(function() {
    'use strict';
    // The runner of the scriptlets of a page (element_hiding.js): runs the rule of the engine by its name
    // and raw argument text, parsed as uBlock Origin parses it (its own ArglistParser, above).
    const registry = new Map();
    for ( const details of __uBO.builtinScriptlets ) {
        const entry = { fn: details.fn, dependencies: details.dependencies || [] };
        registry.set(details.name, entry);
        if ( Array.isArray(details.aliases) ) {
            for ( const alias of details.aliases ) { registry.set(alias, entry); }
        }
    }
    const parser = new __uBO.ArglistParser(',');
    const parseArgs = rawArgs => {
        const args = [];
        let i = 0;
        const end = rawArgs.length;
        for (;;) {
            const details = parser.nextArg(rawArgs, i);
            if ( i === end ) { break; }
            const arg = rawArgs.slice(details.argBeg, details.argEnd);
            args.push(details.transform ? parser.normalizeArg(arg) : arg);
            i = details.separatorEnd;
        }
        return args;
    };
    const ranDependencies = new Set();
    const run = (name, rawArgs) => {
        const entry = registry.get(name);
        if ( entry === undefined ) { return; }
        for ( const dependency of entry.dependencies ) {
            if ( ranDependencies.has(dependency) ) { continue; }
            ranDependencies.add(dependency);
            const depEntry = registry.get(dependency);
            if ( depEntry === undefined ) { continue; }
            try { depEntry.fn(); } catch (e) { }
        }
        const args = typeof rawArgs === 'string' && rawArgs !== '' ? parseArgs(rawArgs) : [];
        try { entry.fn(...args); } catch (e) { }
    };
    self.uBOScriptlets = { run };
})();
`);

    const procedural = await build({
        stdin: { contents: `import '${SRC}/src/js/contentscript-extra.js';`, resolveDir: SRC, loader: 'js' },
        bundle: true, write: false, format: 'iife', platform: 'browser', target: ['es2019'],
    });
    writeFileSync(join(ASSETS, 'procedural.js'), `${LICENSE_BANNER}\n(function() {
    'use strict';
    // The few services contentscript-extra.js expects of uBlock Origin, in the shape of a page script
    const vAPI = {};
    vAPI.randomToken = function() {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let token = '';
        for ( let i = 0; i < 8; i++ ) { token += chars.charAt(Math.random() * chars.length | 0); }
        return 't' + token;
    };
    vAPI.hideStyle = 'display: none !important;';
    vAPI.styleElement = undefined;
    const styleElement = () => {
        if ( vAPI.styleElement !== undefined ) { return vAPI.styleElement; }
        const style = document.createElement('style');
        style.setAttribute('data-tvbro-procedural', '');
        (document.head || document.documentElement).appendChild(style);
        vAPI.styleElement = style;
        return style;
    };
    vAPI.domFilterer = {
        proceduralFilterer: null,
        addCSS(css) { styleElement().appendChild(document.createTextNode(css)); },
        commit() { if ( this.proceduralFilterer ) { this.proceduralFilterer.commitNow(); } },
        hasListeners() { return false; },
        triggerListeners() { },
    };
    vAPI.domWatcher = {
        addListener(filterer) {
            const observe = () => {
                const root = document.documentElement;
                if ( root === null ) { return; }
                new MutationObserver(mutations => {
                    const added = [];
                    for ( const mutation of mutations ) {
                        if ( mutation.type !== 'childList' ) { continue; }
                        for ( const node of mutation.addedNodes ) { added.push(node); }
                    }
                    if ( added.length !== 0 ) { filterer.onDOMChanged(added, true); }
                }).observe(root, { childList: true, subtree: true });
            };
            if ( document.documentElement ) { observe(); }
            else { document.addEventListener('DOMContentLoaded', observe, { once: true }); }
        },
    };
` + procedural.outputFiles[0].text + `
    // What element_hiding.js applies: a compiled procedural filter (JSON, as the compiler gives it) or a
    // plain selector (a CSS-representable one)
    const filterer = new vAPI.DOMProceduralFilterer(vAPI.domFilterer);
    vAPI.domFilterer.proceduralFilterer = filterer;
    self.uBOProcedural = {
        apply(compiled) {
            let o = compiled;
            try { o = JSON.parse(compiled); } catch (e) { }
            if ( typeof o === 'string' ) {
                vAPI.domFilterer.addCSS(o + '\\n{' + vAPI.hideStyle + '}');
                return;
            }
            if ( o.cssable === true ) {
                const style = Array.isArray(o.action) && o.action[0] === 'style' ? o.action[1] : vAPI.hideStyle;
                vAPI.domFilterer.addCSS(o.selector + '\\n{' + style + '}');
                return;
            }
            filterer.addProceduralSelectors([o]);
        },
    };
})();
`);

    const compiler = await build({
        stdin: {
            contents: [
                `import { ExtSelectorCompiler } from '${SRC}/src/js/static-filtering-parser.js';`,
                `const compiler = new ExtSelectorCompiler();`,
                `self.uBOCompiler = {`,
                `    compile(selectors) {`,
                `        const result = {};`,
                `        for ( const selector of selectors ) {`,
                `            const out = {};`,
                `            result[selector] = compiler.compile(selector, out, { asProcedural: true }) === true`,
                `                ? out.compiled : null;`,
                `        }`,
                `        return JSON.stringify(result);`,
                `    },`,
                `};`,
            ].join('\n'),
            resolveDir: SRC, loader: 'js',
        },
        bundle: true, write: false, format: 'iife', platform: 'browser', target: ['es2019'],
    });
    writeFileSync(join(ASSETS, 'ublock_compiler.js'), `${LICENSE_BANNER}\n` + compiler.outputFiles[0].text);

    // the redirect resources, as files the app answers requests with
    const warDir = join(SRC, 'src', 'web_accessible_resources');
    const resourcesDir = join(ASSETS, 'adblock_resources');
    if (!existsSync(warDir)) throw new Error('no web_accessible_resources in ' + SRC);
    rmSync(resourcesDir, { recursive: true, force: true });
    cpSync(warDir, resourcesDir, { recursive: true });

    // the table of the redirect resources, from redirect-resources.js itself (built to JSON)
    const table = await build({
        stdin: {
            contents: [
                `import resources from '${SRC}/src/js/redirect-resources.js';`,
                `console.log(JSON.stringify(Array.from(resources)));`,
            ].join('\n'),
            resolveDir: SRC, loader: 'js',
        },
        bundle: true, write: false, format: 'cjs', platform: 'node',
    });
    const tableFile = join('/tmp', 'redirect-resources-' + PINNED + '.cjs');
    writeFileSync(tableFile, table.outputFiles[0].text);
    const json = execFileSync(process.execPath, [tableFile], { encoding: 'utf8' }).trim();
    const entries = JSON.parse(json);
    const lines = [];
    for (const [name, details] of entries) {
        const aliases = details.alias === undefined ? [] : (Array.isArray(details.alias) ? details.alias : [details.alias]);
        const file = name === 'empty' ? null : name; // `empty` has no file: an empty response
        const mime = file === null ? '' : mimeOf(file);
        lines.push(`        ${ktString(name)} to RedirectResources.Resource(${file === null ? 'null' : ktString(file)}, ${ktString(mime)}, listOf(${aliases.map(ktString).join(', ')}))`);
    }
    const kt = `package com.phlox.tvwebbrowser.browser.adblock

/**
 * The redirect resources of uBlock Origin (its \`\$redirect=\` tokens): the file of each in
 * assets/adblock_resources/ and the MIME type to answer its requests with. Generated from its
 * redirect-resources.js by tools/ublock, do not edit.
 */
object RedirectResources {
    data class Resource(val file: String?, val mime: String, val aliases: List<String>)

    val resources: Map<String, Resource> = mapOf(
${lines.join(',\n')}
    )

    /** The resource of a \`$redirect=\` token, its aliases resolved; null for an unknown token */
    fun find(token: String): Resource? = resources[token]
}
`;
    writeFileSync(join(ROOT, 'app', 'src', 'main', 'java', 'com', 'phlox', 'tvwebbrowser', 'browser', 'adblock', 'RedirectResources.kt'), kt);
    console.log('done');
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
