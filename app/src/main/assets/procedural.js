/*!
    uBlock Origin - a comprehensive, efficient content blocker
    Copyright (C) 2014-present Raymond Hill

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    Source: https://github.com/gorhill/uBlock (revision 1.77.4), bundled by tools/ublock.
*/
(function() {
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
(() => {
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/contentscript-extra.js
  var _listener, _observer;
  if (typeof vAPI === "object" && typeof vAPI.DOMProceduralFilterer !== "object") {
    const nonVisualElements = {
      head: true,
      link: true,
      meta: true,
      script: true,
      style: true
    };
    const regexFromString = (s, exact = false) => {
      if (s === "") {
        return /^/;
      }
      const match = /^\/(.+)\/([imu]*)$/.exec(s);
      if (match !== null) {
        return new RegExp(match[1], match[2] || void 0);
      }
      const reStr = s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(exact ? `^${reStr}$` : reStr);
    };
    const triggerDOMChange = () => {
      if (typeof vAPI !== "object") {
        return;
      }
      if (vAPI === null) {
        return;
      }
      const filterer = vAPI.domFilterer && vAPI.domFilterer.proceduralFilterer;
      filterer == null ? void 0 : filterer.onDOMChanged([null]);
    };
    class PSelectorTask {
      begin() {
      }
      end() {
      }
    }
    class PSelectorVoidTask extends PSelectorTask {
      constructor(task) {
        super();
        console.info(`uBO: :${task[0]}() operator does not exist`);
      }
      transpose() {
      }
    }
    class PSelectorContentTask extends PSelectorTask {
      constructor(task) {
        super();
        this.selector = task[1];
      }
      transpose(node, output) {
        const root = node.content;
        if (typeof (root == null ? void 0 : root.querySelectorAll) !== "function") {
          return;
        }
        const nodes = root.querySelectorAll(this.selector);
        output.push(...nodes);
      }
    }
    class PSelectorHasTextTask extends PSelectorTask {
      constructor(task) {
        super();
        this.needle = regexFromString(task[1]);
      }
      transpose(node, output) {
        if (this.needle.test(node.textContent)) {
          output.push(node);
        }
      }
    }
    class PSelectorIfTask extends PSelectorTask {
      constructor(task) {
        super();
        this.pselector = new PSelector(task[1]);
      }
      transpose(node, output) {
        if (this.pselector.test(node) === this.target) {
          output.push(node);
        }
      }
    }
    PSelectorIfTask.prototype.target = true;
    class PSelectorIfNotTask extends PSelectorIfTask {
    }
    PSelectorIfNotTask.prototype.target = false;
    class PSelectorMatchesAttrTask extends PSelectorTask {
      constructor(task) {
        super();
        this.reAttr = regexFromString(task[1].attr, true);
        this.reValue = regexFromString(task[1].value, true);
      }
      transpose(node, output) {
        if (typeof node.getAttributeNames !== "function") {
          return;
        }
        const attrs = node.getAttributeNames();
        for (const attr of attrs) {
          if (this.reAttr.test(attr) === false) {
            continue;
          }
          if (this.reValue.test(node.getAttribute(attr)) === false) {
            continue;
          }
          output.push(node);
        }
      }
    }
    class PSelectorMatchesCSSTask extends PSelectorTask {
      constructor(task) {
        super();
        this.name = task[1].name;
        this.pseudo = task[1].pseudo ? `::${task[1].pseudo}` : null;
        let arg0 = task[1].value, arg1;
        if (Array.isArray(arg0)) {
          arg1 = arg0[1];
          arg0 = arg0[0];
        }
        this.value = new RegExp(arg0, arg1);
      }
      transpose(node, output) {
        const style = window.getComputedStyle(node, this.pseudo);
        if (style !== null && this.value.test(style[this.name])) {
          output.push(node);
        }
      }
    }
    class PSelectorMatchesCSSAfterTask extends PSelectorMatchesCSSTask {
      constructor(task) {
        super(task);
        this.pseudo = "::after";
      }
    }
    class PSelectorMatchesCSSBeforeTask extends PSelectorMatchesCSSTask {
      constructor(task) {
        super(task);
        this.pseudo = "::before";
      }
    }
    class PSelectorMatchesMediaTask extends PSelectorTask {
      constructor(task) {
        super();
        this.mql = window.matchMedia(task[1]);
        if (this.mql.media === "not all") {
          return;
        }
        this.mql.addEventListener("change", triggerDOMChange);
      }
      transpose(node, output) {
        if (this.mql.matches === false) {
          return;
        }
        output.push(node);
      }
    }
    const _PSelectorMatchesPathTask = class _PSelectorMatchesPathTask extends PSelectorTask {
      constructor(task) {
        super();
        this.needle = regexFromString(
          task[1].replace(/\P{ASCII}/gu, (s) => encodeURIComponent(s))
        );
        if (__privateGet(_PSelectorMatchesPathTask, _listener)) {
          return;
        }
        __privateSet(_PSelectorMatchesPathTask, _listener, true);
        if (Boolean(self.navigation) === false) {
          return;
        }
        self.navigation.addEventListener("navigate", triggerDOMChange);
      }
      transpose(node, output) {
        if (this.needle.test(self.location.pathname + self.location.search)) {
          output.push(node);
        }
      }
    };
    _listener = new WeakMap();
    __privateAdd(_PSelectorMatchesPathTask, _listener);
    let PSelectorMatchesPathTask = _PSelectorMatchesPathTask;
    class PSelectorMatchesPropTask extends PSelectorTask {
      constructor(task) {
        super();
        this.props = task[1].attr.split(".");
        this.reValue = task[1].value !== "" ? regexFromString(task[1].value, true) : null;
      }
      transpose(node, output) {
        let value = node;
        for (const prop of this.props) {
          if (value === void 0) {
            return;
          }
          if (value === null) {
            return;
          }
          value = value[prop];
        }
        if (this.reValue === null) {
          if (value === void 0) {
            return;
          }
        } else if (this.reValue.test(value) === false) {
          return;
        }
        output.push(node);
      }
    }
    class PSelectorMinTextLengthTask extends PSelectorTask {
      constructor(task) {
        super();
        this.min = task[1];
      }
      transpose(node, output) {
        if (node.textContent.length >= this.min) {
          output.push(node);
        }
      }
    }
    class PSelectorOthersTask extends PSelectorTask {
      constructor() {
        super();
        this.targets = /* @__PURE__ */ new Set();
      }
      begin() {
        this.targets.clear();
      }
      end(output) {
        const toKeep = new Set(this.targets);
        const toDiscard = /* @__PURE__ */ new Set();
        const body = document.body;
        const head = document.head;
        let discard = null;
        for (let keep of this.targets) {
          while (keep !== null && keep !== body && keep !== head) {
            toKeep.add(keep);
            toDiscard.delete(keep);
            discard = keep.previousElementSibling;
            while (discard !== null) {
              if (nonVisualElements[discard.localName] !== true) {
                if (toKeep.has(discard) === false) {
                  toDiscard.add(discard);
                }
              }
              discard = discard.previousElementSibling;
            }
            discard = keep.nextElementSibling;
            while (discard !== null) {
              if (nonVisualElements[discard.localName] !== true) {
                if (toKeep.has(discard) === false) {
                  toDiscard.add(discard);
                }
              }
              discard = discard.nextElementSibling;
            }
            keep = keep.parentElement;
          }
        }
        for (discard of toDiscard) {
          output.push(discard);
        }
        this.targets.clear();
      }
      transpose(candidate) {
        for (const target of this.targets) {
          if (target.contains(candidate)) {
            return;
          }
          if (candidate.contains(target)) {
            this.targets.delete(target);
          }
        }
        this.targets.add(candidate);
      }
    }
    class PSelectorShadowTask extends PSelectorTask {
      constructor(task) {
        super();
        this.selector = task[1];
      }
      transpose(node, output) {
        const root = this.openOrClosedShadowRoot(node);
        if (root === null) {
          return;
        }
        const nodes = root.querySelectorAll(this.selector);
        output.push(...nodes);
      }
      get openOrClosedShadowRoot() {
        if (PSelectorShadowTask.openOrClosedShadowRoot !== void 0) {
          return PSelectorShadowTask.openOrClosedShadowRoot;
        }
        const { chrome } = self;
        if (typeof chrome === "object" && chrome !== null) {
          if (chrome.dom instanceof Object) {
            if (typeof chrome.dom.openOrClosedShadowRoot === "function") {
              PSelectorShadowTask.openOrClosedShadowRoot = chrome.dom.openOrClosedShadowRoot;
              return PSelectorShadowTask.openOrClosedShadowRoot;
            }
          }
        }
        PSelectorShadowTask.openOrClosedShadowRoot = (node) => node.openOrClosedShadowRoot || null;
        return PSelectorShadowTask.openOrClosedShadowRoot;
      }
    }
    class PSelectorSpathTask extends PSelectorTask {
      constructor(task) {
        super();
        this.spath = task[1];
        this.nth = /^(?:\s*[+~]|:)/.test(this.spath);
        if (this.nth) {
          return;
        }
        if (/^\s*>/.test(this.spath)) {
          this.spath = `:scope ${this.spath.trim()}`;
        }
      }
      transpose(node, output) {
        const nodes = this.nth ? PSelectorSpathTask.qsa(node, this.spath) : node.querySelectorAll(this.spath);
        for (const node2 of nodes) {
          output.push(node2);
        }
      }
      // Helper method for other operators.
      static qsa(node, selector) {
        const parent = node.parentElement;
        if (parent === null) {
          return [];
        }
        let pos = 1;
        for (; ; ) {
          node = node.previousElementSibling;
          if (node === null) {
            break;
          }
          pos += 1;
        }
        return parent.querySelectorAll(
          `:scope > :nth-child(${pos})${selector}`
        );
      }
    }
    class PSelectorUpwardTask extends PSelectorTask {
      constructor(task) {
        super();
        const arg = task[1];
        if (typeof arg === "number") {
          this.i = arg;
        } else {
          this.s = arg;
        }
      }
      transpose(node, output) {
        if (this.s !== "") {
          const parent = node.parentElement;
          if (parent === null) {
            return;
          }
          node = parent.closest(this.s);
          if (node === null) {
            return;
          }
        } else {
          let nth = this.i;
          for (; ; ) {
            node = node.parentElement;
            if (node === null) {
              return;
            }
            nth -= 1;
            if (nth === 0) {
              break;
            }
          }
        }
        output.push(node);
      }
    }
    PSelectorUpwardTask.prototype.i = 0;
    PSelectorUpwardTask.prototype.s = "";
    const _PSelectorWatchAttrs = class _PSelectorWatchAttrs extends PSelectorTask {
      constructor(task) {
        super();
        this.observed = /* @__PURE__ */ new WeakSet();
        this.observerOptions = {
          attributes: true,
          subtree: true
        };
        const attrs = task[1];
        if (Array.isArray(attrs) && attrs.length !== 0) {
          this.observerOptions.attributeFilter = task[1];
        }
      }
      transpose(node, output) {
        output.push(node);
        if (this.observed.has(node)) {
          return;
        }
        if (__privateGet(_PSelectorWatchAttrs, _observer) === void 0) {
          __privateSet(_PSelectorWatchAttrs, _observer, new MutationObserver(triggerDOMChange));
        }
        __privateGet(_PSelectorWatchAttrs, _observer).observe(node, this.observerOptions);
        this.observed.add(node);
      }
    };
    _observer = new WeakMap();
    __privateAdd(_PSelectorWatchAttrs, _observer);
    let PSelectorWatchAttrs = _PSelectorWatchAttrs;
    class PSelectorXpathTask extends PSelectorTask {
      constructor(task) {
        super();
        this.xpe = document.createExpression(task[1], null);
        this.xpr = null;
      }
      transpose(node, output) {
        this.xpr = this.xpe.evaluate(
          node,
          XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,
          this.xpr
        );
        let j = this.xpr.snapshotLength;
        while (j--) {
          const node2 = this.xpr.snapshotItem(j);
          if (node2.nodeType === 1) {
            output.push(node2);
          }
        }
      }
    }
    class PSelector {
      constructor(o) {
        this.selector = o.selector;
        this.tasks = [];
        const tasks = [];
        if (Array.isArray(o.tasks) === false) {
          return;
        }
        for (const task of o.tasks) {
          const ctor = this.operatorToTaskMap.get(task[0]) || PSelectorVoidTask;
          tasks.push(new ctor(task));
        }
        this.tasks = tasks;
      }
      prime(input) {
        const root = input || document;
        if (this.selector === "") {
          return [root];
        }
        if (input !== document) {
          const c0 = this.selector.charCodeAt(0);
          if (c0 === 43 || c0 === 126) {
            return Array.from(PSelectorSpathTask.qsa(input, this.selector));
          } else if (c0 === 62) {
            return Array.from(input.querySelectorAll(`:scope ${this.selector}`));
          }
        }
        return Array.from(root.querySelectorAll(this.selector));
      }
      exec(input) {
        let nodes = this.prime(input);
        for (const task of this.tasks) {
          if (nodes.length === 0) {
            break;
          }
          const transposed = [];
          task.begin();
          for (const node of nodes) {
            task.transpose(node, transposed);
          }
          task.end(transposed);
          nodes = transposed;
        }
        return nodes;
      }
      test(input) {
        const nodes = this.prime(input);
        for (const node of nodes) {
          let output = [node];
          for (const task of this.tasks) {
            const transposed = [];
            task.begin();
            for (const node2 of output) {
              task.transpose(node2, transposed);
            }
            task.end(transposed);
            output = transposed;
            if (output.length === 0) {
              break;
            }
          }
          if (output.length !== 0) {
            return true;
          }
        }
        return false;
      }
    }
    PSelector.prototype.operatorToTaskMap = /* @__PURE__ */ new Map([
      ["content", PSelectorContentTask],
      ["has", PSelectorIfTask],
      ["has-text", PSelectorHasTextTask],
      ["if", PSelectorIfTask],
      ["if-not", PSelectorIfNotTask],
      ["matches-attr", PSelectorMatchesAttrTask],
      ["matches-css", PSelectorMatchesCSSTask],
      ["matches-css-after", PSelectorMatchesCSSAfterTask],
      ["matches-css-before", PSelectorMatchesCSSBeforeTask],
      ["matches-media", PSelectorMatchesMediaTask],
      ["matches-path", PSelectorMatchesPathTask],
      ["matches-prop", PSelectorMatchesPropTask],
      ["min-text-length", PSelectorMinTextLengthTask],
      ["not", PSelectorIfNotTask],
      ["others", PSelectorOthersTask],
      ["shadow", PSelectorShadowTask],
      ["spath", PSelectorSpathTask],
      ["upward", PSelectorUpwardTask],
      ["watch-attr", PSelectorWatchAttrs],
      ["xpath", PSelectorXpathTask]
    ]);
    class PSelectorRoot extends PSelector {
      constructor(o) {
        super(o);
        this.budget = 200;
        this.raw = o.raw;
        this.cost = 0;
        this.lastAllowanceTime = 0;
        this.action = o.action;
      }
      prime(input) {
        try {
          return super.prime(input);
        } catch {
        }
        return [];
      }
    }
    PSelectorRoot.prototype.hit = false;
    class ProceduralFilterer {
      constructor(domFilterer) {
        this.domFilterer = domFilterer;
        this.mustApplySelectors = false;
        this.selectors = /* @__PURE__ */ new Map();
        this.masterToken = vAPI.randomToken();
        this.styleTokenMap = /* @__PURE__ */ new Map();
        this.styledNodes = /* @__PURE__ */ new Set();
        if (vAPI.domWatcher instanceof Object) {
          vAPI.domWatcher.addListener(this);
        }
      }
      addProceduralSelectors(selectors) {
        const addedSelectors = [];
        let mustCommit = false;
        for (const selector of selectors) {
          if (this.selectors.has(selector.raw)) {
            continue;
          }
          const pselector = new PSelectorRoot(selector);
          this.primeProceduralSelector(pselector);
          this.selectors.set(selector.raw, pselector);
          addedSelectors.push(pselector);
          mustCommit = true;
        }
        if (mustCommit === false) {
          return;
        }
        this.mustApplySelectors = this.selectors.size !== 0;
        this.domFilterer.commit();
        if (this.domFilterer.hasListeners()) {
          this.domFilterer.triggerListeners({
            procedural: addedSelectors
          });
        }
      }
      // This allows to perform potentially expensive initialization steps
      // before the filters are ready to be applied.
      primeProceduralSelector(pselector) {
        if (pselector.action === void 0) {
          this.styleTokenFromStyle(vAPI.hideStyle);
        } else if (pselector.action[0] === "style") {
          this.styleTokenFromStyle(pselector.action[1]);
        }
        return pselector;
      }
      commitNow() {
        if (this.selectors.size === 0) {
          return;
        }
        this.mustApplySelectors = false;
        const toUnstyle = this.styledNodes;
        this.styledNodes = /* @__PURE__ */ new Set();
        let t0 = Date.now();
        for (const pselector of this.selectors.values()) {
          const allowance = Math.floor((t0 - pselector.lastAllowanceTime) / 2e3);
          if (allowance >= 1) {
            pselector.budget += allowance * 50;
            if (pselector.budget > 200) {
              pselector.budget = 200;
            }
            pselector.lastAllowanceTime = t0;
          }
          if (pselector.budget <= 0) {
            continue;
          }
          const nodes = pselector.exec();
          const t1 = Date.now();
          pselector.budget += t0 - t1;
          if (pselector.budget < -500) {
            console.info("uBO: disabling %s", pselector.raw);
            pselector.budget = -2147483647;
          }
          t0 = t1;
          if (nodes.length === 0) {
            continue;
          }
          pselector.hit = true;
          this.processNodes(nodes, pselector.action);
        }
        this.unprocessNodes(toUnstyle);
      }
      styleTokenFromStyle(style) {
        if (style === void 0) {
          return;
        }
        let styleToken = this.styleTokenMap.get(style);
        if (styleToken !== void 0) {
          return styleToken;
        }
        styleToken = vAPI.randomToken();
        this.styleTokenMap.set(style, styleToken);
        this.domFilterer.addCSS(
          `[${this.masterToken}][${styleToken}]
{${style}}`,
          { silent: true, mustInject: true }
        );
        return styleToken;
      }
      processNodes(nodes, action) {
        const op = action && action[0] || "";
        const arg = op !== "" ? action[1] : "";
        switch (op) {
          case "":
          /* fall through */
          case "style": {
            const styleToken = this.styleTokenFromStyle(
              arg === "" ? vAPI.hideStyle : arg
            );
            for (const node of nodes) {
              node.setAttribute(this.masterToken, "");
              node.setAttribute(styleToken, "");
              this.styledNodes.add(node);
            }
            break;
          }
          case "remove": {
            for (const node of nodes) {
              node.remove();
              node.textContent = "";
            }
            break;
          }
          case "remove-attr": {
            const reAttr = regexFromString(arg, true);
            for (const node of nodes) {
              for (const name of node.getAttributeNames()) {
                if (reAttr.test(name) === false) {
                  continue;
                }
                node.removeAttribute(name);
              }
            }
            break;
          }
          case "remove-class": {
            const reClass = regexFromString(arg, true);
            for (const node of nodes) {
              const cl = node.classList;
              for (const name of cl.values()) {
                if (reClass.test(name) === false) {
                  continue;
                }
                cl.remove(name);
              }
            }
            break;
          }
          default:
            break;
        }
      }
      // TODO: Current assumption is one style per hit element. Could be an
      //       issue if an element has multiple styling and one styling is
      //       brought back. Possibly too rare to care about this for now.
      unprocessNodes(nodes) {
        for (const node of nodes) {
          if (this.styledNodes.has(node)) {
            continue;
          }
          node.removeAttribute(this.masterToken);
        }
      }
      createProceduralFilter(o) {
        return this.primeProceduralSelector(
          new PSelectorRoot(typeof o === "string" ? JSON.parse(o) : o)
        );
      }
      onDOMCreated() {
      }
      onDOMChanged(addedNodes, removedNodes) {
        if (this.selectors.size === 0) {
          return;
        }
        this.mustApplySelectors = this.mustApplySelectors || addedNodes.length !== 0 || removedNodes;
        this.domFilterer.commit();
      }
    }
    vAPI.DOMProceduralFilterer = ProceduralFilterer;
  }
})();

    // What element_hiding.js applies: a compiled procedural filter (JSON, as the compiler gives it) or a
    // plain selector (a CSS-representable one)
    const filterer = new vAPI.DOMProceduralFilterer(vAPI.domFilterer);
    vAPI.domFilterer.proceduralFilterer = filterer;
    self.uBOProcedural = {
        apply(compiled) {
            let o = compiled;
            try { o = JSON.parse(compiled); } catch (e) { }
            if ( typeof o === 'string' ) {
                vAPI.domFilterer.addCSS(o + '\n{' + vAPI.hideStyle + '}');
                return;
            }
            if ( o.cssable === true ) {
                const style = Array.isArray(o.action) && o.action[0] === 'style' ? o.action[1] : vAPI.hideStyle;
                vAPI.domFilterer.addCSS(o.selector + '\n{' + style + '}');
                return;
            }
            filterer.addProceduralSelectors([o]);
        },
    };
})();
