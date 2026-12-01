/*!
    uBlock Origin - a comprehensive, efficient content blocker
    Copyright (C) 2014-present Raymond Hill

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    Source: https://github.com/gorhill/uBlock (revision 1.77.4), bundled by tools/ublock.
*/
var __uBO = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // <stdin>
  var stdin_exports = {};
  __export(stdin_exports, {
    ArglistParser: () => ArglistParser,
    builtinScriptlets: () => builtinScriptlets
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/base.js
  var registeredScriptlets = [];
  var registerScriptlet = (fn, details) => {
    if (typeof details !== "object") {
      throw new ReferenceError("Missing scriptlet details");
    }
    details.fn = fn;
    fn.details = details;
    if (Array.isArray(details.dependencies)) {
      details.dependencies.forEach((fn2, i, array) => {
        if (typeof fn2 !== "function") {
          return;
        }
        array[i] = fn2.details.name;
      });
    }
    registeredScriptlets.push(details);
  };

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/safe-self.js
  function safeSelf() {
    if (safeSelf.safe) {
      return safeSelf.safe;
    }
    const self2 = globalThis;
    const safe = {
      "Array_from": Array.from,
      "Error": self2.Error,
      "Function_toString": Function.prototype.call.bind(self2.Function.prototype.toString),
      "Math_floor": Math.floor,
      "Math_max": Math.max,
      "Math_min": Math.min,
      "Math_random": Math.random,
      "Object": Object,
      "Object_defineProperty": Object.defineProperty.bind(Object),
      "Object_defineProperties": Object.defineProperties.bind(Object),
      "Object_fromEntries": Object.fromEntries.bind(Object),
      "Object_getOwnPropertyDescriptor": Object.getOwnPropertyDescriptor.bind(Object),
      "Object_hasOwn": Object.hasOwn.bind(Object),
      "Object_toString": Object.prototype.toString,
      "RegExp": self2.RegExp,
      "RegExp_test": Function.prototype.call.bind(self2.RegExp.prototype.test),
      "RegExp_exec": self2.RegExp.prototype.exec,
      "Request_clone": self2.Request.prototype.clone,
      "String": self2.String,
      "String_fromCharCode": String.fromCharCode,
      "String_includes": String.prototype.includes,
      "String_split": String.prototype.split,
      "XMLHttpRequest": self2.XMLHttpRequest,
      "XMLHttpRequest_open": Function.prototype.call.bind(self2.XMLHttpRequest.prototype.open),
      "XMLHttpRequest_send": Function.prototype.call.bind(self2.XMLHttpRequest.prototype.send),
      "addEventListener": self2.EventTarget.prototype.addEventListener,
      "removeEventListener": self2.EventTarget.prototype.removeEventListener,
      "fetch": self2.fetch,
      "JSON": self2.JSON,
      "JSON_parse": Function.prototype.call.bind(self2.JSON.parse, self2.JSON),
      "JSON_stringify": Function.prototype.call.bind(self2.JSON.stringify, self2.JSON),
      "structuredClone": Function.prototype.call.bind(self2.structuredClone, self2),
      "log": console.log.bind(console),
      // Properties
      logLevel: 0,
      // Methods
      makeLogPrefix(...args) {
        return this.sendToLogger && `[${args.join(" \u205D ")}]` || "";
      },
      uboLog(...args) {
        if (this.sendToLogger === void 0) {
          return;
        }
        if (args === void 0 || args[0] === "") {
          return;
        }
        return this.sendToLogger("info", ...args);
      },
      uboErr(...args) {
        if (this.sendToLogger === void 0) {
          return;
        }
        if (args === void 0 || args[0] === "") {
          return;
        }
        return this.sendToLogger("error", ...args);
      },
      escapeRegexChars(s) {
        return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      },
      initPattern(pattern, options = {}) {
        if (pattern === "") {
          return { matchAll: true, expect: true };
        }
        const expect = options.canNegate !== true || pattern.startsWith("!") === false;
        if (expect === false) {
          pattern = pattern.slice(1);
        }
        const match = /^\/(.+)\/([gimsu]*)$/.exec(pattern);
        if (match !== null) {
          return {
            re: new this.RegExp(
              match[1],
              match[2] || options.flags
            ),
            expect
          };
        }
        if (options.flags !== void 0) {
          return {
            re: new this.RegExp(
              this.escapeRegexChars(pattern),
              options.flags
            ),
            expect
          };
        }
        return { pattern, expect };
      },
      testPattern(details, haystack) {
        if (details.matchAll) {
          return true;
        }
        if (details.re) {
          return this.RegExp_test(details.re, haystack) === details.expect;
        }
        return this.String_includes.call(`${haystack}`, details.pattern) === details.expect;
      },
      patternToRegex(pattern, flags = void 0, verbatim = false) {
        if (pattern === "") {
          return /^/;
        }
        const match = /^\/(.+)\/([gimsu]*)$/.exec(pattern);
        if (match === null) {
          const reStr = this.escapeRegexChars(pattern);
          return new RegExp(verbatim ? `^${reStr}$` : reStr, flags);
        }
        try {
          return new RegExp(match[1], match[2] || void 0);
        } catch {
        }
        return /^/;
      },
      parseVarargs(varargs) {
        const entries = varargs.reduce((out, v, i, a) => {
          if (i & 1) {
            return out;
          }
          const rawValue = a[i + 1];
          const value = /^\d+$/.test(rawValue) ? parseInt(rawValue, 10) : rawValue;
          out.push([a[i], value]);
          return out;
        }, []);
        return this.Object_fromEntries(entries);
      }
    };
    safeSelf.safe = safe;
    if (scriptletGlobals.bcSecret === void 0) {
      return safe;
    }
    safe.logLevel = scriptletGlobals.logLevel || 1;
    let lastLogType = "";
    let lastLogText = "";
    let lastLogTime = 0;
    safe.toLogText = (type, ...args) => {
      if (args.length === 0) {
        return;
      }
      const text = `[${document.location.hostname || document.location.href}]${args.join(" ")}`;
      if (text === lastLogText && type === lastLogType) {
        if (Date.now() - lastLogTime < 5e3) {
          return;
        }
      }
      lastLogType = type;
      lastLogText = text;
      lastLogTime = Date.now();
      return text;
    };
    try {
      const bc = new self2.BroadcastChannel(scriptletGlobals.bcSecret);
      let bcBuffer = [];
      safe.sendToLogger = (type, ...args) => {
        const text = safe.toLogText(type, ...args);
        if (text === void 0) {
          return;
        }
        if (bcBuffer === void 0) {
          return bc.postMessage({ what: "messageToLogger", type, text });
        }
        bcBuffer.push({ type, text });
      };
      bc.onmessage = (ev) => {
        const msg = ev.data;
        switch (msg) {
          case "iamready!":
            if (bcBuffer === void 0) {
              break;
            }
            bcBuffer.forEach(
              ({ type, text }) => bc.postMessage({ what: "messageToLogger", type, text })
            );
            bcBuffer = void 0;
            break;
          case "setScriptletLogLevelToOne":
            safe.logLevel = 1;
            break;
          case "setScriptletLogLevelToTwo":
            safe.logLevel = 2;
            break;
        }
      };
      bc.postMessage("areyouready?");
    } catch {
      safe.sendToLogger = (type, ...args) => {
        const text = safe.toLogText(type, ...args);
        if (text === void 0) {
          return;
        }
        safe.log(`uBO ${text}`);
      };
    }
    return safe;
  }
  registerScriptlet(safeSelf, {
    name: "safe-self.fn"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/utils.js
  function getRandomTokenFn() {
    const safe = safeSelf();
    return safe.String_fromCharCode(Date.now() % 26 + 97) + safe.Math_floor(safe.Math_random() * 982451653 + 982451653).toString(36);
  }
  registerScriptlet(getRandomTokenFn, {
    name: "get-random-token.fn",
    dependencies: [
      safeSelf
    ]
  });
  function getExceptionTokenFn() {
    const token = getRandomTokenFn();
    const oe = self.onerror;
    self.onerror = function(msg, ...args) {
      if (typeof msg === "string" && msg.includes(token)) {
        return true;
      }
      if (oe instanceof Function) {
        return oe.call(this, msg, ...args);
      }
    }.bind();
    return token;
  }
  registerScriptlet(getExceptionTokenFn, {
    name: "get-exception-token.fn",
    dependencies: [
      getRandomTokenFn
    ]
  });
  function trapPropertyFn(propChain, handler, options = {}) {
    if (propChain === "") {
      return;
    }
    let owner = self;
    let prop = propChain;
    for (; ; ) {
      const pos = prop.indexOf(".");
      if (pos === -1) {
        break;
      }
      owner = owner[prop.slice(0, pos)];
      if (owner instanceof Object === false) {
        return;
      }
      prop = prop.slice(pos + 1);
    }
    const safe = safeSelf();
    if (trapPropertyFn.db === void 0) {
      trapPropertyFn.db = /* @__PURE__ */ new WeakMap();
      trapPropertyFn.entryFromContext = (owner2, prop2) => {
        const handlers2 = trapPropertyFn.db.get(owner2);
        return handlers2 == null ? void 0 : handlers2.get(prop2);
      };
      trapPropertyFn.getter = (owner2, prop2) => {
        const entry2 = trapPropertyFn.entryFromContext(owner2, prop2);
        if (entry2 === void 0) {
          return;
        }
        let r = entry2.value;
        for (const desc2 of entry2.stack) {
          try {
            r = desc2.get();
          } catch (e) {
            if (entry2.canThrow) {
              throw e;
            }
          }
        }
        return r;
      };
      trapPropertyFn.setter = (owner2, prop2, value) => {
        const entry2 = trapPropertyFn.entryFromContext(owner2, prop2);
        if (entry2 === void 0) {
          return;
        }
        entry2.value = value;
        for (const desc2 of entry2.stack) {
          try {
            desc2.set(value);
          } catch (e) {
            if (entry2.canThrow) {
              throw e;
            }
          }
        }
      };
    }
    const { db } = trapPropertyFn;
    const handlers = db.get(owner) || /* @__PURE__ */ new Map();
    if (handlers.size === 0) {
      db.set(owner, handlers);
    }
    const entry = handlers.get(prop) || {
      value: owner[prop],
      stack: []
    };
    entry.stack.push(handler);
    if (entry.stack.length > 1) {
      return entry.value;
    }
    Object.assign(entry, options);
    handlers.set(prop, entry);
    const desc = safe.Object_getOwnPropertyDescriptor(owner, prop);
    if (desc instanceof safe.Object) {
      if (desc.get || desc.set) {
        entry.stack.push(desc);
      }
    }
    try {
      safe.Object_defineProperty(owner, prop, {
        get() {
          return trapPropertyFn.getter(owner, prop);
        },
        set(value) {
          trapPropertyFn.setter(owner, prop, value);
        }
      });
    } catch {
    }
    return entry.value;
  }
  registerScriptlet(trapPropertyFn, {
    name: "trap-property-access.fn",
    dependencies: [
      safeSelf
    ]
  });
  function collateFetchArgumentsFn(resource, options) {
    const safe = safeSelf();
    const props = [
      "body",
      "cache",
      "credentials",
      "duplex",
      "headers",
      "integrity",
      "keepalive",
      "method",
      "mode",
      "priority",
      "redirect",
      "referrer",
      "referrerPolicy",
      "url"
    ];
    const out = {};
    if (collateFetchArgumentsFn.collateKnownProps === void 0) {
      collateFetchArgumentsFn.collateKnownProps = (src, out2) => {
        for (const prop of props) {
          if (src[prop] === void 0) {
            continue;
          }
          out2[prop] = src[prop];
        }
      };
    }
    if (typeof resource !== "object" || safe.Object_toString.call(resource) !== "[object Request]") {
      out.url = `${resource}`;
    } else {
      let clone;
      try {
        clone = safe.Request_clone.call(resource);
      } catch {
      }
      collateFetchArgumentsFn.collateKnownProps(clone || resource, out);
    }
    if (typeof options === "object" && options !== null) {
      collateFetchArgumentsFn.collateKnownProps(options, out);
    }
    return out;
  }
  registerScriptlet(collateFetchArgumentsFn, {
    name: "collate-fetch-arguments.fn",
    dependencies: [
      safeSelf
    ]
  });
  function parsePropertiesToMatchFn(propsToMatch, implicit = "") {
    const safe = safeSelf();
    const needles = /* @__PURE__ */ new Map();
    if (propsToMatch === void 0 || propsToMatch === "") {
      return needles;
    }
    const options = { canNegate: true };
    for (const needle of safe.String_split.call(propsToMatch, /\s+/)) {
      let [prop, pattern] = safe.String_split.call(needle, ":");
      if (prop === "") {
        continue;
      }
      if (pattern !== void 0 && /[^$\w -]/.test(prop)) {
        prop = `${prop}:${pattern}`;
        pattern = void 0;
      }
      if (pattern !== void 0) {
        needles.set(prop, safe.initPattern(pattern, options));
      } else if (implicit !== "") {
        needles.set(implicit, safe.initPattern(prop, options));
      }
    }
    return needles;
  }
  registerScriptlet(parsePropertiesToMatchFn, {
    name: "parse-properties-to-match.fn",
    dependencies: [
      safeSelf
    ]
  });
  function matchObjectPropertiesFn(propNeedles, ...objs) {
    const safe = safeSelf();
    const matched = [];
    for (const obj of objs) {
      if (obj instanceof Object === false) {
        continue;
      }
      for (const [prop, details] of propNeedles) {
        let value = obj[prop];
        if (value === void 0) {
          continue;
        }
        if (typeof value !== "string") {
          try {
            value = safe.JSON_stringify(value);
          } catch {
          }
          if (typeof value !== "string") {
            continue;
          }
        }
        if (safe.testPattern(details, value) === false) {
          return;
        }
        matched.push(`${prop}: ${value}`);
      }
    }
    return matched;
  }
  registerScriptlet(matchObjectPropertiesFn, {
    name: "match-object-properties.fn",
    dependencies: [
      safeSelf
    ]
  });
  function generateContentFn(trusted, directive) {
    const safe = safeSelf();
    const randomize = (len) => {
      const chunks = [];
      let textSize = 0;
      do {
        const s = safe.Math_random().toString(36).slice(2);
        chunks.push(s);
        textSize += s.length;
      } while (textSize < len);
      return chunks.join(" ").slice(0, len);
    };
    if (directive === "true") {
      return randomize(10);
    }
    if (directive === "emptyObj") {
      return "{}";
    }
    if (directive === "emptyArr") {
      return "[]";
    }
    if (directive === "emptyStr") {
      return "";
    }
    if (directive.startsWith("length:")) {
      const match = /^length:(\d+)(?:-(\d+))?$/.exec(directive);
      if (match === null) {
        return "";
      }
      const min = parseInt(match[1], 10);
      const extent = safe.Math_max(parseInt(match[2], 10) || 0, min) - min;
      const len = safe.Math_min(min + extent * safe.Math_random(), 5e5);
      return randomize(len | 0);
    }
    if (directive.startsWith("war:")) {
      return "";
    }
    if (directive.startsWith("join:")) {
      const parts = directive.slice(7).split(directive.slice(5, 7)).map((a) => generateContentFn(trusted, a));
      return parts.some((a) => a instanceof Promise) ? Promise.all(parts).then((parts2) => parts2.join("")) : parts.join("");
    }
    if (trusted) {
      return directive;
    }
    return "";
  }
  registerScriptlet(generateContentFn, {
    name: "generate-content.fn",
    dependencies: [
      safeSelf
    ]
  });
  function onIdleFn(fn, options) {
    if (self.requestIdleCallback) {
      return self.requestIdleCallback(fn, options);
    }
    return self.requestAnimationFrame(fn);
  }
  registerScriptlet(onIdleFn, {
    name: "on-idle.fn"
  });
  function offIdleFn(id) {
    if (self.requestIdleCallback) {
      return self.cancelIdleCallback(id);
    }
    return self.cancelAnimationFrame(id);
  }
  registerScriptlet(offIdleFn, {
    name: "off-idle.fn"
  });
  function sleepFn(ms = 0) {
    const nap = () => {
      return new Promise((resolve) => {
        self.requestAnimationFrame(resolve);
      });
    };
    const until = Date.now() + ms;
    const sleep = async (resolve) => {
      do {
        await nap();
      } while (Date.now() < until);
      resolve();
    };
    return new Promise((resolve) => {
      sleep(resolve);
    });
  }
  registerScriptlet(sleepFn, {
    name: "sleep.fn"
  });
  function lookupElementsFn(directive, until = 0) {
    if (lookupElementsFn.querySelectorEx === void 0) {
      lookupElementsFn.getShadowRoot = (elem) => {
        var _a, _b;
        if (elem.openOrClosedShadowRoot) {
          return elem.openOrClosedShadowRoot;
        }
        if ((_b = (_a = self.chrome) == null ? void 0 : _a.dom) == null ? void 0 : _b.openOrClosedShadowRoot) {
          return self.chrome.dom.openOrClosedShadowRoot(elem);
        }
        return elem.shadowRoot;
      };
      lookupElementsFn.queryOrEvaluateSelector = (selector, context) => {
        if (selector.startsWith("xpath:") === false) {
          return Array.from(context.querySelectorAll(selector));
        }
        const result = document.evaluate(selector.slice(6), context, null, 7, null);
        const out = [];
        if (result.resultType === 7) {
          for (let i = 0; i < result.snapshotLength; i++) {
            out[i] = result.snapshotItem(i);
          }
        }
        return out;
      };
      lookupElementsFn.querySelectorEx = (selector, context = document) => {
        const pos = selector.indexOf(" >>> ");
        if (pos === -1) {
          return lookupElementsFn.queryOrEvaluateSelector(selector, context);
        }
        const outside = selector.slice(0, pos).trim();
        const inside = selector.slice(pos + 5).trim();
        const elems = lookupElementsFn.queryOrEvaluateSelector(outside, context);
        const out = [];
        for (let i = 0; i < elems.length; i++) {
          const shadowRoot = lookupElementsFn.getShadowRoot(elems[i]);
          if (Boolean(shadowRoot) === false) {
            continue;
          }
          lookupElementsFn.querySelectorEx(inside, shadowRoot).forEach((a) => out.push(a));
        }
        return out;
      };
      lookupElementsFn.lookup = (directive2) => {
        const beVisible = directive2.startsWith("when-visible:");
        const selector = beVisible ? directive2.slice(13) : directive2;
        const elems = lookupElementsFn.querySelectorEx(selector);
        if (beVisible !== true) {
          return elems;
        }
        return elems.filter((a) => a.checkVisibility({
          opacityProperty: true,
          visibilityProperty: true
        }));
      };
      lookupElementsFn.lookupAsync = (details) => {
        const elems = lookupElementsFn.lookup(details.directive);
        if (elems.length || Date.now() >= details.until) {
          if (details.observer) {
            details.observer.disconnect();
            details.observer = void 0;
          }
          if (details.timer) {
            offIdleFn(details.timer);
            details.timer = void 0;
          }
          return details.resolve(elems);
        }
        if (details.observer === void 0) {
          details.observer = new MutationObserver(() => {
            lookupElementsFn.lookupAsync(details);
          });
          details.observer.observe(document, {
            attributes: true,
            childList: true,
            subtree: true
          });
        }
        if (details.timer === void 0) {
          details.timer = onIdleFn(() => {
            details.timer = void 0;
            lookupElementsFn.lookupAsync(details);
          }, { timeout: 151 });
        }
      };
    }
    if (until === 0) {
      return lookupElementsFn.lookup(directive);
    }
    return new Promise((resolve) => {
      lookupElementsFn.lookupAsync({ directive, until, resolve });
    });
  }
  registerScriptlet(lookupElementsFn, {
    name: "lookup-elements.fn",
    dependencies: [
      offIdleFn,
      onIdleFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/run-at.js
  function runAt(fn, when) {
    const intFromReadyState = (state) => {
      const targets = {
        "loading": 1,
        "asap": 1,
        "interactive": 2,
        "end": 2,
        "2": 2,
        "complete": 3,
        "idle": 3,
        "3": 3
      };
      const tokens = Array.isArray(state) ? state : [state];
      for (const token of tokens) {
        const prop = `${token}`;
        if (Object.hasOwn(targets, prop) === false) {
          continue;
        }
        return targets[prop];
      }
      return 0;
    };
    const runAt2 = intFromReadyState(when);
    if (intFromReadyState(document.readyState) >= runAt2) {
      fn();
      return;
    }
    const onStateChange = () => {
      if (intFromReadyState(document.readyState) < runAt2) {
        return;
      }
      fn();
      safe.removeEventListener.apply(document, args);
    };
    const safe = safeSelf();
    const args = ["readystatechange", onStateChange, { capture: true }];
    safe.addEventListener.apply(document, args);
  }
  registerScriptlet(runAt, {
    name: "run-at.fn",
    dependencies: [
      safeSelf
    ]
  });
  function runAtHtmlElementFn(fn) {
    if (document.documentElement) {
      fn();
      return;
    }
    const observer = new MutationObserver(() => {
      observer.disconnect();
      fn();
    });
    observer.observe(document, { childList: true });
  }
  registerScriptlet(runAtHtmlElementFn, {
    name: "run-at-html-element.fn"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/abort-current-script.js
  function abortCurrentScriptFn(target = "", needle = "", context = "") {
    if (typeof target !== "string") {
      return;
    }
    if (target === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("abort-current-script", target, needle, context);
    const reNeedle = safe.patternToRegex(needle);
    const reContext = safe.patternToRegex(context);
    const thisScript = document.currentScript;
    const exceptionToken = getExceptionTokenFn();
    const scriptTexts = /* @__PURE__ */ new WeakMap();
    const textContentGetter = Object.getOwnPropertyDescriptor(Node.prototype, "textContent").get;
    const getScriptText = (elem) => {
      let text = textContentGetter.call(elem);
      if (text.trim() !== "") {
        return text;
      }
      if (scriptTexts.has(elem)) {
        return scriptTexts.get(elem);
      }
      const [, mime, content] = /^data:([^,]*),(.+)$/.exec(elem.src.trim()) || ["", "", ""];
      try {
        switch (true) {
          case mime.endsWith(";base64"):
            text = self.atob(content);
            break;
          default:
            text = self.decodeURIComponent(content);
            break;
        }
      } catch {
      }
      scriptTexts.set(elem, text);
      return text;
    };
    const validate = () => {
      const e = document.currentScript;
      if (e instanceof HTMLScriptElement === false) {
        return;
      }
      if (e === thisScript) {
        return;
      }
      if (context !== "" && reContext.test(e.src) === false) {
        return;
      }
      if (safe.logLevel > 1 && context !== "") {
        safe.uboLog(logPrefix, `Matched src
${e.src}`);
      }
      const scriptText = getScriptText(e);
      if (reNeedle.test(scriptText) === false) {
        return;
      }
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `Matched text
${scriptText}`);
      }
      safe.uboLog(logPrefix, "Aborted");
      throw new ReferenceError(exceptionToken);
    };
    let currentValue = trapPropertyFn(target, {
      get: function() {
        validate();
        return currentValue;
      },
      set: function(a) {
        validate();
        currentValue = a;
      }
    }, { canThrow: true });
  }
  registerScriptlet(abortCurrentScriptFn, {
    name: "abort-current-script.fn",
    dependencies: [
      getExceptionTokenFn,
      safeSelf,
      trapPropertyFn
    ]
  });
  function abortCurrentScript(...args) {
    runAtHtmlElementFn(() => {
      abortCurrentScriptFn(...args);
    });
  }
  registerScriptlet(abortCurrentScript, {
    name: "abort-current-script.js",
    aliases: [
      "abort-current-inline-script.js",
      "acis.js",
      "acs.js"
    ],
    dependencies: [
      abortCurrentScriptFn,
      runAtHtmlElementFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/attribute.js
  function setAttrFn(trusted = false, logPrefix, selector = "", attr = "", value = "", options = {}) {
    if (selector === "") {
      return;
    }
    if (attr === "") {
      return;
    }
    const safe = safeSelf();
    const copyFrom = trusted === false && /^\[.+\]$/.test(value) ? value.slice(1, -1) : "";
    const extractValue = (elem) => copyFrom !== "" ? elem.getAttribute(copyFrom) || "" : value;
    const applySetAttr = () => {
      let elems;
      try {
        elems = document.querySelectorAll(selector);
      } catch {
        return false;
      }
      for (const elem of elems) {
        const before = elem.getAttribute(attr);
        const after = extractValue(elem);
        if (after === before) {
          continue;
        }
        if (after !== "" && /^on/i.test(attr)) {
          if (attr.toLowerCase() in elem) {
            continue;
          }
        }
        elem.setAttribute(attr, after);
        safe.uboLog(logPrefix, `${attr}="${after}"`);
      }
      return true;
    };
    let observer, timer;
    const onDomChanged = (mutations) => {
      if (timer !== void 0) {
        return;
      }
      let shouldWork = false;
      for (const mutation of mutations) {
        if (mutation.addedNodes.length === 0) {
          continue;
        }
        for (const node of mutation.addedNodes) {
          if (node.nodeType !== 1) {
            continue;
          }
          shouldWork = true;
          break;
        }
        if (shouldWork) {
          break;
        }
      }
      if (shouldWork === false) {
        return;
      }
      timer = self.requestAnimationFrame(() => {
        timer = void 0;
        applySetAttr();
      });
    };
    const start = () => {
      if (applySetAttr() === false) {
        return;
      }
      observer = new MutationObserver(onDomChanged);
      const root = document.documentElement;
      if (root instanceof self.Node === false) {
        return;
      }
      observer.observe(root, { subtree: true, childList: true });
    };
    runAt(() => {
      start();
    }, options.runAt || "idle");
  }
  registerScriptlet(setAttrFn, {
    name: "set-attr.fn",
    dependencies: [
      runAt,
      safeSelf
    ]
  });
  function setAttr(selector = "", attr = "", value = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("set-attr", selector, attr, value);
    const validValues = ["", "false", "true"];
    if (validValues.includes(value.toLowerCase()) === false) {
      if (/^\d+$/.test(value)) {
        const n = parseInt(value, 10);
        if (n >= 32768) {
          return;
        }
        value = `${n}`;
      } else if (/^\[.+\]$/.test(value) === false) {
        return;
      }
    }
    const options = safe.parseVarargs(varargs);
    setAttrFn(false, logPrefix, selector, attr, value, options);
  }
  registerScriptlet(setAttr, {
    name: "set-attr.js",
    dependencies: [
      safeSelf,
      setAttrFn
    ],
    world: "ISOLATED"
  });
  function trustedSetAttr(selector = "", attr = "", value = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-set-attr", selector, attr, value);
    const options = safe.parseVarargs(varargs);
    setAttrFn(true, logPrefix, selector, attr, value, options);
  }
  registerScriptlet(trustedSetAttr, {
    name: "trusted-set-attr.js",
    requiresTrust: true,
    dependencies: [
      safeSelf,
      setAttrFn
    ],
    world: "ISOLATED"
  });
  function removeAttr(rawToken = "", rawSelector = "", behavior = "", ...varargs) {
    if (typeof rawToken !== "string") {
      return;
    }
    if (rawToken === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      "remove-attr",
      rawToken,
      rawSelector,
      behavior,
      ...varargs
    );
    const tokens = safe.String_split.call(rawToken, /\s*\|\s*/);
    const selector = tokens.map((a) => {
      const b = CSS.escape(a);
      return rawSelector.includes(`[${b}]`) ? rawSelector : `${rawSelector}[${b}]`;
    }).join(",");
    const lazily = /\basap\b/.test(behavior) === false;
    const options = safe.parseVarargs(varargs);
    if (safe.logLevel > 1) {
      safe.uboLog(logPrefix, `Target selector:
	${selector}`);
    }
    const rmattrFromNode = (node) => {
      for (const attr of tokens) {
        if (node.hasAttribute(attr) === false) {
          continue;
        }
        node.removeAttribute(attr);
        safe.uboLog(logPrefix, `Removed attribute '${attr}'`);
      }
    };
    const rmattr = (nodes) => {
      for (const node of nodes != null ? nodes : document.querySelectorAll(selector)) {
        rmattrFromNode(node);
      }
    };
    const rmAttrLazily = () => {
      if (rmAttrLazily.timer !== void 0) {
        return;
      }
      rmAttrLazily.timer = onIdleFn(() => {
        rmAttrLazily.timer = void 0;
        rmattr();
      }, { timeout: 17 });
    };
    const mutationHandler = (mutations) => {
      for (const { addedNodes, removedNodes } of mutations) {
        for (const node of addedNodes) {
          if (node.nodeType !== 1) {
            continue;
          }
          if (lazily) {
            return rmAttrLazily();
          }
          if (node.matches(selector)) {
            rmattrFromNode(node);
          }
          if (node.childElementCount) {
            rmattr(node.querySelectorAll(selector));
          }
        }
        if (lazily) {
          return;
        }
        for (const node of removedNodes) {
          if (node.nodeType !== 1) {
            continue;
          }
          if (node.matches(selector)) {
            rmattrFromNode(node);
          }
        }
      }
    };
    const stop = () => {
      if (start.observer) {
        start.observer.disconnect();
        start.observer = void 0;
      }
      if (rmAttrLazily.timer) {
        offIdleFn(rmAttrLazily.timer);
        rmAttrLazily.timer = void 0;
      }
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, "Quitting");
      }
    };
    const start = () => {
      rmattr();
      if (/\bstay\b/.test(behavior) === false) {
        if (options.quitAfter === void 0) {
          return;
        }
      }
      start.observer = new MutationObserver(mutationHandler);
      start.observer.observe(document, {
        attributes: true,
        attributeFilter: tokens,
        childList: true,
        subtree: true
      });
      if (options.quitAfter) {
        runAt(() => {
          self.setTimeout(stop, options.quitAfter * 1e3);
        }, "load");
      }
    };
    runAt(() => {
      start();
    }, safe.String_split.call(behavior, /\s+/));
  }
  registerScriptlet(removeAttr, {
    name: "remove-attr.js",
    aliases: [
      "ra.js"
    ],
    dependencies: [
      offIdleFn,
      onIdleFn,
      runAt,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/create-html.js
  function trustedCreateHTML(parentSelector, htmlStr = "", durationStr = "", ...varargs) {
    if (parentSelector === "") {
      return;
    }
    if (htmlStr === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-create-html", parentSelector, htmlStr, durationStr);
    const extraArgs = safe.parseVarargs(varargs);
    self.trustedCreateHTML = true;
    let ancestor = self.frameElement;
    while (ancestor) {
      const doc = ancestor.ownerDocument;
      if (doc === null) {
        break;
      }
      const win = doc.defaultView;
      if (win === null) {
        break;
      }
      if (win.trustedCreateHTML) {
        return;
      }
      ancestor = ancestor.frameElement;
    }
    const duration = parseInt(durationStr, 10);
    const domParser = new DOMParser();
    const externalDoc = domParser.parseFromString(htmlStr, "text/html");
    const toAppend = [];
    while (externalDoc.body.firstChild !== null) {
      toAppend.push(document.adoptNode(externalDoc.body.firstChild));
    }
    if (toAppend.length === 0) {
      return;
    }
    const toRemove = [];
    const remove = () => {
      for (const node of toRemove) {
        if (node.parentNode === null) {
          continue;
        }
        node.parentNode.removeChild(node);
      }
      safe.uboLog(logPrefix, "Node(s) removed");
    };
    const appendOne = (target, nodes) => {
      for (const node of nodes) {
        target.append(node);
        if (isNaN(duration)) {
          continue;
        }
        toRemove.push(node);
      }
    };
    const append = () => {
      const targets = document.querySelectorAll(parentSelector);
      if (targets.length === 0) {
        return false;
      }
      const limit = Math.min(targets.length, extraArgs.limit || 1) - 1;
      for (let i = 0; i < limit; i++) {
        appendOne(targets[i], toAppend.map((a) => a.cloneNode(true)));
      }
      appendOne(targets[limit], toAppend);
      safe.uboLog(logPrefix, "Node(s) appended");
      if (toRemove.length === 0) {
        return true;
      }
      setTimeout(remove, duration);
      return true;
    };
    const start = () => {
      if (append()) {
        return;
      }
      const observer = new MutationObserver(() => {
        if (append() === false) {
          return;
        }
        observer.disconnect();
      });
      const observerOptions = {
        childList: true,
        subtree: true
      };
      if (/[#.[]/.test(parentSelector)) {
        observerOptions.attributes = true;
        if (parentSelector.includes("[") === false) {
          observerOptions.attributeFilter = [];
          if (parentSelector.includes("#")) {
            observerOptions.attributeFilter.push("id");
          }
          if (parentSelector.includes(".")) {
            observerOptions.attributeFilter.push("class");
          }
        }
      }
      observer.observe(document, observerOptions);
    };
    runAt(start, extraArgs.runAt || "loading");
  }
  registerScriptlet(trustedCreateHTML, {
    name: "trusted-create-html.js",
    requiresTrust: true,
    dependencies: [
      runAt,
      safeSelf
    ],
    world: "ISOLATED"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/urlskip.js
  function urlSkip(url, blocked, steps) {
    try {
      let redirectBlocked = false;
      let urlout = url;
      for (const step of steps) {
        const urlin = urlout;
        const c0 = step.charCodeAt(0);
        if (c0 === 35 && step === "#") {
          const pos = urlin.indexOf("#");
          urlout = pos !== -1 ? urlin.slice(pos + 1) : "";
          continue;
        }
        if (c0 === 38) {
          const i = (parseInt(step.slice(1)) || 0) - 1;
          if (i < 0) {
            return;
          }
          const url2 = new URL(urlin);
          if (i >= url2.searchParams.size) {
            return;
          }
          const params = Array.from(url2.searchParams.keys());
          urlout = decodeURIComponent(params[i]);
          continue;
        }
        if (c0 === 43 && step === "+https") {
          const s = urlin.replace(/^https?:\/\//, "");
          if (/^[\w-]:\/\//.test(s)) {
            return;
          }
          urlout = `https://${s}`;
          continue;
        }
        if (c0 === 45) {
          if (step === "-base64") {
            urlout = self.atob(urlin);
            continue;
          }
          if (step === "-safebase64") {
            if (urlSkip.safeBase64Replacer === void 0) {
              urlSkip.safeBase64Map = { "-": "+", "_": "/" };
              urlSkip.safeBase64Replacer = (s) => urlSkip.safeBase64Map[s];
            }
            urlout = urlin.replace(/[-_]/g, urlSkip.safeBase64Replacer);
            urlout = self.atob(urlout);
            continue;
          }
          if (step === "-uricomponent") {
            urlout = decodeURIComponent(urlin);
            continue;
          }
          if (step === "-blocked") {
            redirectBlocked = true;
            continue;
          }
        }
        if (c0 === 47) {
          const re = new RegExp(step.slice(1, -1));
          const match = re.exec(urlin);
          if (match === null) {
            return;
          }
          if (match.length <= 1) {
            return;
          }
          urlout = match[1];
          continue;
        }
        if (c0 === 63) {
          urlout = new URL(urlin).searchParams.get(step.slice(1));
          if (urlout === null) {
            return;
          }
          if (urlout.includes(" ")) {
            urlout = urlout.replace(/ /g, "%20");
          }
          continue;
        }
        return;
      }
      const urlfinal = new URL(urlout);
      if (urlfinal.protocol !== "https:") {
        if (urlfinal.protocol !== "http:") {
          return;
        }
      }
      if (blocked && redirectBlocked !== true) {
        return;
      }
      return urlout;
    } catch {
    }
  }

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/href-sanitizer.js
  registerScriptlet(urlSkip, {
    name: "urlskip.fn"
  });
  function hrefSanitizer(selector = "", source = "") {
    if (typeof selector !== "string") {
      return;
    }
    if (selector === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("href-sanitizer", selector, source);
    if (source === "") {
      source = "text";
    }
    const sanitizeCopycats = (href, text) => {
      let elems = [];
      try {
        elems = document.querySelectorAll(`a[href="${href}"`);
      } catch {
      }
      for (const elem of elems) {
        elem.setAttribute("href", text);
      }
      return elems.length;
    };
    const validateURL = (text) => {
      if (typeof text !== "string") {
        return "";
      }
      if (text === "") {
        return "";
      }
      if (/[\x00-\x20\x7f]/.test(text)) {
        return "";
      }
      try {
        const url = new URL(text, document.location);
        return url.href;
      } catch {
      }
      return "";
    };
    const extractURL = (elem, source2) => {
      if (/^\[.*\]$/.test(source2)) {
        return elem.getAttribute(source2.slice(1, -1).trim()) || "";
      }
      if (source2 === "text") {
        return elem.textContent.replace(/^[^\x21-\x7e]+/, "").replace(/[^\x21-\x7e]+$/, "");
      }
      const steps = source2.replace(/(\S)\?/g, "\\1 ?").split(/\s+/);
      const url = urlSkip(elem.href, false, steps);
      if (url === void 0) {
        return;
      }
      return url.replace(/ /g, "%20");
    };
    const sanitize = () => {
      let elems = [];
      try {
        elems = document.querySelectorAll(selector);
      } catch {
        return false;
      }
      for (const elem of elems) {
        if (elem.localName !== "a") {
          continue;
        }
        if (elem.hasAttribute("href") === false) {
          continue;
        }
        const href = elem.getAttribute("href");
        const text = extractURL(elem, source);
        const hrefAfter = validateURL(text);
        if (hrefAfter === "") {
          continue;
        }
        if (hrefAfter === href) {
          continue;
        }
        elem.setAttribute("href", hrefAfter);
        const count = sanitizeCopycats(href, hrefAfter);
        safe.uboLog(logPrefix, `Sanitized ${count + 1} links to
${hrefAfter}`);
      }
      return true;
    };
    let observer, timer;
    const onDomChanged = (mutations) => {
      if (timer !== void 0) {
        return;
      }
      let shouldSanitize = false;
      for (const mutation of mutations) {
        if (mutation.addedNodes.length === 0) {
          continue;
        }
        for (const node of mutation.addedNodes) {
          if (node.nodeType !== 1) {
            continue;
          }
          shouldSanitize = true;
          break;
        }
        if (shouldSanitize) {
          break;
        }
      }
      if (shouldSanitize === false) {
        return;
      }
      timer = onIdleFn(() => {
        timer = void 0;
        sanitize();
      });
    };
    const start = () => {
      if (sanitize() === false) {
        return;
      }
      observer = new MutationObserver(onDomChanged);
      observer.observe(document.body, {
        subtree: true,
        childList: true
      });
    };
    runAt(() => {
      start();
    }, "interactive");
  }
  registerScriptlet(hrefSanitizer, {
    name: "href-sanitizer.js",
    world: "ISOLATED",
    aliases: [
      "urlskip.js"
    ],
    dependencies: [
      onIdleFn,
      runAt,
      safeSelf,
      urlSkip
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/arglist-parser.js
  var ArglistParser = class {
    constructor(separatorChar = ",", mustQuote = false) {
      this.separatorChar = this.actualSeparatorChar = separatorChar;
      this.separatorCode = this.actualSeparatorCode = separatorChar.charCodeAt(0);
      this.mustQuote = mustQuote;
      this.quoteBeg = 0;
      this.quoteEnd = 0;
      this.argBeg = 0;
      this.argEnd = 0;
      this.separatorBeg = 0;
      this.separatorEnd = 0;
      this.transform = false;
      this.failed = false;
      this.reWhitespaceStart = /^\s+/;
      this.reWhitespaceEnd = /(?:^|\S)(\s+)$/;
      this.reOddTrailingEscape = /(?:^|[^\\])(?:\\\\)*\\$/;
      this.reTrailingEscapeChars = /\\+$/;
    }
    nextArg(pattern, beg = 0) {
      const len = pattern.length;
      this.quoteBeg = beg + this.leftWhitespaceCount(pattern.slice(beg));
      this.failed = false;
      const qc = pattern.charCodeAt(this.quoteBeg);
      if (qc === 34 || qc === 39 || qc === 96) {
        this.indexOfNextArgSeparator(pattern, qc);
        if (this.argEnd !== len) {
          this.quoteEnd = this.argEnd + 1;
          this.separatorBeg = this.separatorEnd = this.quoteEnd;
          this.separatorEnd += this.leftWhitespaceCount(pattern.slice(this.quoteEnd));
          if (this.separatorEnd === len) {
            return this;
          }
          if (pattern.charCodeAt(this.separatorEnd) === this.separatorCode) {
            this.separatorEnd += 1;
            return this;
          }
        }
      }
      this.indexOfNextArgSeparator(pattern, this.separatorCode);
      this.separatorBeg = this.separatorEnd = this.argEnd;
      if (this.separatorBeg < len) {
        this.separatorEnd += 1;
      }
      this.argEnd -= this.rightWhitespaceCount(pattern.slice(0, this.separatorBeg));
      this.quoteEnd = this.argEnd;
      if (this.mustQuote) {
        this.failed = true;
      }
      return this;
    }
    normalizeArg(s, char = "") {
      if (char === "") {
        char = this.actualSeparatorChar;
      }
      let out = "";
      let pos = 0;
      while ((pos = s.lastIndexOf(char)) !== -1) {
        out = s.slice(pos) + out;
        s = s.slice(0, pos);
        const match = this.reTrailingEscapeChars.exec(s);
        if (match === null) {
          continue;
        }
        const tail = (match[0].length & 1) !== 0 ? match[0].slice(0, -1) : match[0];
        out = tail + out;
        s = s.slice(0, -match[0].length);
      }
      if (out === "") {
        return s;
      }
      return s + out;
    }
    leftWhitespaceCount(s) {
      const match = this.reWhitespaceStart.exec(s);
      return match === null ? 0 : match[0].length;
    }
    rightWhitespaceCount(s) {
      const match = this.reWhitespaceEnd.exec(s);
      return match === null ? 0 : match[1].length;
    }
    indexOfNextArgSeparator(pattern, separatorCode) {
      this.argBeg = this.argEnd = separatorCode !== this.separatorCode ? this.quoteBeg + 1 : this.quoteBeg;
      this.transform = false;
      if (separatorCode !== this.actualSeparatorCode) {
        this.actualSeparatorCode = separatorCode;
        this.actualSeparatorChar = String.fromCharCode(separatorCode);
      }
      while (this.argEnd < pattern.length) {
        const pos = pattern.indexOf(this.actualSeparatorChar, this.argEnd);
        if (pos === -1) {
          return this.argEnd = pattern.length;
        }
        if (this.reOddTrailingEscape.test(pattern.slice(0, pos)) === false) {
          return this.argEnd = pos;
        }
        this.transform = true;
        this.argEnd = pos + 1;
      }
    }
  };

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/jsonpath.js
  var _UNDEFINED, _ROOT, _CURRENT, _CHILDREN, _DESCENDANTS, _QUANTIFIER, _reUnquotedIdentifier, _reExpr, _reIndice, _reRval, _reQuantifier, _root, _compiled, _JSONPath_instances, compile_fn, evaluate_fn, getMatches_fn, expandKey_fn, getMatchesFromExpr_fn, getDescendants_fn, consumeIdentifier_fn, consumeUnquotedIdentifier_fn, untilChar_fn, compileExpr_fn, resolvePath_fn, evaluateExpr_fn, modifyVal_fn;
  var _JSONPath = class _JSONPath {
    constructor() {
      __privateAdd(this, _JSONPath_instances);
      __privateAdd(this, _UNDEFINED, 0);
      __privateAdd(this, _ROOT, 1);
      __privateAdd(this, _CURRENT, 2);
      __privateAdd(this, _CHILDREN, 3);
      __privateAdd(this, _DESCENDANTS, 4);
      __privateAdd(this, _QUANTIFIER, 5);
      __privateAdd(this, _reUnquotedIdentifier, /^[A-Za-z_][\w]*|^\*/);
      __privateAdd(this, _reExpr, /^\s*([!=^$*]=|[<>]=?)\s*(.+?)\]/);
      __privateAdd(this, _reIndice, /^-?\d+/);
      __privateAdd(this, _reRval, /^=([a-z]+)\((.+)\)$/);
      __privateAdd(this, _reQuantifier, /^\{(\d+|\d+,\d+|\d+,|,\d+)\};\$/);
      __privateAdd(this, _root);
      __privateAdd(this, _compiled);
    }
    static create(query) {
      const jsonp = new _JSONPath();
      jsonp.compile(query);
      return jsonp;
    }
    static toJSON(obj, stringifier, ...args) {
      return (stringifier || JSON.stringify)(obj, ...args).replace(/\//g, "\\/");
    }
    get value() {
      return __privateGet(this, _compiled) && __privateGet(this, _compiled).rval;
    }
    set value(v) {
      if (__privateGet(this, _compiled) === void 0) {
        return;
      }
      __privateGet(this, _compiled).rval = v;
    }
    get valid() {
      return __privateGet(this, _compiled) !== void 0;
    }
    compile(query) {
      __privateSet(this, _compiled, void 0);
      this.v2 = query.startsWith("v2:");
      if (this.v2) {
        query = query.slice(3);
      }
      const r = __privateMethod(this, _JSONPath_instances, compile_fn).call(this, query, 0);
      if (r === void 0) {
        return;
      }
      if (r.i !== query.length) {
        let val;
        if (query.startsWith("=", r.i)) {
          const match = __privateGet(this, _reRval).exec(query.slice(r.i));
          if (match) {
            r.modify = match[1];
            val = match[2];
          } else {
            val = query.slice(r.i + 1);
          }
        } else if (query.startsWith("+=", r.i)) {
          r.modify = "+";
          val = query.slice(r.i + 2);
        }
        try {
          r.rval = JSON.parse(val);
        } catch {
          return;
        }
      }
      r.v2 = this.v2;
      __privateSet(this, _compiled, r);
    }
    evaluate(root) {
      if (this.valid === false) {
        return [];
      }
      __privateSet(this, _root, { "$": root });
      const paths = __privateMethod(this, _JSONPath_instances, evaluate_fn).call(this, __privateGet(this, _compiled).steps, []);
      __privateSet(this, _root, null);
      return paths;
    }
    apply(root) {
      var _a;
      if (this.valid === false) {
        return;
      }
      const { rval } = __privateGet(this, _compiled);
      __privateSet(this, _root, { "$": root });
      const paths = __privateMethod(this, _JSONPath_instances, evaluate_fn).call(this, __privateGet(this, _compiled).steps, []);
      let i = paths.length;
      if (i === 0) {
        __privateSet(this, _root, null);
        return;
      }
      while (i--) {
        const { obj, key } = __privateMethod(this, _JSONPath_instances, resolvePath_fn).call(this, paths[i]);
        if (obj === void 0) {
          continue;
        }
        if (rval !== void 0) {
          __privateMethod(this, _JSONPath_instances, modifyVal_fn).call(this, obj, key);
        } else if (Array.isArray(obj) && typeof key === "number") {
          obj.splice(key, 1);
        } else {
          delete obj[key];
        }
      }
      const result = (_a = __privateGet(this, _root)["$"]) != null ? _a : null;
      __privateSet(this, _root, null);
      return result;
    }
    dump() {
      return JSON.stringify(__privateGet(this, _compiled));
    }
    toJSON(obj, ...args) {
      return _JSONPath.toJSON(obj, null, ...args);
    }
    get [Symbol.toStringTag]() {
      return "JSONPath";
    }
  };
  _UNDEFINED = new WeakMap();
  _ROOT = new WeakMap();
  _CURRENT = new WeakMap();
  _CHILDREN = new WeakMap();
  _DESCENDANTS = new WeakMap();
  _QUANTIFIER = new WeakMap();
  _reUnquotedIdentifier = new WeakMap();
  _reExpr = new WeakMap();
  _reIndice = new WeakMap();
  _reRval = new WeakMap();
  _reQuantifier = new WeakMap();
  _root = new WeakMap();
  _compiled = new WeakMap();
  _JSONPath_instances = new WeakSet();
  compile_fn = function(query, i) {
    if (query.length === 0) {
      return;
    }
    const steps = [];
    let c = query.charCodeAt(i);
    if (c === 36) {
      steps.push({ mv: __privateGet(this, _ROOT) });
      i += 1;
    } else if (c === 64) {
      steps.push({ mv: __privateGet(this, _CURRENT) });
      i += 1;
    } else {
      steps.push({ mv: i === 0 ? __privateGet(this, _ROOT) : __privateGet(this, _CURRENT) });
    }
    let mv = __privateGet(this, _UNDEFINED);
    for (; ; ) {
      if (i === query.length) {
        break;
      }
      c = query.charCodeAt(i);
      if (c === 32) {
        i += 1;
        continue;
      }
      if (c === 46) {
        if (mv !== __privateGet(this, _UNDEFINED)) {
          return;
        }
        if (query.startsWith("..", i)) {
          mv = __privateGet(this, _DESCENDANTS);
          i += 2;
        } else {
          mv = __privateGet(this, _CHILDREN);
          i += 1;
        }
        continue;
      }
      if (c === 59) {
        if (query.startsWith(";$", i) === false) {
          return;
        }
        steps.push(
          { mv: __privateGet(this, _QUANTIFIER), min: 1, max: 1e6 },
          { mv: __privateGet(this, _ROOT) }
        );
        i += 2;
        mv = __privateGet(this, _UNDEFINED);
        continue;
      }
      if (c === 123) {
        const match = __privateGet(this, _reQuantifier).exec(query.slice(i));
        if (match === null) {
          return;
        }
        const comma = match[1].indexOf(",");
        let min, max;
        if (comma === -1) {
          min = max = parseInt(match[1]);
        } else {
          min = parseInt(match[1].slice(0, comma)) || 0;
          max = parseInt(match[1].slice(comma + 1)) || 1e6;
        }
        steps.push(
          { mv: __privateGet(this, _QUANTIFIER), min, max },
          { mv: __privateGet(this, _ROOT) }
        );
        i += match[0].length;
        mv = __privateGet(this, _UNDEFINED);
        continue;
      }
      if (c !== 91) {
        if (mv === __privateGet(this, _UNDEFINED)) {
          const step = steps.at(-1);
          if (step === void 0) {
            return;
          }
          const j = __privateMethod(this, _JSONPath_instances, compileExpr_fn).call(this, query, step, i);
          if (j) {
            i = j;
          }
          break;
        }
        const r2 = __privateMethod(this, _JSONPath_instances, consumeUnquotedIdentifier_fn).call(this, query, i);
        if (r2 === void 0) {
          return;
        }
        steps.push({ mv, k: r2.s });
        i = r2.i;
        mv = __privateGet(this, _UNDEFINED);
        continue;
      }
      if (mv === __privateGet(this, _CHILDREN)) {
        return;
      }
      if (query.startsWith("[?", i)) {
        const not = query.charCodeAt(i + 2) === 33 ? 1 : 0;
        const j = i + 2 + not;
        const r2 = __privateMethod(this, _JSONPath_instances, compile_fn).call(this, query, j);
        if (r2 === void 0) {
          return;
        }
        if (query.startsWith("]", r2.i) === false) {
          return;
        }
        if (not) {
          r2.steps.at(-1).not = true;
        }
        steps.push({ mv: mv || __privateGet(this, _CHILDREN), steps: r2.steps });
        i = r2.i + 1;
        mv = __privateGet(this, _UNDEFINED);
        continue;
      }
      if (query.startsWith("[*]", i)) {
        mv || (mv = __privateGet(this, _CHILDREN));
        steps.push({ mv, k: "*" });
        i += 3;
        mv = __privateGet(this, _UNDEFINED);
        continue;
      }
      const r = __privateMethod(this, _JSONPath_instances, consumeIdentifier_fn).call(this, query, i + 1);
      if (r === void 0) {
        return;
      }
      mv || (mv = __privateGet(this, _CHILDREN));
      steps.push({ mv, k: r.s });
      i = r.i + 1;
      mv = __privateGet(this, _UNDEFINED);
    }
    if (steps.length === 0) {
      return;
    }
    if (mv !== __privateGet(this, _UNDEFINED)) {
      return;
    }
    return { steps, i };
  };
  evaluate_fn = function(steps, pathin) {
    let resultset = [];
    if (Array.isArray(steps) === false) {
      return resultset;
    }
    for (const step of steps) {
      switch (step.mv) {
        case __privateGet(this, _ROOT):
          resultset = [["$"]];
          break;
        case __privateGet(this, _CURRENT):
          if (step.op) {
            const { obj, key } = __privateMethod(this, _JSONPath_instances, resolvePath_fn).call(this, pathin);
            if (obj === void 0) {
              return [];
            }
            const outcome = __privateMethod(this, _JSONPath_instances, evaluateExpr_fn).call(this, step, obj, key);
            if (outcome !== true) {
              break;
            }
          }
          resultset = [pathin];
          break;
        case __privateGet(this, _CHILDREN):
        case __privateGet(this, _DESCENDANTS): {
          if (resultset.length === 0) {
            break;
          }
          resultset = __privateMethod(this, _JSONPath_instances, getMatches_fn).call(this, resultset, step);
          break;
        }
        case __privateGet(this, _QUANTIFIER): {
          const { length } = resultset;
          if (length < step.min || length > step.max) {
            return [];
          }
          resultset = [];
          break;
        }
        default:
          break;
      }
    }
    return resultset;
  };
  getMatches_fn = function(listin, step) {
    const listout = [];
    for (const pathin of listin) {
      const { value: owner } = __privateMethod(this, _JSONPath_instances, resolvePath_fn).call(this, pathin);
      if (owner === void 0) {
        continue;
      }
      if (step.steps) {
        __privateMethod(this, _JSONPath_instances, getMatchesFromExpr_fn).call(this, pathin, step, owner, listout);
        continue;
      }
      const iter = __privateMethod(this, _JSONPath_instances, expandKey_fn).call(this, owner, step.k);
      if (iter) {
        for (const k of iter) {
          const outcome = __privateMethod(this, _JSONPath_instances, evaluateExpr_fn).call(this, step, owner, k);
          if (outcome !== true) {
            continue;
          }
          listout.push([...pathin, k]);
        }
      }
      if (step.mv !== __privateGet(this, _DESCENDANTS)) {
        continue;
      }
      for (const { obj, key, path } of __privateMethod(this, _JSONPath_instances, getDescendants_fn).call(this, owner, true)) {
        const iter2 = __privateMethod(this, _JSONPath_instances, expandKey_fn).call(this, obj[key], step.k);
        if (iter2 === void 0) {
          continue;
        }
        for (const k of iter2) {
          const outcome = __privateMethod(this, _JSONPath_instances, evaluateExpr_fn).call(this, step, obj[key], k);
          if (outcome !== true) {
            continue;
          }
          listout.push([...pathin, ...path, k]);
        }
      }
    }
    return listout;
  };
  expandKey_fn = function(owner, k) {
    if (typeof owner !== "object" || owner === null) {
      return;
    }
    if (Array.isArray(k)) {
      const out = [];
      for (const a of k) {
        const iter = __privateMethod(this, _JSONPath_instances, expandKey_fn).call(this, owner, a);
        if (iter === void 0) {
          continue;
        }
        out.push(...iter);
      }
      return out;
    }
    if (typeof k === "number") {
      if (Array.isArray(owner) === false) {
        return;
      }
      return [k >= 0 ? k : owner.length + k];
    }
    if (k === "*") {
      if (Array.isArray(owner)) {
        return owner.keys();
      }
      return _JSONPath.keys(owner);
    }
    if (k instanceof _JSONPath.Regex) {
      const out = [];
      for (const key of _JSONPath.keys(owner)) {
        if (k.test(key) === false) {
          continue;
        }
        out.push(key);
      }
      return out;
    }
    return [k];
  };
  getMatchesFromExpr_fn = function(pathin, step, owner, out) {
    const recursive = step.mv === __privateGet(this, _DESCENDANTS);
    const v2 = __privateGet(this, _compiled).v2 || recursive || Array.isArray(owner);
    for (const { path } of __privateMethod(this, _JSONPath_instances, getDescendants_fn).call(this, owner, recursive)) {
      const q = v2 ? [...pathin, ...path] : pathin;
      const r = __privateMethod(this, _JSONPath_instances, evaluate_fn).call(this, step.steps, q);
      if (Boolean(r == null ? void 0 : r.length) === false) {
        continue;
      }
      out.push(q);
      if (v2 === false) {
        break;
      }
    }
  };
  getDescendants_fn = function(v, recursive) {
    const iterator = {
      next() {
        const n = this.stack.length;
        if (n === 0) {
          this.value = void 0;
          this.done = true;
          return this;
        }
        const details = this.stack[n - 1];
        const entry = details.keys.next();
        if (entry.done) {
          this.stack.pop();
          this.path.pop();
          return this.next();
        }
        this.path[n - 1] = entry.value;
        this.value = {
          obj: details.obj,
          key: entry.value,
          path: this.path.slice()
        };
        const v2 = this.value.obj[this.value.key];
        if (recursive && typeof v2 === "object" && v2 !== null && this.seen.has(v2) === false) {
          if (Array.isArray(v2)) {
            this.stack.push({ obj: v2, keys: v2.keys() });
          } else {
            this.stack.push({ obj: v2, keys: _JSONPath.keys(v2).values() });
          }
          this.seen.add(v2);
        }
        return this;
      },
      path: [],
      value: void 0,
      done: false,
      stack: [],
      seen: /* @__PURE__ */ new WeakSet(),
      [Symbol.iterator]() {
        return this;
      }
    };
    if (Array.isArray(v)) {
      iterator.stack.push({ obj: v, keys: v.keys() });
    } else if (typeof v === "object" && v !== null) {
      iterator.stack.push({ obj: v, keys: _JSONPath.keys(v).values() });
    }
    return iterator;
  };
  consumeIdentifier_fn = function(query, i) {
    const keys = [];
    let needIdentifier = true;
    while (i < query.length) {
      const c0 = query.charCodeAt(i);
      if (c0 === 93) {
        break;
      }
      if (c0 === 32) {
        i += 1;
        continue;
      }
      if (c0 === 44) {
        if (needIdentifier) {
          return;
        }
        i += 1;
        needIdentifier = true;
        continue;
      }
      if (c0 === 34 || c0 === 39) {
        const r2 = __privateMethod(this, _JSONPath_instances, untilChar_fn).call(this, query, c0, i + 1);
        if (r2 === void 0) {
          return;
        }
        keys.push(r2.s);
        i = r2.i;
        needIdentifier = false;
        continue;
      }
      if (c0 === 45 || c0 >= 48 && c0 <= 57) {
        const match = __privateGet(this, _reIndice).exec(query.slice(i));
        if (match === null) {
          return;
        }
        const indice = parseInt(query.slice(i), 10);
        keys.push(indice);
        i += match[0].length;
        needIdentifier = false;
        continue;
      }
      if (this.v2) {
        return;
      }
      const r = __privateMethod(this, _JSONPath_instances, consumeUnquotedIdentifier_fn).call(this, query, i);
      if (r === void 0) {
        return;
      }
      keys.push(r.s);
      i = r.i;
    }
    if (needIdentifier) {
      return;
    }
    return { s: keys.length === 1 ? keys[0] : keys, i };
  };
  consumeUnquotedIdentifier_fn = function(query, i) {
    if (query.charCodeAt(i) === 47) {
      const r = __privateMethod(this, _JSONPath_instances, untilChar_fn).call(this, query, 47, i + 1);
      if (r === void 0) {
        return;
      }
      let re;
      try {
        re = new _JSONPath.Regex(r.s);
      } catch {
        return;
      }
      return { s: re, i: r.i };
    }
    const match = __privateGet(this, _reUnquotedIdentifier).exec(query.slice(i));
    if (match === null) {
      return;
    }
    return { s: match[0], i: i + match[0].length };
  };
  untilChar_fn = function(query, targetCharCode, i) {
    const len = query.length;
    const parts = [];
    let beg = i, end = i;
    for (; ; ) {
      if (end === len) {
        return;
      }
      const c = query.charCodeAt(end);
      if (c === targetCharCode) {
        parts.push(query.slice(beg, end));
        end += 1;
        break;
      }
      if (c === 92 && end + 1 < len) {
        const d = query.charCodeAt(end + 1);
        if (d === targetCharCode) {
          parts.push(query.slice(beg, end));
          end += 1;
          beg = end;
        }
      }
      end += 1;
    }
    return { s: parts.join(""), i: end };
  };
  compileExpr_fn = function(query, step, i) {
    if (query.startsWith("=/", i)) {
      const r = __privateMethod(this, _JSONPath_instances, untilChar_fn).call(this, query, 47, i + 2);
      if (r === void 0) {
        return i;
      }
      const match2 = /^[i]/.exec(query.slice(r.i));
      try {
        step.rval = new _JSONPath.Regex(r.s, match2 && match2[0] || void 0);
      } catch {
        return;
      }
      step.op = "re";
      if (match2) {
        r.i += match2[0].length;
      }
      return r.i;
    }
    const match = __privateGet(this, _reExpr).exec(query.slice(i));
    if (match === null) {
      return;
    }
    const op = match[1], rval = match[2];
    if (rval.charCodeAt(0) === 39) {
      const r = __privateMethod(this, _JSONPath_instances, untilChar_fn).call(this, rval, 39, 1);
      if (r === void 0) {
        return;
      }
      step.rval = r.s;
      step.op = op;
    } else {
      try {
        step.rval = JSON.parse(rval);
        step.op = op;
      } catch {
        return;
      }
    }
    return i + match[0].length - 1;
  };
  resolvePath_fn = function(path) {
    if (path.length === 0) {
      return { value: __privateGet(this, _root) };
    }
    const key = path.at(-1);
    let obj = __privateGet(this, _root);
    for (let i = 0, n = path.length - 1; i < n; i++) {
      obj = obj[path[i]];
      if (obj instanceof Object === false) {
        return {};
      }
    }
    return { obj, key, value: obj[key] };
  };
  evaluateExpr_fn = function(step, owner, k) {
    if (owner === void 0 || owner === null) {
      return;
    }
    const hasOwn = owner[k] !== void 0 || _JSONPath.hasOwn(owner, k);
    if (step.op !== void 0 && hasOwn === false) {
      return;
    }
    const target = step.not !== true;
    const v = owner[k];
    switch (step.op) {
      case "==":
        return v === step.rval === target;
      case "!=":
        return v !== step.rval === target;
      case "<":
        return v < step.rval === target;
      case "<=":
        return v <= step.rval === target;
      case ">":
        return v > step.rval === target;
      case ">=":
        return v >= step.rval === target;
      case "^=":
        return `${v}`.startsWith(step.rval) === target;
      case "$=":
        return `${v}`.endsWith(step.rval) === target;
      case "*=":
        return `${v}`.includes(step.rval) === target;
      case "re":
        return step.rval.test(`${v}`);
      default:
        break;
    }
    return hasOwn === target;
  };
  modifyVal_fn = function(obj, key) {
    var _a;
    let { modify, rval } = __privateGet(this, _compiled);
    if (typeof rval === "string") {
      rval = rval.replace("${now}", `${Date.now()}`);
    }
    switch (modify) {
      case void 0:
        obj[key] = rval;
        break;
      case "+": {
        if (rval instanceof Object === false) {
          return;
        }
        const lval = obj[key];
        if (lval instanceof Object === false) {
          return;
        }
        if (Array.isArray(lval)) {
          if (Array.isArray(rval)) {
            lval.push(...rval);
            break;
          }
          lval.push(rval);
          break;
        }
        for (const [k, v] of _JSONPath.entries(rval)) {
          lval[k] = v;
        }
        break;
      }
      case "call": {
        const entries = rval.slice();
        if (entries.length < 2) {
          break;
        }
        entries.forEach((a, i, aa) => {
          if (a === "${obj}") {
            aa[i] = obj;
          } else if (a === "${key}") {
            aa[i] = key;
          } else if (a === "${val}") {
            aa[i] = obj[key];
          }
        });
        const instance = (_a = entries[0]) != null ? _a : self;
        instance[entries[1]](...entries.slice(2));
        break;
      }
      case "repl": {
        const lval = obj[key];
        if (typeof lval !== "string") {
          return;
        }
        if (__privateGet(this, _compiled).re === void 0) {
          __privateGet(this, _compiled).re = null;
          try {
            __privateGet(this, _compiled).re = rval.regex !== void 0 ? new _JSONPath.Regex(rval.regex, rval.flags) : new _JSONPath.Regex(rval.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
          } catch {
          }
        }
        if (__privateGet(this, _compiled).re === null) {
          return;
        }
        obj[key] = lval.replace(__privateGet(this, _compiled).re, rval.replacement);
        break;
      }
      default:
        break;
    }
  };
  __publicField(_JSONPath, "keys", Object.keys);
  __publicField(_JSONPath, "entries", Object.entries);
  __publicField(_JSONPath, "hasOwn", Object.hasOwn);
  __publicField(_JSONPath, "Regex", RegExp);
  var JSONPath = _JSONPath;

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/shared.js
  var ArglistParser2 = ArglistParser;
  registerScriptlet(ArglistParser2, {
    name: "arglist-parser.fn"
  });
  var JSONPath2 = JSONPath;
  registerScriptlet(JSONPath2, {
    name: "jsonpath.fn"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/proxy-apply.js
  function proxyToStringFn(proxiedFn, nativeFn) {
    if (proxyToStringFn.proxies === void 0) {
      proxyToStringFn.proxies = /* @__PURE__ */ new WeakMap();
      proxyToStringFn.nativeToString = Function.prototype.toString;
      const proxiedToString = new Proxy(Function.prototype.toString, {
        apply(target, thisArg) {
          let proxied = thisArg;
          for (; ; ) {
            const fn = proxyToStringFn.proxies.get(proxied);
            if (fn === void 0) {
              break;
            }
            proxied = fn;
          }
          return proxyToStringFn.nativeToString.call(proxied);
        }
      });
      proxyToStringFn.proxies.set(proxiedToString, proxyToStringFn.nativeToString);
      Function.prototype.toString = proxiedToString;
    }
    proxyToStringFn.proxies.set(proxiedFn, nativeFn);
  }
  registerScriptlet(proxyToStringFn, {
    name: "proxy-tostring.fn"
  });
  function proxyApplyFn(target = "", handler = "", options = {}) {
    var _a;
    let context = globalThis;
    let prop = target;
    for (; ; ) {
      const pos = prop.indexOf(".");
      if (pos === -1) {
        break;
      }
      context = context[prop.slice(0, pos)];
      if (context instanceof Object === false) {
        return;
      }
      prop = prop.slice(pos + 1);
    }
    const fn = context[prop];
    if (typeof fn !== "function") {
      return;
    }
    if (proxyApplyFn.CtorContext === void 0) {
      proxyApplyFn.ctorContexts = [];
      proxyApplyFn.CtorContext = class {
        constructor(...args) {
          this.init(...args);
        }
        init(callFn, callArgs) {
          this.callFn = callFn;
          this.callArgs = callArgs;
          return this;
        }
        reflect() {
          const r = Reflect.construct(this.callFn, this.callArgs);
          this.callFn = this.callArgs = this.private = void 0;
          proxyApplyFn.ctorContexts.push(this);
          return r;
        }
        static factory(...args) {
          return proxyApplyFn.ctorContexts.length !== 0 ? proxyApplyFn.ctorContexts.pop().init(...args) : new proxyApplyFn.CtorContext(...args);
        }
      };
      proxyApplyFn.applyContexts = [];
      proxyApplyFn.ApplyContext = class {
        constructor(...args) {
          this.init(...args);
        }
        init(callFn, thisArg, callArgs) {
          this.callFn = callFn;
          this.thisArg = thisArg;
          this.callArgs = callArgs;
          return this;
        }
        reflect() {
          const r = Reflect.apply(this.callFn, this.thisArg, this.callArgs);
          this.callFn = this.thisArg = this.callArgs = this.private = void 0;
          proxyApplyFn.applyContexts.push(this);
          return r;
        }
        static factory(...args) {
          return proxyApplyFn.applyContexts.length !== 0 ? proxyApplyFn.applyContexts.pop().init(...args) : new proxyApplyFn.ApplyContext(...args);
        }
      };
      proxyApplyFn.isCtor = /* @__PURE__ */ new Map();
      proxyApplyFn.proxies = /* @__PURE__ */ new WeakMap();
      if ((options.skipToString || proxyApplyFn.skipToString) !== true) {
        proxyApplyFn.nativeToString = Function.prototype.toString;
        const proxiedToString = new Proxy(Function.prototype.toString, {
          apply(target2, thisArg) {
            let proxied = thisArg;
            for (; ; ) {
              const fn2 = proxyApplyFn.proxies.get(proxied);
              if (fn2 === void 0) {
                break;
              }
              proxied = fn2;
            }
            return proxyApplyFn.nativeToString.call(proxied);
          }
        });
        proxyApplyFn.proxies.set(proxiedToString, proxyApplyFn.nativeToString);
        Function.prototype.toString = proxiedToString;
      }
    }
    if (proxyApplyFn.isCtor.has(target) === false) {
      proxyApplyFn.isCtor.set(target, ((_a = fn.prototype) == null ? void 0 : _a.constructor) === fn);
    }
    const proxyDetails = {
      apply(target2, thisArg, args) {
        return handler(proxyApplyFn.ApplyContext.factory(target2, thisArg, args));
      }
    };
    if (proxyApplyFn.isCtor.get(target)) {
      proxyDetails.construct = function(target2, args) {
        return handler(proxyApplyFn.CtorContext.factory(target2, args));
      };
    }
    const proxiedTarget = new Proxy(fn, proxyDetails);
    proxyApplyFn.proxies.set(proxiedTarget, fn);
    context[prop] = proxiedTarget;
  }
  registerScriptlet(proxyApplyFn, {
    name: "proxy-apply.fn"
  });
  function proxyApplyConfig(config = "") {
    try {
      if (typeof proxyApplyFn !== "function") {
        return;
      }
      config = JSON.parse(config);
      if (typeof config !== "object") {
        return;
      }
      Object.assign(proxyApplyFn, config);
    } catch {
    }
  }
  registerScriptlet(proxyApplyConfig, {
    name: "proxy-apply-config.js",
    priority: 100
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/json-edit.js
  function editOutboundObjectFn(trusted = false, propChain = "", jsonq = "") {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-outbound-object`,
      propChain,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    proxyApplyFn(propChain, function(context) {
      const obj = context.reflect();
      const objAfter = jsonp.apply(obj);
      if (objAfter === void 0) {
        return obj;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
      }
      return objAfter;
    });
  }
  registerScriptlet(editOutboundObjectFn, {
    name: "edit-outbound-object.fn",
    dependencies: [
      JSONPath2,
      proxyApplyFn,
      safeSelf
    ]
  });
  function editOutboundObject(propChain = "", jsonq = "") {
    editOutboundObjectFn(false, propChain, jsonq);
  }
  registerScriptlet(editOutboundObject, {
    name: "edit-outbound-object.js",
    dependencies: [
      editOutboundObjectFn
    ]
  });
  function trustedEditOutboundObject(propChain = "", jsonq = "") {
    editOutboundObjectFn(true, propChain, jsonq);
  }
  registerScriptlet(trustedEditOutboundObject, {
    name: "trusted-edit-outbound-object.js",
    requiresTrust: true,
    dependencies: [
      editOutboundObjectFn
    ]
  });
  function jsonEditFn(trusted = false, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}json-edit`,
      jsonq,
      ...varargs
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const pattern = extraArgs.matches && safe.initPattern(extraArgs.matches);
    proxyApplyFn("JSON.parse", function(context) {
      const json = context.callArgs[0];
      const obj = context.reflect();
      if (pattern && typeof json === "string") {
        if (safe.testPattern(pattern, json) === false) {
          return obj;
        }
      }
      const objAfter = jsonp.apply(obj);
      if (objAfter === void 0) {
        return obj;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
      }
      return objAfter;
    });
  }
  registerScriptlet(jsonEditFn, {
    name: "json-edit.fn",
    dependencies: [
      JSONPath2,
      proxyApplyFn,
      safeSelf
    ]
  });
  function jsonEdit(jsonq = "", ...varargs) {
    jsonEditFn(false, jsonq, ...varargs);
  }
  registerScriptlet(jsonEdit, {
    name: "json-edit.js",
    dependencies: [
      jsonEditFn
    ]
  });
  function trustedJsonEdit(jsonq = "", ...varargs) {
    jsonEditFn(true, jsonq, ...varargs);
  }
  registerScriptlet(trustedJsonEdit, {
    name: "trusted-json-edit.js",
    requiresTrust: true,
    dependencies: [
      jsonEditFn
    ]
  });
  function editInboundObjectFn(trusted = false, propChain = "", argPosRaw = "", jsonq = "") {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-inbound-object`,
      propChain,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const argPos = parseInt(argPosRaw, 10);
    if (isNaN(argPos)) {
      return;
    }
    const getArgPos = (args) => {
      if (Array.isArray(args) === false) {
        return;
      }
      if (argPos >= 0) {
        if (args.length <= argPos) {
          return;
        }
        return argPos;
      }
      if (args.length < -argPos) {
        return;
      }
      return args.length + argPos;
    };
    const editObj = (obj) => {
      let clone;
      try {
        clone = safe.structuredClone(obj);
      } catch {
      }
      if (typeof clone !== "object" || clone === null) {
        return;
      }
      const objAfter = jsonp.apply(clone);
      if (objAfter === void 0) {
        return;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
      }
      return objAfter;
    };
    proxyApplyFn(propChain, function(context) {
      const i = getArgPos(context.callArgs);
      if (i !== void 0) {
        const objBefore = context.callArgs[i];
        if (typeof objBefore === "object") {
          const objAfter = editObj(objBefore);
          if (objAfter) {
            context.callArgs[i] = objAfter;
          }
        }
      }
      return context.reflect();
    });
  }
  registerScriptlet(editInboundObjectFn, {
    name: "edit-inbound-object.fn",
    dependencies: [
      JSONPath2,
      proxyApplyFn,
      safeSelf
    ]
  });
  function editInboundObject(propChain = "", argPos = "", jsonq = "") {
    editInboundObjectFn(false, propChain, argPos, jsonq);
  }
  registerScriptlet(editInboundObject, {
    name: "edit-inbound-object.js",
    dependencies: [
      editInboundObjectFn
    ]
  });
  function trustedEditInboundObject(propChain = "", argPos = "", jsonq = "") {
    editInboundObjectFn(true, propChain, argPos, jsonq);
  }
  registerScriptlet(trustedEditInboundObject, {
    name: "trusted-edit-inbound-object.js",
    requiresTrust: true,
    dependencies: [
      editInboundObjectFn
    ]
  });
  function editThisObjectFn(trusted = false, propChain = "", jsonq = "", order = "") {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-this-object`,
      propChain,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const editObj = (objBefore) => {
      const objAfter = jsonp.apply(objBefore);
      if (objAfter === void 0) {
        return;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel <= 1) {
        return;
      }
      safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
    };
    proxyApplyFn(propChain, function(context) {
      const { thisArg } = context;
      let r;
      if (order === "after") {
        r = context.reflect();
      }
      editObj(thisArg);
      if (order !== "after") {
        r = context.reflect();
      }
      return r;
    });
  }
  registerScriptlet(editThisObjectFn, {
    name: "edit-this-object.fn",
    dependencies: [
      JSONPath2,
      proxyApplyFn,
      safeSelf
    ]
  });
  function editThisObject(...args) {
    editThisObjectFn(false, ...args);
  }
  registerScriptlet(editThisObject, {
    name: "edit-this-object.js",
    dependencies: [
      editThisObjectFn
    ]
  });
  function trustedEditThisObject(...args) {
    editThisObjectFn(true, ...args);
  }
  registerScriptlet(trustedEditThisObject, {
    name: "trusted-edit-this-object.js",
    requiresTrust: true,
    dependencies: [
      editThisObjectFn
    ]
  });
  function editObjectOnGetterFn(trusted = false, propChain = "", jsonq = "") {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-object-on-getter`,
      propChain,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const editObj = (objBefore) => {
      const objAfter = jsonp.apply(objBefore);
      if (objAfter === void 0) {
        return;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel <= 1) {
        return;
      }
      safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
    };
    let currentValue = trapPropertyFn(propChain, {
      get: function() {
        if (currentValue instanceof Object) {
          editObj(currentValue);
        }
        return currentValue;
      },
      set: function(a) {
        currentValue = a;
      }
    });
  }
  registerScriptlet(editObjectOnGetterFn, {
    name: "edit-object-on-getter.fn",
    dependencies: [
      JSONPath2,
      safeSelf,
      trapPropertyFn
    ]
  });
  function editObjectOnGetter(...args) {
    editObjectOnGetterFn(false, ...args);
  }
  registerScriptlet(editObjectOnGetter, {
    name: "edit-object-on-getter.js",
    dependencies: [
      editObjectOnGetterFn
    ]
  });
  function trustedEditObjectOnGetter(...args) {
    editObjectOnGetterFn(true, ...args);
  }
  registerScriptlet(trustedEditObjectOnGetter, {
    name: "trusted-edit-object-on-getter.js",
    requiresTrust: true,
    dependencies: [
      editObjectOnGetterFn
    ]
  });
  function editObjectOnSetterFn(trusted = false, propChain = "", jsonq = "") {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-object-on-setter`,
      propChain,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const editObj = (objBefore) => {
      const objAfter = jsonp.apply(objBefore);
      if (objAfter === void 0) {
        return;
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel <= 1) {
        return;
      }
      safe.uboLog(logPrefix, `After edit:
${safe.JSON_stringify(objAfter, null, 2)}`);
    };
    let currentValue = trapPropertyFn(propChain, {
      get: function() {
        return currentValue;
      },
      set: function(a) {
        currentValue = a;
        if (currentValue instanceof Object) {
          editObj(currentValue);
        }
      }
    });
    if (currentValue instanceof Object) {
      editObj(currentValue);
    }
  }
  registerScriptlet(editObjectOnSetterFn, {
    name: "edit-object-on-setter.fn",
    dependencies: [
      JSONPath2,
      safeSelf,
      trapPropertyFn
    ]
  });
  function editObjectOnSetter(...args) {
    editObjectOnSetterFn(false, ...args);
  }
  registerScriptlet(editObjectOnSetter, {
    name: "edit-object-on-setter.js",
    dependencies: [
      editObjectOnSetterFn
    ]
  });
  function trustedEditObjectOnSetter(...args) {
    editObjectOnSetterFn(true, ...args);
  }
  registerScriptlet(trustedEditObjectOnSetter, {
    name: "trusted-edit-object-on-setter.js",
    requiresTrust: true,
    dependencies: [
      editObjectOnSetterFn
    ]
  });
  async function editElementObjectFn(trusted = false, selector = "", jsonq = "", timeout = "") {
    if (selector === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-element-object`,
      selector,
      jsonq,
      timeout
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const process = (elems) => {
      for (const elem of elems) {
        const r = jsonp.apply(elem);
        if (r === void 0) {
          continue;
        }
        safe.uboLog(logPrefix, "Edited");
      }
    };
    const until = timeout !== "" ? Date.now() + parseInt(timeout, 10) : 0;
    do {
      const r = lookupElementsFn(selector, until);
      if (Array.isArray(r)) {
        process(r);
      } else if (r instanceof Promise) {
        const elems = await r;
        process(elems);
      }
      await sleepFn();
    } while (Date.now() < until);
  }
  registerScriptlet(editElementObjectFn, {
    name: "edit-element-object.fn",
    dependencies: [
      JSONPath2,
      lookupElementsFn,
      safeSelf,
      sleepFn
    ]
  });
  function editElementObject(...args) {
    editElementObjectFn(false, ...args);
  }
  registerScriptlet(editElementObject, {
    name: "edit-element-object.js",
    dependencies: [
      editElementObjectFn
    ]
  });
  function trustedEditElementObject(...args) {
    editElementObjectFn(true, ...args);
  }
  registerScriptlet(trustedEditElementObject, {
    name: "trusted-edit-element-object.js",
    requiresTrust: true,
    dependencies: [
      editElementObjectFn
    ]
  });
  function jsonEditXhrResponseFn(trusted, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}json-edit-xhr-response`,
      jsonq
    );
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    self.XMLHttpRequest = class extends self.XMLHttpRequest {
      open(method, url, ...args) {
        const xhrDetails = { method, url };
        const matched = propNeedles.size === 0 || matchObjectPropertiesFn(propNeedles, xhrDetails);
        if (matched) {
          if (safe.logLevel > 1 && Array.isArray(matched)) {
            safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
          }
          xhrInstances.set(this, xhrDetails);
        }
        return super.open(method, url, ...args);
      }
      get response() {
        const innerResponse = super.response;
        const xhrDetails = xhrInstances.get(this);
        if (xhrDetails === void 0) {
          return innerResponse;
        }
        const responseLength = typeof innerResponse === "string" ? innerResponse.length : void 0;
        if (xhrDetails.lastResponseLength !== responseLength) {
          xhrDetails.response = void 0;
          xhrDetails.lastResponseLength = responseLength;
        }
        if (xhrDetails.response !== void 0) {
          return xhrDetails.response;
        }
        let obj;
        if (typeof innerResponse === "object") {
          obj = innerResponse;
        } else if (typeof innerResponse === "string") {
          try {
            obj = safe.JSON_parse(innerResponse);
          } catch {
          }
        }
        if (typeof obj !== "object" || obj === null) {
          return xhrDetails.response = innerResponse;
        }
        const objAfter = jsonp.apply(obj);
        if (objAfter === void 0) {
          return xhrDetails.response = innerResponse;
        }
        safe.uboLog(logPrefix, "Edited");
        const outerResponse = typeof innerResponse === "string" ? JSONPath2.toJSON(objAfter, safe.JSON_stringify) : objAfter;
        return xhrDetails.response = outerResponse;
      }
      get responseText() {
        const response = this.response;
        return typeof response !== "string" ? super.responseText : response;
      }
    };
  }
  registerScriptlet(jsonEditXhrResponseFn, {
    name: "json-edit-xhr-response.fn",
    dependencies: [
      JSONPath2,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      safeSelf
    ]
  });
  function jsonEditXhrResponse(jsonq = "", ...args) {
    jsonEditXhrResponseFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonEditXhrResponse, {
    name: "json-edit-xhr-response.js",
    dependencies: [
      jsonEditXhrResponseFn
    ]
  });
  function trustedJsonEditXhrResponse(jsonq = "", ...args) {
    jsonEditXhrResponseFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonEditXhrResponse, {
    name: "trusted-json-edit-xhr-response.js",
    requiresTrust: true,
    dependencies: [
      jsonEditXhrResponseFn
    ]
  });
  function jsonEditXhrRequestFn(trusted, jsonq = "", ...varargs) {
    var _instances, filterBody_fn, _a;
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}json-edit-xhr-request`,
      jsonq
    );
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    self.XMLHttpRequest = (_a = class extends self.XMLHttpRequest {
      constructor() {
        super(...arguments);
        __privateAdd(this, _instances);
      }
      open(method, url, ...args) {
        const xhrDetails = { method, url };
        const matched = propNeedles.size === 0 || matchObjectPropertiesFn(propNeedles, xhrDetails);
        if (matched) {
          if (safe.logLevel > 1 && Array.isArray(matched)) {
            safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
          }
          xhrInstances.set(this, xhrDetails);
        }
        return super.open(method, url, ...args);
      }
      send(body) {
        const xhrDetails = xhrInstances.get(this);
        if (xhrDetails) {
          body = __privateMethod(this, _instances, filterBody_fn).call(this, body) || body;
        }
        super.send(body);
      }
    }, _instances = new WeakSet(), filterBody_fn = function(body) {
      if (typeof body !== "string") {
        return;
      }
      let data;
      try {
        data = safe.JSON_parse(body);
      } catch {
      }
      if (data instanceof Object === false) {
        return;
      }
      const objAfter = jsonp.apply(data);
      if (objAfter === void 0) {
        return;
      }
      body = safe.JSON_stringify(objAfter);
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After edit:
${body}`);
      }
      return body;
    }, _a);
  }
  registerScriptlet(jsonEditXhrRequestFn, {
    name: "json-edit-xhr-request.fn",
    dependencies: [
      JSONPath2,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      safeSelf
    ]
  });
  function jsonEditXhrRequest(jsonq = "", ...args) {
    jsonEditXhrRequestFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonEditXhrRequest, {
    name: "json-edit-xhr-request.js",
    dependencies: [
      jsonEditXhrRequestFn
    ]
  });
  function trustedJsonEditXhrRequest(jsonq = "", ...args) {
    jsonEditXhrRequestFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonEditXhrRequest, {
    name: "trusted-json-edit-xhr-request.js",
    requiresTrust: true,
    dependencies: [
      jsonEditXhrRequestFn
    ]
  });
  function jsonEditFetchResponseFn(trusted, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}json-edit-fetch-response`,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    proxyApplyFn("fetch", function(context) {
      const args = context.callArgs;
      const fetchPromise = context.reflect();
      if (propNeedles.size !== 0) {
        const props = collateFetchArgumentsFn(...args);
        const matched = matchObjectPropertiesFn(propNeedles, props);
        if (matched === void 0) {
          return fetchPromise;
        }
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
        }
      }
      return fetchPromise.then((responseBefore) => {
        const response = responseBefore.clone();
        return response.json().then((obj) => {
          if (typeof obj !== "object") {
            return responseBefore;
          }
          const objAfter = jsonp.apply(obj);
          if (objAfter === void 0) {
            return responseBefore;
          }
          safe.uboLog(logPrefix, "Edited");
          const responseAfter = Response.json(objAfter, {
            status: responseBefore.status,
            statusText: responseBefore.statusText,
            headers: responseBefore.headers
          });
          Object.defineProperties(responseAfter, {
            ok: { value: responseBefore.ok },
            redirected: { value: responseBefore.redirected },
            type: { value: responseBefore.type },
            url: { value: responseBefore.url }
          });
          return responseAfter;
        }).catch((reason) => {
          safe.uboErr(logPrefix, "Error:", reason);
          return responseBefore;
        });
      }).catch((reason) => {
        safe.uboErr(logPrefix, "Error:", reason);
        return fetchPromise;
      });
    });
  }
  registerScriptlet(jsonEditFetchResponseFn, {
    name: "json-edit-fetch-response.fn",
    dependencies: [
      collateFetchArgumentsFn,
      JSONPath2,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  function jsonEditFetchResponse(jsonq = "", ...args) {
    jsonEditFetchResponseFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonEditFetchResponse, {
    name: "json-edit-fetch-response.js",
    dependencies: [
      jsonEditFetchResponseFn
    ]
  });
  function trustedJsonEditFetchResponse(jsonq = "", ...args) {
    jsonEditFetchResponseFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonEditFetchResponse, {
    name: "trusted-json-edit-fetch-response.js",
    requiresTrust: true,
    dependencies: [
      jsonEditFetchResponseFn
    ]
  });
  function jsonEditFetchRequestFn(trusted, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}json-edit-fetch-request`,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    const filterBody = (body) => {
      if (typeof body !== "string") {
        return;
      }
      let data;
      try {
        data = safe.JSON_parse(body);
      } catch {
      }
      if (data instanceof Object === false) {
        return;
      }
      const objAfter = jsonp.apply(data);
      if (objAfter === void 0) {
        return;
      }
      return safe.JSON_stringify(objAfter);
    };
    const proxyHandler = (context) => {
      const args = context.callArgs;
      const [resource, options] = args;
      const bodyBefore = options == null ? void 0 : options.body;
      if (Boolean(bodyBefore) === false) {
        return context.reflect();
      }
      const bodyAfter = filterBody(bodyBefore);
      if (bodyAfter === void 0 || bodyAfter === bodyBefore) {
        return context.reflect();
      }
      if (propNeedles.size !== 0) {
        const props = collateFetchArgumentsFn(resource, options);
        const matched = matchObjectPropertiesFn(propNeedles, props);
        if (matched === void 0) {
          return context.reflect();
        }
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
        }
      }
      safe.uboLog(logPrefix, "Edited");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After edit:
${bodyAfter}`);
      }
      options.body = bodyAfter;
      return context.reflect();
    };
    proxyApplyFn("fetch", proxyHandler);
    proxyApplyFn("Request", proxyHandler);
  }
  registerScriptlet(jsonEditFetchRequestFn, {
    name: "json-edit-fetch-request.fn",
    dependencies: [
      collateFetchArgumentsFn,
      JSONPath2,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  async function editInboundElementFn(trusted = false, propChain = "", argPosRaw = "", selector = "", jsonq = "") {
    if (propChain === "") {
      return;
    }
    if (selector === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}edit-inbound-element`,
      propChain,
      argPosRaw,
      selector,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const argPos = parseInt(argPosRaw, 10);
    const getElem = (context) => {
      if (argPosRaw === "this") {
        return context.thisArg;
      }
      const { callArgs } = context;
      if (Array.isArray(callArgs) === false) {
        return;
      }
      if (isNaN(argPos)) {
        return;
      }
      if (argPos >= 0) {
        if (callArgs.length <= argPos) {
          return;
        }
        return callArgs[argPos];
      }
      if (callArgs.length < -argPos) {
        return;
      }
      return callArgs[callArgs.length + argPos];
    };
    const editElem = (elem) => {
      if (elem instanceof Element === false) {
        return;
      }
      if (elem.matches(selector) === false) {
        return;
      }
      elem = jsonp.apply(elem);
      if (elem === void 0) {
        return;
      }
      safe.uboLog(logPrefix, "Edited");
    };
    proxyApplyFn(propChain, function(context) {
      const elem = getElem(context);
      if (elem !== void 0) {
        editElem(elem);
      }
      return context.reflect();
    });
  }
  registerScriptlet(editInboundElementFn, {
    name: "edit-inbound-element.fn",
    dependencies: [
      JSONPath2,
      proxyApplyFn,
      safeSelf
    ]
  });
  function trustedEditInboundElement(...args) {
    editInboundElementFn(true, ...args);
  }
  registerScriptlet(trustedEditInboundElement, {
    name: "trusted-edit-inbound-element.js",
    requiresTrust: true,
    dependencies: [
      editInboundElementFn
    ]
  });
  function jsonEditFetchRequest(jsonq = "", ...args) {
    jsonEditFetchRequestFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonEditFetchRequest, {
    name: "json-edit-fetch-request.js",
    dependencies: [
      jsonEditFetchRequestFn
    ]
  });
  function trustedJsonEditFetchRequest(jsonq = "", ...args) {
    jsonEditFetchRequestFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonEditFetchRequest, {
    name: "trusted-json-edit-fetch-request.js",
    requiresTrust: true,
    dependencies: [
      jsonEditFetchRequestFn
    ]
  });
  function jsonlEditFn(jsonp, text = "", jsonExtract) {
    var _a;
    const safe = safeSelf();
    const lineSeparator = ((_a = /\r?\n/.exec(text)) == null ? void 0 : _a[0]) || "\n";
    const linesBefore = text.split("\n");
    const linesAfter = [];
    for (const lineBefore of linesBefore) {
      const match = jsonExtract.exec(lineBefore);
      if (match === null) {
        linesAfter.push(lineBefore);
        continue;
      }
      const jsonBefore = match[1];
      let obj;
      try {
        obj = safe.JSON_parse(jsonBefore);
      } catch {
      }
      if (typeof obj !== "object" || obj === null) {
        linesAfter.push(lineBefore);
        continue;
      }
      const objAfter = jsonp.apply(obj);
      if (objAfter === void 0) {
        linesAfter.push(lineBefore);
        continue;
      }
      const jsonAfter = safe.JSON_stringify(objAfter);
      const lineAfter = [
        lineBefore.slice(0, match.index),
        jsonAfter,
        lineBefore.slice(match.index + jsonBefore.length)
      ].join("");
      linesAfter.push(lineAfter);
    }
    return linesAfter.join(lineSeparator);
  }
  registerScriptlet(jsonlEditFn, {
    name: "jsonl-edit.fn",
    dependencies: [
      JSONPath2,
      safeSelf
    ]
  });
  function jsonlEditXhrResponseFn(trusted, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}jsonl-edit-xhr-response`,
      jsonq
    );
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    const jsonExtract = extraArgs.jsonExtract ? new RegExp(extraArgs.jsonExtract) : /^(.*)$/;
    self.XMLHttpRequest = class extends self.XMLHttpRequest {
      open(method, url, ...args) {
        const xhrDetails = { method, url };
        const matched = propNeedles.size === 0 || matchObjectPropertiesFn(propNeedles, xhrDetails);
        if (matched) {
          if (safe.logLevel > 1 && Array.isArray(matched)) {
            safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
          }
          xhrInstances.set(this, xhrDetails);
        }
        return super.open(method, url, ...args);
      }
      get response() {
        const innerResponse = super.response;
        const xhrDetails = xhrInstances.get(this);
        if (xhrDetails === void 0) {
          return innerResponse;
        }
        const responseLength = typeof innerResponse === "string" ? innerResponse.length : void 0;
        if (xhrDetails.lastResponseLength !== responseLength) {
          xhrDetails.response = void 0;
          xhrDetails.lastResponseLength = responseLength;
        }
        if (xhrDetails.response !== void 0) {
          return xhrDetails.response;
        }
        if (typeof innerResponse !== "string") {
          return xhrDetails.response = innerResponse;
        }
        const outerResponse = jsonlEditFn(jsonp, innerResponse, jsonExtract);
        if (outerResponse !== innerResponse) {
          safe.uboLog(logPrefix, "Pruned");
        }
        return xhrDetails.response = outerResponse;
      }
      get responseText() {
        const response = this.response;
        return typeof response !== "string" ? super.responseText : response;
      }
    };
  }
  registerScriptlet(jsonlEditXhrResponseFn, {
    name: "jsonl-edit-xhr-response.fn",
    dependencies: [
      JSONPath2,
      jsonlEditFn,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      safeSelf
    ]
  });
  function jsonlEditXhrResponse(jsonq = "", ...args) {
    jsonlEditXhrResponseFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonlEditXhrResponse, {
    name: "jsonl-edit-xhr-response.js",
    dependencies: [
      jsonlEditXhrResponseFn
    ]
  });
  function trustedJsonlEditXhrResponse(jsonq = "", ...args) {
    jsonlEditXhrResponseFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonlEditXhrResponse, {
    name: "trusted-jsonl-edit-xhr-response.js",
    requiresTrust: true,
    dependencies: [
      jsonlEditXhrResponseFn
    ]
  });
  function jsonlEditFetchResponseFn(trusted, jsonq = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix(
      `${trusted ? "trusted-" : ""}jsonl-edit-fetch-response`,
      jsonq
    );
    const jsonp = JSONPath2.create(jsonq);
    if (jsonp.valid === false || jsonp.value !== void 0 && trusted !== true) {
      return safe.uboLog(logPrefix, "Bad JSONPath query");
    }
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    const jsonExtract = extraArgs.jsonExtract ? new RegExp(extraArgs.jsonExtract) : /^(.*)$/;
    const logall = jsonq === "";
    proxyApplyFn("fetch", function(context) {
      const args = context.callArgs;
      const fetchPromise = context.reflect();
      if (propNeedles.size !== 0) {
        const props = collateFetchArgumentsFn(...args);
        const matched = matchObjectPropertiesFn(propNeedles, props);
        if (matched === void 0) {
          return fetchPromise;
        }
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
        }
      }
      return fetchPromise.then((responseBefore) => {
        const response = responseBefore.clone();
        return response.text().then((textBefore) => {
          if (typeof textBefore !== "string") {
            return textBefore;
          }
          if (logall) {
            safe.uboLog(logPrefix, textBefore);
            return responseBefore;
          }
          const textAfter = jsonlEditFn(jsonp, textBefore, jsonExtract);
          if (textAfter === textBefore) {
            return responseBefore;
          }
          safe.uboLog(logPrefix, "Pruned");
          const responseAfter = new Response(textAfter, {
            status: responseBefore.status,
            statusText: responseBefore.statusText,
            headers: responseBefore.headers
          });
          Object.defineProperties(responseAfter, {
            ok: { value: responseBefore.ok },
            redirected: { value: responseBefore.redirected },
            type: { value: responseBefore.type },
            url: { value: responseBefore.url }
          });
          return responseAfter;
        }).catch((reason) => {
          safe.uboErr(logPrefix, "Error:", reason);
          return responseBefore;
        });
      }).catch((reason) => {
        safe.uboErr(logPrefix, "Error:", reason);
        return fetchPromise;
      });
    });
  }
  registerScriptlet(jsonlEditFetchResponseFn, {
    name: "jsonl-edit-fetch-response.fn",
    dependencies: [
      collateFetchArgumentsFn,
      JSONPath2,
      jsonlEditFn,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  function jsonlEditFetchResponse(jsonq = "", ...args) {
    jsonlEditFetchResponseFn(false, jsonq, ...args);
  }
  registerScriptlet(jsonlEditFetchResponse, {
    name: "jsonl-edit-fetch-response.js",
    dependencies: [
      jsonlEditFetchResponseFn
    ]
  });
  function trustedJsonlEditFetchResponse(jsonq = "", ...args) {
    jsonlEditFetchResponseFn(true, jsonq, ...args);
  }
  registerScriptlet(trustedJsonlEditFetchResponse, {
    name: "trusted-jsonl-edit-fetch-response.js",
    requiresTrust: true,
    dependencies: [
      jsonlEditFetchResponseFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/stack-trace.js
  function matchesStackTraceFn(needleDetails, logLevel = "") {
    const safe = safeSelf();
    const exceptionToken = getExceptionTokenFn();
    const error = new safe.Error(exceptionToken);
    const docURL = new URL(self.location.href);
    docURL.hash = "";
    const reLine = /(.*?@)?(\S+)(:\d+):\d+\)?$/;
    const lines = [];
    for (let line of safe.String_split.call(error.stack, /[\n\r]+/)) {
      if (line.includes(exceptionToken)) {
        continue;
      }
      line = line.trim();
      const match = safe.RegExp_exec.call(reLine, line);
      if (match === null) {
        continue;
      }
      let url = match[2];
      if (url.startsWith("(")) {
        url = url.slice(1);
      }
      if (url === docURL.href) {
        url = "inlineScript";
      } else if (url.startsWith("<anonymous>")) {
        url = "injectedScript";
      }
      let fn = match[1] !== void 0 ? match[1].slice(0, -1) : line.slice(0, match.index).trim();
      if (fn.startsWith("at")) {
        fn = fn.slice(2).trim();
      }
      let rowcol = match[3];
      lines.push(" " + `${fn} ${url}${rowcol}:1`.trim());
    }
    lines[0] = `stackDepth:${lines.length - 1}`;
    const stack = lines.join("	");
    const r = needleDetails.matchAll !== true && safe.testPattern(needleDetails, stack);
    if (logLevel === "all" || logLevel === "match" && r || logLevel === "nomatch" && !r) {
      safe.uboLog(stack.replace(/\t/g, "\n"));
    }
    return r;
  }
  registerScriptlet(matchesStackTraceFn, {
    name: "matches-stack-trace.fn",
    dependencies: [
      getExceptionTokenFn,
      safeSelf
    ]
  });
  function abortOnStackTrace(chain = "", needle = "", ...varargs) {
    if (typeof chain !== "string") {
      return;
    }
    const safe = safeSelf();
    const needleDetails = safe.initPattern(needle, { canNegate: true });
    const extraArgs = safe.parseVarargs(varargs);
    if (needle === "") {
      extraArgs.log = "all";
    }
    const makeProxy = function(owner2, chain2) {
      const pos = chain2.indexOf(".");
      if (pos === -1) {
        let v2 = owner2[chain2];
        Object.defineProperty(owner2, chain2, {
          get: function() {
            const log = safe.logLevel > 1 ? "all" : "match";
            if (matchesStackTraceFn(needleDetails, log)) {
              throw new ReferenceError(getExceptionTokenFn());
            }
            return v2;
          },
          set: function(a) {
            const log = safe.logLevel > 1 ? "all" : "match";
            if (matchesStackTraceFn(needleDetails, log)) {
              throw new ReferenceError(getExceptionTokenFn());
            }
            v2 = a;
          }
        });
        return;
      }
      const prop = chain2.slice(0, pos);
      let v = owner2[prop];
      chain2 = chain2.slice(pos + 1);
      if (v) {
        makeProxy(v, chain2);
        return;
      }
      const desc = Object.getOwnPropertyDescriptor(owner2, prop);
      if (desc && desc.set !== void 0) {
        return;
      }
      Object.defineProperty(owner2, prop, {
        get: function() {
          return v;
        },
        set: function(a) {
          v = a;
          if (a instanceof Object) {
            makeProxy(a, chain2);
          }
        }
      });
    };
    const owner = window;
    makeProxy(owner, chain);
  }
  registerScriptlet(abortOnStackTrace, {
    name: "abort-on-stack-trace.js",
    aliases: [
      "aost.js"
    ],
    dependencies: [
      getExceptionTokenFn,
      matchesStackTraceFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/object-prune.js
  function objectFindOwnerFn(root, path, prune = false) {
    const safe = safeSelf();
    let owner = root;
    let chain = path;
    for (; ; ) {
      if (typeof owner !== "object" || owner === null) {
        return false;
      }
      const pos = chain.indexOf(".");
      if (pos === -1) {
        if (prune === false) {
          return safe.Object_hasOwn(owner, chain);
        }
        let modified = false;
        if (chain === "*") {
          for (const key in owner) {
            if (safe.Object_hasOwn(owner, key) === false) {
              continue;
            }
            delete owner[key];
            modified = true;
          }
        } else if (safe.Object_hasOwn(owner, chain)) {
          delete owner[chain];
          modified = true;
        }
        return modified;
      }
      const prop = chain.slice(0, pos);
      const next = chain.slice(pos + 1);
      let found = false;
      if (prop === "[-]" && Array.isArray(owner)) {
        let i = owner.length;
        while (i--) {
          if (objectFindOwnerFn(owner[i], next) === false) {
            continue;
          }
          owner.splice(i, 1);
          found = true;
        }
        return found;
      }
      if (prop === "{-}" && owner instanceof Object) {
        for (const key of Object.keys(owner)) {
          if (objectFindOwnerFn(owner[key], next) === false) {
            continue;
          }
          delete owner[key];
          found = true;
        }
        return found;
      }
      if (prop === "[]" && Array.isArray(owner) || prop === "{}" && owner instanceof Object || prop === "*" && owner instanceof Object) {
        for (const key of Object.keys(owner)) {
          if (objectFindOwnerFn(owner[key], next, prune) === false) {
            continue;
          }
          found = true;
        }
        return found;
      }
      if (safe.Object_hasOwn(owner, prop) === false) {
        return false;
      }
      owner = owner[prop];
      chain = chain.slice(pos + 1);
    }
  }
  registerScriptlet(objectFindOwnerFn, {
    name: "object-find-owner.fn",
    dependencies: [
      safeSelf
    ]
  });
  function objectPruneFn(obj, rawPrunePaths, rawNeedlePaths, stackNeedleDetails = { matchAll: true }, extraArgs = {}) {
    if (typeof rawPrunePaths !== "string") {
      return;
    }
    const safe = safeSelf();
    const prunePaths = rawPrunePaths !== "" ? safe.String_split.call(rawPrunePaths, / +/) : [];
    const needlePaths = prunePaths.length !== 0 && rawNeedlePaths !== "" ? safe.String_split.call(rawNeedlePaths, / +/) : [];
    if (stackNeedleDetails.matchAll !== true) {
      if (matchesStackTraceFn(stackNeedleDetails, extraArgs.logstack) === false) {
        return;
      }
    }
    if (objectPruneFn.mustProcess === void 0) {
      objectPruneFn.mustProcess = (root, needlePaths2) => {
        for (const needlePath of needlePaths2) {
          if (objectFindOwnerFn(root, needlePath) === false) {
            return false;
          }
        }
        return true;
      };
    }
    if (prunePaths.length === 0) {
      return;
    }
    let outcome = "nomatch";
    if (objectPruneFn.mustProcess(obj, needlePaths)) {
      for (const path of prunePaths) {
        if (objectFindOwnerFn(obj, path, true)) {
          outcome = "match";
        }
      }
    }
    if (outcome === "match") {
      return obj;
    }
  }
  registerScriptlet(objectPruneFn, {
    name: "object-prune.fn",
    dependencies: [
      matchesStackTraceFn,
      objectFindOwnerFn,
      safeSelf
    ]
  });
  function trustedPruneInboundObject(entryPoint = "", argPos = "", rawPrunePaths = "", rawNeedlePaths = "", ...varargs) {
    if (entryPoint === "") {
      return;
    }
    let context = globalThis;
    let prop = entryPoint;
    for (; ; ) {
      const pos = prop.indexOf(".");
      if (pos === -1) {
        break;
      }
      context = context[prop.slice(0, pos)];
      if (context instanceof Object === false) {
        return;
      }
      prop = prop.slice(pos + 1);
    }
    if (typeof context[prop] !== "function") {
      return;
    }
    const argIndex = parseInt(argPos);
    if (isNaN(argIndex)) {
      return;
    }
    if (argIndex < 1) {
      return;
    }
    const safe = safeSelf();
    const extraArgs = safe.parseVarargs(varargs);
    const needlePaths = [];
    if (rawPrunePaths !== "") {
      needlePaths.push(...safe.String_split.call(rawPrunePaths, / +/));
    }
    if (rawNeedlePaths !== "") {
      needlePaths.push(...safe.String_split.call(rawNeedlePaths, / +/));
    }
    const stackNeedle = safe.initPattern(extraArgs.stackToMatch || "", { canNegate: true });
    const mustProcess = (root) => {
      for (const needlePath of needlePaths) {
        if (objectFindOwnerFn(root, needlePath) === false) {
          return false;
        }
      }
      return true;
    };
    context[prop] = new Proxy(context[prop], {
      apply: function(target, thisArg, args) {
        const targetArg = argIndex <= args.length ? args[argIndex - 1] : void 0;
        if (targetArg instanceof Object && mustProcess(targetArg)) {
          let objBefore = targetArg;
          if (extraArgs.dontOverwrite) {
            try {
              objBefore = safe.JSON_parse(safe.JSON_stringify(targetArg));
            } catch {
              objBefore = void 0;
            }
          }
          if (objBefore !== void 0) {
            const objAfter = objectPruneFn(
              objBefore,
              rawPrunePaths,
              rawNeedlePaths,
              stackNeedle,
              extraArgs
            );
            args[argIndex - 1] = objAfter || objBefore;
          }
        }
        return Reflect.apply(target, thisArg, args);
      }
    });
  }
  registerScriptlet(trustedPruneInboundObject, {
    name: "trusted-prune-inbound-object.js",
    requiresTrust: true,
    dependencies: [
      objectFindOwnerFn,
      objectPruneFn,
      safeSelf
    ]
  });
  function trustedPruneOutboundObject(propChain = "", rawPrunePaths = "", rawNeedlePaths = "", ...varargs) {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const extraArgs = safe.parseVarargs(varargs);
    proxyApplyFn(propChain, function(context) {
      const objBefore = context.reflect();
      if (objBefore instanceof Object === false) {
        return objBefore;
      }
      const objAfter = objectPruneFn(
        objBefore,
        rawPrunePaths,
        rawNeedlePaths,
        { matchAll: true },
        extraArgs
      );
      return objAfter || objBefore;
    });
  }
  registerScriptlet(trustedPruneOutboundObject, {
    name: "trusted-prune-outbound-object.js",
    requiresTrust: true,
    dependencies: [
      objectPruneFn,
      proxyApplyFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/json-prune.js
  function jsonPrune(rawPrunePaths = "", rawNeedlePaths = "", stackNeedle = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("json-prune", rawPrunePaths, rawNeedlePaths, stackNeedle);
    const stackNeedleDetails = safe.initPattern(stackNeedle, { canNegate: true });
    const extraArgs = safe.parseVarargs(varargs);
    proxyApplyFn("JSON.parse", function(context) {
      const objBefore = context.reflect();
      if (rawPrunePaths === "") {
        safe.uboLog(logPrefix, safe.JSON_stringify(objBefore, null, 2));
      }
      const objAfter = objectPruneFn(
        objBefore,
        rawPrunePaths,
        rawNeedlePaths,
        stackNeedleDetails,
        extraArgs
      );
      if (objAfter === void 0) {
        return objBefore;
      }
      safe.uboLog(logPrefix, "Pruned");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `After pruning:
${safe.JSON_stringify(objAfter, null, 2)}`);
      }
      return objAfter;
    });
  }
  registerScriptlet(jsonPrune, {
    name: "json-prune.js",
    dependencies: [
      objectPruneFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  function jsonPruneFetchResponse(rawPrunePaths = "", rawNeedlePaths = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("json-prune-fetch-response", rawPrunePaths, rawNeedlePaths);
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    const stackNeedle = safe.initPattern(extraArgs.stackToMatch || "", { canNegate: true });
    const logall = rawPrunePaths === "";
    const applyHandler = function(target, thisArg, args) {
      const fetchPromise = Reflect.apply(target, thisArg, args);
      if (propNeedles.size !== 0) {
        const props = collateFetchArgumentsFn(...args);
        const matched = matchObjectPropertiesFn(propNeedles, props);
        if (matched === void 0) {
          return fetchPromise;
        }
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
        }
      }
      return fetchPromise.then((responseBefore) => {
        const response = responseBefore.clone();
        return response.json().then((objBefore) => {
          if (typeof objBefore !== "object") {
            return responseBefore;
          }
          if (logall) {
            safe.uboLog(logPrefix, safe.JSON_stringify(objBefore, null, 2));
            return responseBefore;
          }
          const objAfter = objectPruneFn(
            objBefore,
            rawPrunePaths,
            rawNeedlePaths,
            stackNeedle,
            extraArgs
          );
          if (typeof objAfter !== "object") {
            return responseBefore;
          }
          safe.uboLog(logPrefix, "Pruned");
          const responseAfter = Response.json(objAfter, {
            status: responseBefore.status,
            statusText: responseBefore.statusText,
            headers: responseBefore.headers
          });
          Object.defineProperties(responseAfter, {
            ok: { value: responseBefore.ok },
            redirected: { value: responseBefore.redirected },
            type: { value: responseBefore.type },
            url: { value: responseBefore.url }
          });
          return responseAfter;
        }).catch((reason) => {
          safe.uboErr(logPrefix, "Error:", reason);
          return responseBefore;
        });
      }).catch((reason) => {
        safe.uboErr(logPrefix, "Error:", reason);
        return fetchPromise;
      });
    };
    self.fetch = new Proxy(self.fetch, {
      apply: applyHandler
    });
  }
  registerScriptlet(jsonPruneFetchResponse, {
    name: "json-prune-fetch-response.js",
    dependencies: [
      collateFetchArgumentsFn,
      matchObjectPropertiesFn,
      objectPruneFn,
      parsePropertiesToMatchFn,
      safeSelf
    ]
  });
  function jsonPruneXhrResponse(rawPrunePaths = "", rawNeedlePaths = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("json-prune-xhr-response", rawPrunePaths, rawNeedlePaths);
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(extraArgs.propsToMatch, "url");
    const stackNeedle = safe.initPattern(extraArgs.stackToMatch || "", { canNegate: true });
    self.XMLHttpRequest = class extends self.XMLHttpRequest {
      open(method, url, ...args) {
        const xhrDetails = { method, url };
        let outcome = "match";
        if (propNeedles.size !== 0) {
          if (matchObjectPropertiesFn(propNeedles, xhrDetails) === void 0) {
            outcome = "nomatch";
          }
        }
        if (outcome === "match") {
          if (safe.logLevel > 1) {
            safe.uboLog(logPrefix, `Matched optional "propsToMatch", "${extraArgs.propsToMatch}"`);
          }
          xhrInstances.set(this, xhrDetails);
        }
        return super.open(method, url, ...args);
      }
      get response() {
        const innerResponse = super.response;
        const xhrDetails = xhrInstances.get(this);
        if (xhrDetails === void 0) {
          return innerResponse;
        }
        const responseLength = typeof innerResponse === "string" ? innerResponse.length : void 0;
        if (xhrDetails.lastResponseLength !== responseLength) {
          xhrDetails.response = void 0;
          xhrDetails.lastResponseLength = responseLength;
        }
        if (xhrDetails.response !== void 0) {
          return xhrDetails.response;
        }
        let objBefore;
        if (typeof innerResponse === "object") {
          objBefore = innerResponse;
        } else if (typeof innerResponse === "string") {
          try {
            objBefore = safe.JSON_parse(innerResponse);
          } catch {
          }
        }
        if (typeof objBefore !== "object") {
          return xhrDetails.response = innerResponse;
        }
        const objAfter = objectPruneFn(
          objBefore,
          rawPrunePaths,
          rawNeedlePaths,
          stackNeedle,
          extraArgs
        );
        let outerResponse;
        if (typeof objAfter === "object") {
          outerResponse = typeof innerResponse === "string" ? safe.JSON_stringify(objAfter) : objAfter;
          safe.uboLog(logPrefix, "Pruned");
        } else {
          outerResponse = innerResponse;
        }
        return xhrDetails.response = outerResponse;
      }
      get responseText() {
        const response = this.response;
        return typeof response !== "string" ? super.responseText : response;
      }
    };
  }
  registerScriptlet(jsonPruneXhrResponse, {
    name: "json-prune-xhr-response.js",
    dependencies: [
      matchObjectPropertiesFn,
      objectPruneFn,
      parsePropertiesToMatchFn,
      safeSelf
    ]
  });
  function evaldataPrune(rawPrunePaths = "", rawNeedlePaths = "") {
    proxyApplyFn("eval", function(context) {
      const before = context.reflect();
      if (typeof before !== "object") {
        return before;
      }
      if (before === null) {
        return null;
      }
      const after = objectPruneFn(before, rawPrunePaths, rawNeedlePaths);
      return after || before;
    });
  }
  registerScriptlet(evaldataPrune, {
    name: "evaldata-prune.js",
    dependencies: [
      objectPruneFn,
      proxyApplyFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/noeval.js
  function noEvalIf(needle = "") {
    if (typeof needle !== "string") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("noeval-if", needle);
    const reNeedle = safe.patternToRegex(needle);
    proxyApplyFn("eval", function(context) {
      const { callArgs } = context;
      const a = String(callArgs[0]);
      if (needle !== "" && reNeedle.test(a)) {
        safe.uboLog(logPrefix, "Prevented:\n", a);
        return;
      }
      if (needle === "" || safe.logLevel > 1) {
        safe.uboLog(logPrefix, "Not prevented:\n", a);
      }
      return context.reflect();
    });
  }
  registerScriptlet(noEvalIf, {
    name: "noeval-if.js",
    aliases: [
      "prevent-eval-if.js"
    ],
    dependencies: [
      proxyApplyFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-addeventlistener.js
  function preventAddEventListener(type = "", pattern = "", ...varargs) {
    const safe = safeSelf();
    const extraArgs = safe.parseVarargs(varargs);
    const logPrefix = safe.makeLogPrefix("prevent-addEventListener", type, pattern);
    const reType = safe.patternToRegex(type, void 0, true);
    const rePattern = safe.patternToRegex(pattern);
    const targetSelector = extraArgs.elements || void 0;
    const elementMatches = (elem) => {
      if (targetSelector === "window") {
        return elem === window;
      }
      if (targetSelector === "document") {
        return elem === document;
      }
      if (elem && elem.matches && elem.matches(targetSelector)) {
        return true;
      }
      const elems = Array.from(document.querySelectorAll(targetSelector));
      return elems.includes(elem);
    };
    const elementDetails = (elem) => {
      if (elem instanceof Window) {
        return "window";
      }
      if (elem instanceof Document) {
        return "document";
      }
      if (elem instanceof Element === false) {
        return "?";
      }
      const parts = [];
      const id = String(elem.id);
      if (id !== "") {
        parts.push(`#${CSS.escape(id)}`);
      }
      for (let i = 0; i < elem.classList.length; i++) {
        parts.push(`.${CSS.escape(elem.classList.item(i))}`);
      }
      for (let i = 0; i < elem.attributes.length; i++) {
        const attr = elem.attributes.item(i);
        if (attr.name === "id") {
          continue;
        }
        if (attr.name === "class") {
          continue;
        }
        parts.push(`[${CSS.escape(attr.name)}="${attr.value}"]`);
      }
      return parts.join("");
    };
    const shouldPrevent = (thisArg, type2, handler) => {
      const matchesType = safe.RegExp_test(reType, type2);
      const matchesHandler = safe.RegExp_test(rePattern, handler);
      const matchesEither = matchesType || matchesHandler;
      const matchesBoth = matchesType && matchesHandler;
      if (safe.logLevel > 1 && matchesEither) {
        debugger;
      }
      if (matchesBoth && targetSelector !== void 0) {
        if (elementMatches(thisArg) === false) {
          return false;
        }
      }
      return matchesBoth;
    };
    const proxyFn = function(context) {
      const { callArgs, thisArg } = context;
      let t, h;
      try {
        t = String(callArgs[0]);
        if (typeof callArgs[1] === "function") {
          h = String(safe.Function_toString(callArgs[1]));
        } else if (typeof callArgs[1] === "object" && callArgs[1] !== null) {
          if (typeof callArgs[1].handleEvent === "function") {
            h = String(safe.Function_toString(callArgs[1].handleEvent));
          }
        } else {
          h = String(callArgs[1]);
        }
      } catch {
      }
      if (type === "" && pattern === "") {
        safe.uboLog(logPrefix, `Called: ${t}
${h}
${elementDetails(thisArg)}`);
      } else if (shouldPrevent(thisArg, t, h)) {
        return safe.uboLog(logPrefix, `Prevented: ${t}
${h}
${elementDetails(thisArg)}`);
      }
      return context.reflect();
    };
    const protect = (owner) => {
      const { addEventListener } = owner;
      Object.defineProperty(owner, "addEventListener", {
        set() {
        },
        get() {
          return addEventListener;
        }
      });
    };
    runAt(() => {
      proxyApplyFn("EventTarget.prototype.addEventListener", proxyFn);
      if (extraArgs.protect) {
        protect(EventTarget.prototype);
      }
      if (Object.hasOwn(document, "addEventListener")) {
        proxyApplyFn("document.addEventListener", proxyFn);
        if (extraArgs.protect) {
          protect(document);
        }
      }
      if (Object.hasOwn(window, "addEventListener")) {
        proxyApplyFn("window.addEventListener", proxyFn);
        if (extraArgs.protect) {
          protect(window);
        }
      }
    }, extraArgs.runAt);
  }
  registerScriptlet(preventAddEventListener, {
    name: "prevent-addEventListener.js",
    aliases: [
      "addEventListener-defuser.js",
      "aeld.js"
    ],
    dependencies: [
      proxyApplyFn,
      runAt,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-bab.js
  function preventBab() {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-bab");
    const signatures = [
      ["blockadblock"],
      ["babasbm"],
      [/getItem\('babn'\)/],
      [
        "getElementById",
        "String.fromCharCode",
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        "charAt",
        "DOMContentLoaded",
        "AdBlock",
        "addEventListener",
        "doScroll",
        "fromCharCode",
        "<<2|r>>4",
        "sessionStorage",
        "clientWidth",
        "localStorage",
        "Math",
        "random"
      ]
    ];
    const check = function(s) {
      if (typeof s !== "string") {
        return false;
      }
      for (const tokens of signatures) {
        let match = 0;
        for (const token of tokens) {
          const hit = token instanceof RegExp ? token.test(s) : s.includes(token);
          if (hit) {
            match += 1;
          }
        }
        if (match / tokens.length >= 0.8) {
          return true;
        }
      }
      return false;
    };
    proxyApplyFn("eval", function(context) {
      const a = context.callArgs[0];
      if (!check(a)) {
        return context.reflect();
      }
      safe.uboLog(logPrefix, "Prevented");
      if (document.body) {
        document.body.style.removeProperty("visibility");
      }
      const el = document.getElementById("babasbmsgx");
      if (el) {
        el.parentNode.removeChild(el);
      }
    });
    proxyApplyFn("setTimeout", function(context) {
      const { callArgs } = context;
      const a = callArgs[0];
      if (typeof a === "string" && /\.bab_elementid.$/.test(a)) {
        callArgs[0] = () => {
        };
        safe.uboLog(logPrefix, "Prevented");
      }
      return context.reflect();
    });
  }
  registerScriptlet(preventBab, {
    name: "prevent-bab.js",
    aliases: [
      "bab-defuser.js",
      "nobab.js"
    ],
    dependencies: [
      proxyApplyFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-clipboard-write.js
  function preventClipboardWrite(matches = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-clipboard-write");
    const pattern = safe.initPattern(matches);
    const extraArgs = safe.parseVarargs(varargs);
    const excludePattern = extraArgs.excludeMatches && safe.initPattern(extraArgs.excludeMatches);
    const htmlTemplate = [
      '<div style="background-color:beige;color:black;border:1px solid black;display:flex;font-family:sans-serif;font-size:medium;margin:0;position:fixed;top:0;white-space:pre-wrap;width:100%;z-index:2147483647">',
      '<span style="flex-grow:1;padding:0.5em 0 0.5em 0.5em;">${warning}</span>\n',
      '<button style="background-color:#8880;border:0;font-size:24px;padding:0.5em;">\xD7</button>',
      "</div>"
    ].join("");
    const domAlert = (clipboardText) => {
      var _a;
      const doc = document;
      const domAlert2 = extraArgs.domAlert.replace(/\\n/g, "\n");
      let html;
      if (domAlert2.includes("${text}")) {
        const code = doc.createElement("code");
        const styles = [
          "background-color: #ddc",
          "color: inherit",
          "display: inline-block",
          "font-family: monospace",
          "font-size: 100%",
          "max-height: 8em",
          "overflow: auto",
          "padding: 0.25em",
          "user-select: all",
          "width: 100%;",
          "word-break: break-all"
        ];
        if (Boolean((_a = extraArgs.selectable) != null ? _a : true) === false) {
          styles.push("user-select: none");
        }
        code.style = styles.join(";");
        code.textContent = clipboardText;
        html = htmlTemplate.replace(
          "${warning}",
          domAlert2.replace("${text}", code.outerHTML)
        );
      } else {
        html = htmlTemplate.replace("${warning}", domAlert2);
      }
      if (currentAlert) {
        currentAlert.remove();
      }
      const domParser = new DOMParser();
      const fragment = domParser.parseFromString(html, "text/html");
      currentAlert = fragment.querySelector("div");
      const button = currentAlert.querySelector("button");
      button.addEventListener("click", () => {
        if (currentAlert === null) {
          return;
        }
        currentAlert.remove();
        currentAlert = null;
      });
      currentAlert.setAttribute("popover", "manual");
      doc.documentElement.append(currentAlert);
      if (typeof currentAlert.showPopover === "function") {
        currentAlert.showPopover();
      }
    };
    let currentAlert = null;
    const prevent = (text) => {
      if (typeof text !== "string") {
        return;
      }
      text = text.trim();
      if (safe.testPattern(pattern, text) !== true) {
        return;
      }
      if (extraArgs.excludeMatches) {
        if (safe.testPattern(excludePattern, text)) {
          return;
        }
      }
      if (extraArgs.domAlert) {
        domAlert(text);
      }
      safe.uboLog(logPrefix, "Prevented:\n	", text);
      return true;
    };
    const installTraps = () => {
      proxyApplyFn("navigator.clipboard.writeText", async function(context) {
        const text = `${context.callArgs[0]}`;
        if (prevent(text)) {
          return;
        }
        return context.reflect();
      }, { skipToString: true });
      proxyApplyFn("document.execCommand", function(context) {
        var _a;
        const { callArgs } = context;
        if (callArgs[0] === "copy" || callArgs[0] === "cut") {
          const text = (_a = document.getSelection()) == null ? void 0 : _a.toString();
          if (prevent(text)) {
            return true;
          }
        }
        return context.reflect();
      }, { skipToString: true });
    };
    runAt(() => {
      self.document.addEventListener("mousemove", installTraps, {
        once: true,
        capture: true
      });
    }, "interactive");
  }
  registerScriptlet(preventClipboardWrite, {
    name: "prevent-clipboard-write.js",
    requiresTrust: true,
    dependencies: [
      proxyApplyFn,
      runAt,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-dialog.js
  function preventDialog(selector = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-dialog", selector);
    const prevent = () => {
      debouncer = void 0;
      const elems = document.querySelectorAll(`dialog${selector}`);
      for (const elem of elems) {
        if (typeof elem.close !== "function") {
          continue;
        }
        if (elem.open === false) {
          continue;
        }
        elem.close();
        safe.uboLog(logPrefix, "Closed");
      }
    };
    let debouncer;
    const observer = new MutationObserver(() => {
      if (debouncer !== void 0) {
        return;
      }
      debouncer = requestAnimationFrame(prevent);
    });
    observer.observe(document, {
      attributes: true,
      childList: true,
      subtree: true
    });
  }
  registerScriptlet(preventDialog, {
    name: "prevent-dialog.js",
    dependencies: [
      safeSelf
    ],
    world: "ISOLATED"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-fetch.js
  function preventFetchFn(trusted = false, propsToMatch = "", responseBody = "", responseType = "", ...varargs) {
    const safe = safeSelf();
    const setTimeout2 = self.setTimeout;
    const scriptletName = `${trusted ? "trusted-" : ""}prevent-fetch`;
    const logPrefix = safe.makeLogPrefix(
      scriptletName,
      propsToMatch,
      responseBody,
      responseType
    );
    const extraArgs = safe.parseVarargs(varargs);
    const propNeedles = parsePropertiesToMatchFn(propsToMatch, "url");
    const validResponseProps = {
      ok: [false, true],
      status: [403],
      statusText: ["", "Not Found"],
      type: ["basic", "cors", "default", "error", "opaque"]
    };
    const responseProps = {
      statusText: { value: "OK" }
    };
    const responseHeaders = {};
    if (/^\{.*\}$/.test(responseType)) {
      try {
        Object.entries(JSON.parse(responseType)).forEach(([p, v]) => {
          if (p === "headers" && trusted) {
            Object.assign(responseHeaders, v);
            return;
          }
          if (validResponseProps[p] === void 0) {
            return;
          }
          if (validResponseProps[p].includes(v) === false) {
            return;
          }
          responseProps[p] = { value: v };
        });
      } catch {
      }
    } else if (responseType !== "") {
      if (validResponseProps.type.includes(responseType)) {
        responseProps.type = { value: responseType };
      }
    }
    proxyApplyFn("fetch", function fetch(context) {
      const { callArgs } = context;
      const details = collateFetchArgumentsFn(...callArgs);
      if (safe.logLevel > 1 || propsToMatch === "" && responseBody === "") {
        const out = Array.from(Object.entries(details)).map((a) => `${a[0]}:${a[1]}`);
        safe.uboLog(logPrefix, `Called: ${out.join("\n")}`);
      }
      if (propsToMatch === "" && responseBody === "") {
        return context.reflect();
      }
      const matched = matchObjectPropertiesFn(propNeedles, details);
      if (matched === void 0 || matched.length === 0) {
        return context.reflect();
      }
      return Promise.resolve(generateContentFn(trusted, responseBody)).then((text) => {
        safe.uboLog(logPrefix, `Prevented with response "${text}"`);
        const headers = Object.assign({}, responseHeaders);
        if (headers["content-length"] === void 0) {
          headers["content-length"] = text.length;
        }
        const response = new Response(text, { headers });
        const props = Object.assign(
          { url: { value: details.url } },
          responseProps
        );
        safe.Object_defineProperties(response, props);
        if (extraArgs.throttle) {
          return new Promise((resolve) => {
            setTimeout2(() => {
              resolve(response);
            }, extraArgs.throttle);
          });
        }
        return response;
      });
    });
  }
  registerScriptlet(preventFetchFn, {
    name: "prevent-fetch.fn",
    dependencies: [
      collateFetchArgumentsFn,
      generateContentFn,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  function preventFetch(...args) {
    preventFetchFn(false, ...args);
  }
  registerScriptlet(preventFetch, {
    name: "prevent-fetch.js",
    aliases: [
      "no-fetch-if.js"
    ],
    dependencies: [
      preventFetchFn
    ]
  });
  function trustedPreventFetch(...args) {
    preventFetchFn(true, ...args);
  }
  registerScriptlet(trustedPreventFetch, {
    name: "trusted-prevent-fetch.js",
    requiresTrust: true,
    dependencies: [
      preventFetchFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-innerHTML.js
  function freezeElementProperty(property = "", selector = "", pattern = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("freeze-element-property", property, selector, pattern);
    const matcher = safe.initPattern(pattern, { canNegate: true });
    const owner = (() => {
      if (Object.hasOwn(HTMLScriptElement.prototype, property)) {
        return HTMLScriptElement.prototype;
      }
      if (Object.hasOwn(HTMLElement.prototype, property)) {
        return HTMLElement.prototype;
      }
      if (Object.hasOwn(Element.prototype, property)) {
        return Element.prototype;
      }
      if (Object.hasOwn(Node.prototype, property)) {
        return Node.prototype;
      }
      return null;
    })();
    if (owner === null) {
      return;
    }
    const current = safe.Object_getOwnPropertyDescriptor(owner, property);
    if (current === void 0) {
      return;
    }
    const shouldPreventSet = (elem, a) => {
      if (selector !== "") {
        if (typeof elem.matches !== "function") {
          return false;
        }
        if (elem.matches(selector) === false) {
          return false;
        }
      }
      return safe.testPattern(matcher, `${a}`);
    };
    Object.defineProperty(owner, property, {
      get: function() {
        return current.get ? current.get.call(this) : current.value;
      },
      set: function(a) {
        if (shouldPreventSet(this, a)) {
          safe.uboLog(logPrefix, "Assignment prevented");
        } else if (current.set) {
          current.set.call(this, a);
        }
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Assigned:
${a}`);
        }
        current.value = a;
      }
    });
  }
  registerScriptlet(freezeElementProperty, {
    name: "freeze-element-property.js",
    dependencies: [
      safeSelf
    ]
  });
  function preventInnerHTML(selector = "", pattern = "") {
    freezeElementProperty("innerHTML", selector, pattern);
  }
  registerScriptlet(preventInnerHTML, {
    name: "prevent-innerHTML.js",
    dependencies: [
      freezeElementProperty
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-navigation.js
  function preventNavigation(pattern = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-navigation", pattern);
    const needle = pattern === "location.href" ? self.location.href : pattern;
    const matcher = safe.initPattern(needle, { canNegate: true });
    self.navigation.addEventListener("navigate", (ev) => {
      if (ev.userInitiated) {
        return;
      }
      const { url } = ev.destination;
      if (pattern === "") {
        safe.uboLog(logPrefix, `Navigation to ${url}`);
        return;
      }
      if (safe.testPattern(matcher, url)) {
        ev.preventDefault();
        safe.uboLog(logPrefix, `Prevented navigation to ${url}`);
      }
    });
  }
  registerScriptlet(preventNavigation, {
    name: "prevent-navigation.js",
    dependencies: [
      safeSelf
    ],
    world: "ISOLATED"
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-settimeout.js
  var RangeParser = class {
    constructor(s) {
      this.not = s.charAt(0) === "!";
      if (this.not) {
        s = s.slice(1);
      }
      if (s === "") {
        return;
      }
      const pos = s.indexOf("-");
      if (pos !== 0) {
        this.min = this.max = parseInt(s, 10) || 0;
      }
      if (pos !== -1) {
        this.max = parseInt(s.slice(pos + 1), 10) || Number.MAX_SAFE_INTEGER;
      }
    }
    unbound() {
      return this.min === void 0 && this.max === void 0;
    }
    test(v) {
      const n = Math.min(Math.max(Number(v) || 0, 0), Number.MAX_SAFE_INTEGER);
      if (this.min === this.max) {
        return (this.min === void 0 || n === this.min) !== this.not;
      }
      if (this.min === void 0) {
        return n <= this.max !== this.not;
      }
      if (this.max === void 0) {
        return n >= this.min !== this.not;
      }
      return (n >= this.min && n <= this.max) !== this.not;
    }
  };
  registerScriptlet(RangeParser, {
    name: "range-parser.fn"
  });
  function preventSetTimeout(needleRaw = "", delayRaw = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-setTimeout", needleRaw, delayRaw);
    const needleNot = needleRaw.charAt(0) === "!";
    const reNeedle = safe.patternToRegex(needleNot ? needleRaw.slice(1) : needleRaw);
    const range = new RangeParser(delayRaw);
    proxyApplyFn("setTimeout", function(context) {
      const { callArgs } = context;
      const a = callArgs[0] instanceof Function ? safe.String(safe.Function_toString(callArgs[0])) : safe.String(callArgs[0]);
      const b = callArgs[1];
      if (needleRaw === "" && range.unbound()) {
        safe.uboLog(logPrefix, `Called:
${a}
${b}`);
        return context.reflect();
      }
      if (reNeedle.test(a) !== needleNot && range.test(b)) {
        callArgs[0] = function() {
        };
        safe.uboLog(logPrefix, `Prevented:
${a}
${b}`);
      }
      return context.reflect();
    });
  }
  registerScriptlet(preventSetTimeout, {
    name: "prevent-setTimeout.js",
    aliases: [
      "no-setTimeout-if.js",
      "nostif.js",
      "setTimeout-defuser.js"
    ],
    dependencies: [
      proxyApplyFn,
      RangeParser,
      safeSelf
    ]
  });
  function preventSetInterval(needleRaw = "", delayRaw = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-setInterval", needleRaw, delayRaw);
    const needleNot = needleRaw.charAt(0) === "!";
    const reNeedle = safe.patternToRegex(needleNot ? needleRaw.slice(1) : needleRaw);
    const range = new RangeParser(delayRaw);
    proxyApplyFn("setInterval", function(context) {
      const { callArgs } = context;
      const a = callArgs[0] instanceof Function ? safe.String(safe.Function_toString(callArgs[0])) : safe.String(callArgs[0]);
      const b = callArgs[1];
      if (needleRaw === "" && range.unbound()) {
        safe.uboLog(logPrefix, `Called:
${a}
${b}`);
        return context.reflect();
      }
      if (reNeedle.test(a) !== needleNot && range.test(b)) {
        callArgs[0] = function() {
        };
        safe.uboLog(logPrefix, `Prevented:
${a}
${b}`);
      }
      return context.reflect();
    });
  }
  registerScriptlet(preventSetInterval, {
    name: "prevent-setInterval.js",
    aliases: [
      "no-setInterval-if.js",
      "nosiif.js",
      "setInterval-defuser.js"
    ],
    dependencies: [
      proxyApplyFn,
      RangeParser,
      safeSelf
    ]
  });
  function preventRequestAnimationFrame(needleRaw = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-requestAnimationFrame", needleRaw);
    const needleNot = needleRaw.charAt(0) === "!";
    const reNeedle = safe.patternToRegex(needleNot ? needleRaw.slice(1) : needleRaw);
    proxyApplyFn("requestAnimationFrame", function(context) {
      const { callArgs } = context;
      const a = callArgs[0] instanceof Function ? safe.String(safe.Function_toString(callArgs[0])) : safe.String(callArgs[0]);
      if (needleRaw === "") {
        safe.uboLog(logPrefix, `Called:
${a}`);
      } else if (reNeedle.test(a) !== needleNot) {
        callArgs[0] = function() {
        };
        safe.uboLog(logPrefix, `Prevented:
${a}`);
      }
      return context.reflect();
    });
  }
  registerScriptlet(preventRequestAnimationFrame, {
    name: "prevent-requestAnimationFrame.js",
    aliases: [
      "no-requestAnimationFrame-if.js",
      "norafif.js"
    ],
    dependencies: [
      proxyApplyFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/parse-replace.js
  function parseReplaceFn(s) {
    if (s.charCodeAt(0) !== 47) {
      return;
    }
    const parser = new ArglistParser2("/");
    parser.nextArg(s, 1);
    let pattern = s.slice(parser.argBeg, parser.argEnd);
    if (parser.transform) {
      pattern = parser.normalizeArg(pattern);
    }
    if (pattern === "") {
      return;
    }
    parser.nextArg(s, parser.separatorEnd);
    let replacement = s.slice(parser.argBeg, parser.argEnd);
    if (parser.separatorEnd === parser.separatorBeg) {
      return;
    }
    if (parser.transform) {
      replacement = parser.normalizeArg(replacement);
    }
    const flags = s.slice(parser.separatorEnd);
    try {
      return { re: new RegExp(pattern, flags), replacement };
    } catch {
    }
  }
  registerScriptlet(parseReplaceFn, {
    name: "parse-replace.fn",
    dependencies: [
      ArglistParser2
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/set-constant.js
  function validateConstantFn(trusted, raw, extraArgs = {}) {
    const safe = safeSelf();
    let value;
    if (raw === "undefined") {
      value = void 0;
    } else if (raw === "false") {
      value = false;
    } else if (raw === "true") {
      value = true;
    } else if (raw === "null") {
      value = null;
    } else if (raw === "''" || raw === "") {
      value = "";
    } else if (raw === "[]" || raw === "emptyArr") {
      value = [];
    } else if (raw === "{}" || raw === "emptyObj") {
      value = {};
    } else if (raw === "noopFunc") {
      value = function() {
      };
    } else if (raw === "trueFunc") {
      value = function() {
        return true;
      };
    } else if (raw === "falseFunc") {
      value = function() {
        return false;
      };
    } else if (raw === "throwFunc") {
      value = function() {
        throw "";
      };
    } else if (/^-?\d+$/.test(raw)) {
      value = parseInt(raw);
      if (isNaN(raw)) {
        return;
      }
      if (Math.abs(raw) > 32767) {
        return;
      }
    } else if (trusted) {
      if (raw.startsWith("json:")) {
        try {
          value = safe.JSON_parse(raw.slice(5));
        } catch {
          return;
        }
      } else if (raw.startsWith("{") && raw.endsWith("}")) {
        try {
          value = safe.JSON_parse(raw).value;
        } catch {
          return;
        }
      }
    } else {
      return;
    }
    if (extraArgs.as !== void 0) {
      if (extraArgs.as === "function") {
        return () => value;
      } else if (extraArgs.as === "callback") {
        return () => () => value;
      } else if (extraArgs.as === "resolved") {
        return Promise.resolve(value);
      } else if (extraArgs.as === "rejected") {
        return Promise.reject(value);
      }
    }
    return value;
  }
  registerScriptlet(validateConstantFn, {
    name: "validate-constant.fn",
    dependencies: [
      safeSelf
    ]
  });
  function setConstantFn(trusted = false, chain = "", rawValue = "", ...varargs) {
    if (chain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("set-constant", chain, rawValue);
    const extraArgs = safe.parseVarargs(varargs);
    function setConstant2(chain2, rawValue2) {
      const trappedProp = (() => {
        const pos = chain2.lastIndexOf(".");
        if (pos === -1) {
          return chain2;
        }
        return chain2.slice(pos + 1);
      })();
      const cloakFunc = (fn) => {
        safe.Object_defineProperty(fn, "name", { value: trappedProp });
        return new Proxy(fn, {
          defineProperty(target, prop) {
            if (prop !== "toString") {
              return Reflect.defineProperty(...arguments);
            }
            return true;
          },
          deleteProperty(target, prop) {
            if (prop !== "toString") {
              return Reflect.deleteProperty(...arguments);
            }
            return true;
          },
          get(target, prop) {
            if (prop === "toString") {
              return function() {
                return `function ${trappedProp}() { [native code] }`;
              }.bind(null);
            }
            return Reflect.get(...arguments);
          }
        });
      };
      if (trappedProp === "") {
        return;
      }
      const thisScript = document.currentScript;
      let normalValue = validateConstantFn(trusted, rawValue2, extraArgs);
      if (rawValue2 === "noopFunc" || rawValue2 === "trueFunc" || rawValue2 === "falseFunc") {
        normalValue = cloakFunc(normalValue);
      }
      let aborted = false;
      const mustAbort = function(v) {
        if (trusted) {
          return false;
        }
        if (aborted) {
          return true;
        }
        aborted = v !== void 0 && v !== null && (normalValue !== void 0 && normalValue !== null) && typeof v !== typeof normalValue;
        if (aborted) {
          safe.uboLog(logPrefix, `Aborted because value set to ${v}`);
        }
        return aborted;
      };
      const trapProp = function(owner, prop, configurable, handler) {
        if (handler.init(configurable ? owner[prop] : normalValue) === false) {
          return;
        }
        const odesc = safe.Object_getOwnPropertyDescriptor(owner, prop);
        let prevGetter, prevSetter;
        if (odesc instanceof safe.Object) {
          owner[prop] = normalValue;
          if (odesc.get instanceof Function) {
            prevGetter = odesc.get;
          }
          if (odesc.set instanceof Function) {
            prevSetter = odesc.set;
          }
        }
        try {
          safe.Object_defineProperty(owner, prop, {
            configurable,
            get() {
              if (prevGetter !== void 0) {
                prevGetter();
              }
              return handler.getter();
            },
            set(a) {
              if (prevSetter !== void 0) {
                prevSetter(a);
              }
              handler.setter(a);
            }
          });
          safe.uboLog(logPrefix, "Trap installed");
        } catch (ex) {
          safe.uboErr(logPrefix, ex);
        }
      };
      const trapChain = function(owner, chain3) {
        const pos = chain3.indexOf(".");
        if (pos === -1) {
          trapProp(owner, chain3, false, {
            v: void 0,
            init: function(v2) {
              if (mustAbort(v2)) {
                return false;
              }
              this.v = v2;
              return true;
            },
            getter: function() {
              if (document.currentScript === thisScript) {
                return this.v;
              }
              safe.uboLog(logPrefix, "Property read");
              return normalValue;
            },
            setter: function(a) {
              if (mustAbort(a) === false) {
                return;
              }
              normalValue = a;
            }
          });
          return;
        }
        const prop = chain3.slice(0, pos);
        const v = owner[prop];
        chain3 = chain3.slice(pos + 1);
        if (v instanceof safe.Object || typeof v === "object" && v !== null) {
          trapChain(v, chain3);
          return;
        }
        trapProp(owner, prop, true, {
          v: void 0,
          init: function(v2) {
            this.v = v2;
            return true;
          },
          getter: function() {
            return this.v;
          },
          setter: function(a) {
            this.v = a;
            if (a instanceof safe.Object) {
              trapChain(a, chain3);
            }
          }
        });
      };
      trapChain(window, chain2);
    }
    runAt(() => {
      setConstant2(chain, rawValue);
    }, extraArgs.runAt);
  }
  registerScriptlet(setConstantFn, {
    name: "set-constant.fn",
    dependencies: [
      runAt,
      safeSelf,
      validateConstantFn
    ]
  });
  function setConstant(...args) {
    setConstantFn(false, ...args);
  }
  registerScriptlet(setConstant, {
    name: "set-constant.js",
    aliases: [
      "set.js"
    ],
    dependencies: [
      setConstantFn
    ]
  });
  function trustedSetConstant(...args) {
    setConstantFn(true, ...args);
  }
  registerScriptlet(trustedSetConstant, {
    name: "trusted-set-constant.js",
    requiresTrust: true,
    aliases: [
      "trusted-set.js"
    ],
    dependencies: [
      setConstantFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/replace-argument.js
  function trustedReplaceArgument(propChain = "", argposRaw = "", argraw = "", ...varargs) {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-replace-argument", propChain, argposRaw, argraw);
    const argoffset = parseInt(argposRaw, 10) || 0;
    const extraArgs = safe.parseVarargs(varargs);
    let replacer;
    if (argraw.startsWith("repl:/")) {
      const parsed = parseReplaceFn(argraw.slice(5));
      if (parsed === void 0) {
        return;
      }
      replacer = (arg) => `${arg}`.replace(replacer.re, replacer.replacement);
      Object.assign(replacer, parsed);
    } else if (argraw.startsWith("add:")) {
      const delta = parseFloat(argraw.slice(4));
      if (isNaN(delta)) {
        return;
      }
      replacer = (arg) => Number(arg) + delta;
    } else {
      const value = validateConstantFn(true, argraw, extraArgs);
      replacer = () => value;
    }
    const reCondition = extraArgs.condition ? safe.patternToRegex(`${extraArgs.condition}`) : /^/;
    const getArg = (context) => {
      if (argposRaw === "this") {
        return context.thisArg;
      }
      const { callArgs } = context;
      const argpos = argoffset >= 0 ? argoffset : callArgs.length - argoffset;
      if (argpos < 0 || argpos >= callArgs.length) {
        return;
      }
      context.private = { argpos };
      return callArgs[argpos];
    };
    const setArg = (context, value) => {
      if (argposRaw === "this") {
        if (value !== context.thisArg) {
          context.thisArg = value;
        }
      } else if (context.private) {
        context.callArgs[context.private.argpos] = value;
      }
    };
    proxyApplyFn(propChain, function(context) {
      if (argposRaw === "") {
        safe.uboLog(logPrefix, `Arguments:
${context.callArgs.join("\n")}`);
        return context.reflect();
      }
      const argBefore = getArg(context);
      if (extraArgs.condition !== void 0) {
        if (safe.RegExp_test(reCondition, argBefore) === false) {
          return context.reflect();
        }
      }
      const argAfter = replacer(argBefore);
      if (argAfter !== argBefore) {
        setArg(context, argAfter);
        safe.uboLog(logPrefix, `Replaced argument:
Before: ${JSON.stringify(argBefore)}
After: ${argAfter}`);
      }
      return context.reflect();
    });
  }
  registerScriptlet(trustedReplaceArgument, {
    name: "trusted-replace-argument.js",
    requiresTrust: true,
    dependencies: [
      parseReplaceFn,
      proxyApplyFn,
      safeSelf,
      validateConstantFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/spoof-css.js
  function spoofCSS(selector, ...args) {
    if (typeof selector !== "string") {
      return;
    }
    if (selector === "") {
      return;
    }
    const toCamelCase = (s) => s.replace(/-[a-z]/g, (s2) => s2.charAt(1).toUpperCase());
    const propToValueMap = /* @__PURE__ */ new Map();
    const privatePropToValueMap = /* @__PURE__ */ new Map();
    for (let i = 0; i < args.length; i += 2) {
      const prop = toCamelCase(args[i + 0]);
      if (prop === "") {
        break;
      }
      const value = args[i + 1];
      if (typeof value !== "string") {
        break;
      }
      if (prop.charCodeAt(0) === 95) {
        privatePropToValueMap.set(prop, value);
      } else {
        propToValueMap.set(prop, value);
      }
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("spoof-css", selector, ...args);
    const instanceProperties = ["cssText", "length", "parentRule"];
    const spoofStyle = (prop, real) => {
      const normalProp = toCamelCase(prop);
      const shouldSpoof = propToValueMap.has(normalProp);
      const value = shouldSpoof ? propToValueMap.get(normalProp) : real;
      if (shouldSpoof) {
        safe.uboLog(logPrefix, `Spoofing ${prop} to ${value}`);
      }
      return value;
    };
    const cloackFunc = (fn, thisArg, name) => {
      const trap = fn.bind(thisArg);
      Object.defineProperty(trap, "name", { value: name });
      Object.defineProperty(trap, "toString", {
        value: () => `function ${name}() { [native code] }`
      });
      return trap;
    };
    self.getComputedStyle = new Proxy(self.getComputedStyle, {
      apply: function(target, thisArg, args2) {
        if (privatePropToValueMap.has("_debug")) {
          debugger;
        }
        const style = Reflect.apply(target, thisArg, args2);
        const targetElements = new WeakSet(document.querySelectorAll(selector));
        if (targetElements.has(args2[0]) === false) {
          return style;
        }
        const proxiedStyle = new Proxy(style, {
          get(target2, prop) {
            if (typeof target2[prop] === "function") {
              if (prop === "getPropertyValue") {
                return cloackFunc(function getPropertyValue(prop2) {
                  return spoofStyle(prop2, target2[prop2]);
                }, target2, "getPropertyValue");
              }
              return cloackFunc(target2[prop], target2, prop);
            }
            if (instanceProperties.includes(prop)) {
              return Reflect.get(target2, prop);
            }
            return spoofStyle(prop, Reflect.get(target2, prop));
          },
          getOwnPropertyDescriptor(target2, prop) {
            if (propToValueMap.has(prop)) {
              return {
                configurable: true,
                enumerable: true,
                value: propToValueMap.get(prop),
                writable: true
              };
            }
            return Reflect.getOwnPropertyDescriptor(target2, prop);
          }
        });
        return proxiedStyle;
      },
      get(target, prop) {
        if (prop === "toString") {
          return target.toString.bind(target);
        }
        return Reflect.get(target, prop);
      }
    });
    Element.prototype.getBoundingClientRect = new Proxy(Element.prototype.getBoundingClientRect, {
      apply: function(target, thisArg, args2) {
        if (privatePropToValueMap.has("_debug")) {
          debugger;
        }
        const rect = Reflect.apply(target, thisArg, args2);
        const targetElements = new WeakSet(document.querySelectorAll(selector));
        if (targetElements.has(thisArg) === false) {
          return rect;
        }
        let { x, y, height, width } = rect;
        if (privatePropToValueMap.has("_rectx")) {
          x = parseFloat(privatePropToValueMap.get("_rectx"));
        }
        if (privatePropToValueMap.has("_recty")) {
          y = parseFloat(privatePropToValueMap.get("_recty"));
        }
        if (privatePropToValueMap.has("_rectw")) {
          width = parseFloat(privatePropToValueMap.get("_rectw"));
        } else if (propToValueMap.has("width")) {
          width = parseFloat(propToValueMap.get("width"));
        }
        if (privatePropToValueMap.has("_recth")) {
          height = parseFloat(privatePropToValueMap.get("_recth"));
        } else if (propToValueMap.has("height")) {
          height = parseFloat(propToValueMap.get("height"));
        }
        return new self.DOMRect(x, y, width, height);
      },
      get(target, prop) {
        if (prop === "toString") {
          return target.toString.bind(target);
        }
        return Reflect.get(target, prop);
      }
    });
  }
  registerScriptlet(spoofCSS, {
    name: "spoof-css.js",
    dependencies: [
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/prevent-xhr.js
  function modifyXhrResponseFn(propsToMatch = "", modifierFn = "") {
    if (typeof propsToMatch !== "string") {
      return;
    }
    const safe = safeSelf();
    if (modifyXhrResponseFn.xhrInstances === void 0) {
      modifyXhrResponseFn.xhrInstances = /* @__PURE__ */ new WeakMap();
    }
    const propNeedles = parsePropertiesToMatchFn(propsToMatch, "url");
    const NativeXMLHttpRequest = self.XMLHttpRequest;
    const TrappedXMLHttpRequest = class XMLHttpRequest extends NativeXMLHttpRequest {
      open(method, url, ...args) {
        const haystack = { method, url };
        if (propsToMatch === "") {
          safe.uboLog(`modifyXhrResponseFn() / Called: ${safe.JSON_stringify(haystack, null, 2)}`);
        } else if (matchObjectPropertiesFn(propNeedles, haystack)) {
          modifyXhrResponseFn.xhrInstances.set(this, modifierFn);
        }
        return super.open(method, url, ...args);
      }
      get response() {
        const modifierFn2 = modifyXhrResponseFn.xhrInstances.get(this);
        return modifierFn2 ? modifierFn2(this, super.response) : super.response;
      }
      get responseText() {
        const modifierFn2 = modifyXhrResponseFn.xhrInstances.get(this);
        return modifierFn2 ? modifierFn2(this, super.responseText) : super.responseText;
      }
      get responseXML() {
        const modifierFn2 = modifyXhrResponseFn.xhrInstances.get(this);
        return modifierFn2 ? modifierFn2(this, super.responseXML) : super.responseXML;
      }
    };
    proxyToStringFn(TrappedXMLHttpRequest.prototype.open, NativeXMLHttpRequest.prototype.open);
    proxyToStringFn(TrappedXMLHttpRequest, NativeXMLHttpRequest);
    self.XMLHttpRequest = TrappedXMLHttpRequest;
  }
  registerScriptlet(modifyXhrResponseFn, {
    name: "modify-xhr-response.fn",
    dependencies: [
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyToStringFn,
      safeSelf
    ]
  });
  function preventXhrFn(trusted = false, propsToMatch = "", directive = "") {
    if (typeof propsToMatch !== "string") {
      return;
    }
    const safe = safeSelf();
    const scriptletName = trusted ? "trusted-prevent-xhr" : "prevent-xhr";
    const logPrefix = safe.makeLogPrefix(scriptletName, propsToMatch, directive);
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    const propNeedles = parsePropertiesToMatchFn(propsToMatch, "url");
    const warOrigin = scriptletGlobals.warOrigin;
    const safeDispatchEvent = (xhr, type) => {
      try {
        xhr.dispatchEvent(new Event(type));
      } catch {
      }
    };
    proxyApplyFn("XMLHttpRequest.prototype.open", function(context) {
      const { thisArg, callArgs } = context;
      xhrInstances.delete(thisArg);
      const [method, url, ...args] = callArgs;
      if (warOrigin !== void 0 && url.startsWith(warOrigin)) {
        return context.reflect();
      }
      const haystack = { method, url };
      if (propsToMatch === "" && directive === "") {
        safe.uboLog(logPrefix, `Called: ${safe.JSON_stringify(haystack, null, 2)}`);
        return context.reflect();
      }
      if (matchObjectPropertiesFn(propNeedles, haystack)) {
        const xhrDetails = Object.assign(haystack, {
          xhr: thisArg,
          defer: args.length === 0 || !!args[0],
          directive,
          headers: {
            "date": "",
            "content-type": "",
            "content-length": ""
          },
          url: haystack.url,
          props: {
            response: { value: "" },
            responseText: { value: "" },
            responseXML: { value: null }
          }
        });
        xhrInstances.set(thisArg, xhrDetails);
      }
      return context.reflect();
    });
    proxyApplyFn("XMLHttpRequest.prototype.send", function(context) {
      const { thisArg } = context;
      const xhrDetails = xhrInstances.get(thisArg);
      if (xhrDetails === void 0) {
        return context.reflect();
      }
      xhrDetails.headers["date"] = (/* @__PURE__ */ new Date()).toUTCString();
      let xhrText = "";
      switch (thisArg.responseType) {
        case "arraybuffer":
          xhrDetails.props.response.value = new ArrayBuffer(0);
          xhrDetails.headers["content-type"] = "application/octet-stream";
          break;
        case "blob":
          xhrDetails.props.response.value = new Blob([]);
          xhrDetails.headers["content-type"] = "application/octet-stream";
          break;
        case "document": {
          const parser = new DOMParser();
          const doc = parser.parseFromString("", "text/html");
          xhrDetails.props.response.value = doc;
          xhrDetails.props.responseXML.value = doc;
          xhrDetails.headers["content-type"] = "text/html";
          break;
        }
        case "json":
          xhrDetails.props.response.value = {};
          xhrDetails.props.responseText.value = "{}";
          xhrDetails.headers["content-type"] = "application/json";
          break;
        default: {
          if (directive === "") {
            break;
          }
          xhrText = generateContentFn(trusted, xhrDetails.directive);
          if (xhrText instanceof Promise) {
            xhrText = xhrText.then((text) => {
              xhrDetails.props.response.value = text;
              xhrDetails.props.responseText.value = text;
            });
          } else {
            xhrDetails.props.response.value = xhrText;
            xhrDetails.props.responseText.value = xhrText;
          }
          xhrDetails.headers["content-type"] = "text/plain";
          break;
        }
      }
      if (xhrDetails.defer === false) {
        xhrDetails.headers["content-length"] = `${xhrDetails.props.response.value}`.length;
        Object.defineProperties(xhrDetails.xhr, {
          readyState: { value: 4 },
          responseURL: { value: xhrDetails.url },
          status: { value: 200 },
          statusText: { value: "OK" }
        });
        Object.defineProperties(xhrDetails.xhr, xhrDetails.props);
        return;
      }
      Promise.resolve(xhrText).then(() => xhrDetails).then((details) => {
        Object.defineProperties(details.xhr, {
          readyState: { value: 1, configurable: true },
          responseURL: { value: xhrDetails.url }
        });
        safeDispatchEvent(details.xhr, "readystatechange");
        return details;
      }).then((details) => {
        xhrDetails.headers["content-length"] = `${details.props.response.value}`.length;
        Object.defineProperties(details.xhr, {
          readyState: { value: 2, configurable: true },
          status: { value: 200 },
          statusText: { value: "OK" }
        });
        safeDispatchEvent(details.xhr, "readystatechange");
        return details;
      }).then((details) => {
        Object.defineProperties(details.xhr, {
          readyState: { value: 3, configurable: true }
        });
        Object.defineProperties(details.xhr, details.props);
        safeDispatchEvent(details.xhr, "readystatechange");
        return details;
      }).then((details) => {
        Object.defineProperties(details.xhr, {
          readyState: { value: 4 }
        });
        safeDispatchEvent(details.xhr, "readystatechange");
        safeDispatchEvent(details.xhr, "load");
        safeDispatchEvent(details.xhr, "loadend");
        safe.uboLog(logPrefix, `Prevented with response:
${details.xhr.response}`);
      });
    });
    proxyApplyFn("XMLHttpRequest.prototype.getResponseHeader", function(context) {
      const { thisArg } = context;
      const xhrDetails = xhrInstances.get(thisArg);
      if (xhrDetails === void 0 || thisArg.readyState < thisArg.HEADERS_RECEIVED) {
        return context.reflect();
      }
      const headerName = `${context.callArgs[0]}`;
      const value = xhrDetails.headers[headerName.toLowerCase()];
      if (value !== void 0 && value !== "") {
        return value;
      }
      return null;
    });
    proxyApplyFn("XMLHttpRequest.prototype.getAllResponseHeaders", function(context) {
      const { thisArg } = context;
      const xhrDetails = xhrInstances.get(thisArg);
      if (xhrDetails === void 0 || thisArg.readyState < thisArg.HEADERS_RECEIVED) {
        return context.reflect();
      }
      const out = [];
      for (const [name, value] of Object.entries(xhrDetails.headers)) {
        if (!value) {
          continue;
        }
        out.push(`${name}: ${value}`);
      }
      if (out.length !== 0) {
        out.push("");
      }
      return out.join("\r\n");
    });
  }
  registerScriptlet(preventXhrFn, {
    name: "prevent-xhr.fn",
    dependencies: [
      generateContentFn,
      matchObjectPropertiesFn,
      parsePropertiesToMatchFn,
      proxyApplyFn,
      safeSelf
    ]
  });
  function preventXhr(...args) {
    preventXhrFn(false, ...args);
  }
  registerScriptlet(preventXhr, {
    name: "prevent-xhr.js",
    aliases: [
      "no-xhr-if.js"
    ],
    dependencies: [
      preventXhrFn
    ]
  });
  function trustedPreventXhr(...args) {
    preventXhrFn(true, ...args);
  }
  registerScriptlet(trustedPreventXhr, {
    name: "trusted-prevent-xhr.js",
    dependencies: [
      preventXhrFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/vod.js
  function mpegdashPrune(selector = "", propsToMatch = "") {
    if (typeof selector !== "string") {
      return;
    }
    if (selector === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("mpegdash-prune", selector, propsToMatch);
    const queryAll = (xmlDoc, selector2) => {
      if (selector2.startsWith("xpath:") === false) {
        return Array.from(xmlDoc.querySelectorAll(selector2));
      }
      const xpr = xmlDoc.evaluate(
        selector2.slice(6),
        xmlDoc,
        null,
        XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,
        null
      );
      const out = [];
      for (let i = 0; i < xpr.snapshotLength; i++) {
        const node = xpr.snapshotItem(i);
        out.push(node);
      }
      return out;
    };
    const rePTparse = /^PT(\d+D)?(\d+H)?(\d+M)?([\d.]+S)?$/;
    const secondsPerDay = 24 * 60 * 60;
    const secondsPerHour = 60 * 60;
    const secondsPerMinute = 60;
    const secondsFromPT = (pt) => {
      const match = rePTparse.exec(pt);
      if (match === null) {
        return;
      }
      let seconds = 0;
      if (match[1]) {
        const d = parseFloat(match[1].slice(0, -1));
        if (isNaN(d)) {
          return;
        }
        seconds += d * secondsPerDay;
      }
      if (match[2]) {
        const h = parseFloat(match[2].slice(0, -1));
        if (isNaN(h)) {
          return;
        }
        seconds += h * secondsPerHour;
      }
      if (match[3]) {
        const m = parseFloat(match[3].slice(0, -1));
        if (isNaN(m)) {
          return;
        }
        seconds += m * secondsPerMinute;
      }
      if (match[4]) {
        const s = parseFloat(match[4].slice(0, -1));
        if (isNaN(s)) {
          return;
        }
        seconds += s;
      }
      return seconds;
    };
    const ptFromSeconds = (seconds) => {
      const parts = ["PT"];
      const d = Math.floor(seconds / secondsPerDay);
      if (d) {
        parts.push(`${d}D`);
        seconds -= d * secondsPerDay;
      }
      const h = Math.floor(seconds / secondsPerHour);
      if (h) {
        parts.push(`${h}H`);
        seconds -= h * secondsPerHour;
      }
      const m = Math.floor(seconds / secondsPerMinute);
      if (m) {
        parts.push(`${m}M`);
        seconds -= m * secondsPerMinute;
      }
      parts.push(`${seconds}S`);
      return parts.join("");
    };
    const fixTimeAttributes = (xmlDoc) => {
      try {
        const periods = queryAll(xmlDoc, "MPD > Period");
        if (periods.length === 0) {
          return;
        }
        let seconds = 0;
        for (const period of periods) {
          const startAttrBefore = period.getAttribute("start");
          const durAttr = period.getAttribute("duration");
          if (startAttrBefore === null || durAttr === null) {
            continue;
          }
          const startAttrAfter = ptFromSeconds(seconds);
          period.setAttribute("start", startAttrAfter);
          if (period.hasAttribute("id")) {
            const idAttr = period.getAttribute("id");
            period.setAttribute("id", idAttr.replace(startAttrBefore, startAttrAfter));
          }
          seconds += secondsFromPT(durAttr);
        }
        const mpds = queryAll(xmlDoc, "MPD[mediaPresentationDuration]");
        if (mpds.length !== 1) {
          return;
        }
        mpds[0].setAttribute("mediaPresentationDuration", ptFromSeconds(seconds));
      } catch {
      }
    };
    const pruneFromDoc = (xmlDoc) => {
      try {
        if (selector === "") {
          const serializer = new XMLSerializer();
          safe.uboLog(logPrefix, `Document is
	${serializer.serializeToString(xmlDoc)}`);
        }
        const items = queryAll(xmlDoc, selector);
        if (items.length === 0) {
          return xmlDoc;
        }
        safe.uboLog(logPrefix, `Patching ${items.length} items`);
        for (const item of items) {
          if (item.nodeType !== 1) {
            continue;
          }
          item.setAttribute("duration", "PT0S");
        }
        fixTimeAttributes(xmlDoc);
      } catch (ex) {
        safe.uboErr(logPrefix, `Error: ${ex}`);
      }
      return xmlDoc;
    };
    const pruneFromText = (text) => {
      if ((/^\s*</.test(text) && />\s*$/.test(text)) === false) {
        return text;
      }
      try {
        const xmlParser = new DOMParser();
        const xmlDoc = xmlParser.parseFromString(text, "text/xml");
        pruneFromDoc(xmlDoc);
        const serializer = new XMLSerializer();
        text = serializer.serializeToString(xmlDoc);
      } catch {
      }
      return text;
    };
    modifyXhrResponseFn(propsToMatch, (xhr, before) => {
      if (before instanceof XMLDocument) {
        return pruneFromDoc(before);
      }
      if (typeof before === "string") {
        return pruneFromText(before);
      }
      return before;
    });
  }
  registerScriptlet(mpegdashPrune, {
    name: "mpegdash-prune.js",
    dependencies: [
      modifyXhrResponseFn,
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/cookie.js
  function getSafeCookieValuesFn() {
    return [
      "accept",
      "reject",
      "accepted",
      "rejected",
      "notaccepted",
      "allow",
      "disallow",
      "deny",
      "allowed",
      "denied",
      "approved",
      "disapproved",
      "checked",
      "unchecked",
      "dismiss",
      "dismissed",
      "enable",
      "disable",
      "enabled",
      "disabled",
      "essential",
      "nonessential",
      "forbidden",
      "forever",
      "hide",
      "hidden",
      "necessary",
      "required",
      "ok",
      "on",
      "off",
      "true",
      "t",
      "false",
      "f",
      "yes",
      "y",
      "no",
      "n",
      "all",
      "none",
      "functional",
      "granted",
      "done",
      "decline",
      "declined",
      "closed",
      "next",
      "mandatory",
      "disagree",
      "agree",
      "set",
      "unset",
      "given"
    ];
  }
  registerScriptlet(getSafeCookieValuesFn, {
    name: "get-safe-cookie-values.fn"
  });
  function getAllCookiesFn() {
    const safe = safeSelf();
    return safe.String_split.call(document.cookie, /\s*;\s*/).map((s) => {
      const pos = s.indexOf("=");
      if (pos === 0) {
        return;
      }
      if (pos === -1) {
        return `${s.trim()}=`;
      }
      const key = s.slice(0, pos).trim();
      const value = s.slice(pos + 1).trim();
      return { key, value };
    }).filter((s) => s !== void 0);
  }
  registerScriptlet(getAllCookiesFn, {
    name: "get-all-cookies.fn",
    dependencies: [
      safeSelf
    ]
  });
  function getCookieFn(name = "") {
    const safe = safeSelf();
    for (const s of safe.String_split.call(document.cookie, /\s*;\s*/)) {
      const pos = s.indexOf("=");
      if (pos === -1) {
        continue;
      }
      if (s.slice(0, pos) !== name) {
        continue;
      }
      return s.slice(pos + 1).trim();
    }
  }
  registerScriptlet(getCookieFn, {
    name: "get-cookie.fn",
    dependencies: [
      safeSelf
    ]
  });
  function setCookieFn(trusted = false, name = "", value = "", expires = "", path = "", options = {}) {
    if (trusted === false && /[^!#$%&'*+\-.0-9A-Z[\]^_`a-z|~]/.test(name)) {
      name = encodeURIComponent(name);
    }
    if (/[^ -:<-[\]-~]/.test(value)) {
      value = encodeURIComponent(value);
    }
    const cookieBefore = getCookieFn(name);
    if (cookieBefore !== void 0 && options.dontOverwrite) {
      return;
    }
    if (cookieBefore === value && options.reload) {
      return;
    }
    const cookieParts = [name, "=", value];
    if (expires !== "") {
      cookieParts.push("; expires=", expires);
    }
    if (path === "") {
      path = "/";
    } else if (path === "none") {
      path = "";
    }
    if (path !== "" && path !== "/") {
      return;
    }
    if (path === "/") {
      cookieParts.push("; path=/");
    }
    if (trusted) {
      if (options.domain) {
        let domain = options.domain;
        if (/^\/.+\//.test(domain)) {
          const baseURL = new URL(document.baseURI);
          const reDomain = new RegExp(domain.slice(1, -1));
          const match = reDomain.exec(baseURL.hostname);
          domain = match ? match[0] : void 0;
        }
        if (domain) {
          cookieParts.push(`; domain=${domain}`);
        }
      }
      cookieParts.push("; Secure");
    } else if (/^__(Host|Secure)-/.test(name)) {
      cookieParts.push("; Secure");
    }
    try {
      document.cookie = cookieParts.join("");
    } catch {
    }
    const done = getCookieFn(name) === value;
    if (done && options.reload) {
      window.location.reload();
    }
    return done;
  }
  registerScriptlet(setCookieFn, {
    name: "set-cookie.fn",
    dependencies: [
      getCookieFn
    ]
  });
  function setCookie(name = "", value = "", path = "", ...varargs) {
    if (name === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("set-cookie", name, value, path);
    const normalized = value.toLowerCase();
    const match = /^("?)(.+)\1$/.exec(normalized);
    const unquoted = match && match[2] || normalized;
    const validValues = getSafeCookieValuesFn();
    if (validValues.includes(unquoted) === false) {
      if (/^-?\d+$/.test(unquoted) === false) {
        return;
      }
      const n = parseInt(value, 10) || 0;
      if (n < -32767 || n > 32767) {
        return;
      }
    }
    const done = setCookieFn(
      false,
      name,
      value,
      "",
      path,
      safe.parseVarargs(varargs)
    );
    if (done) {
      safe.uboLog(logPrefix, "Done");
    }
  }
  registerScriptlet(setCookie, {
    name: "set-cookie.js",
    world: "ISOLATED",
    dependencies: [
      getSafeCookieValuesFn,
      safeSelf,
      setCookieFn
    ]
  });
  function setCookieReload(name, value, path, ...args) {
    setCookie(name, value, path, "reload", "1", ...args);
  }
  registerScriptlet(setCookieReload, {
    name: "set-cookie-reload.js",
    world: "ISOLATED",
    dependencies: [
      setCookie
    ]
  });
  function trustedSetCookie(name = "", value = "", offsetExpiresSec = "", path = "", ...varargs) {
    if (name === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("set-cookie", name, value, path);
    const time = /* @__PURE__ */ new Date();
    if (value.includes("$now$")) {
      value = value.replaceAll("$now$", time.getTime());
    }
    if (value.includes("$currentDate$")) {
      value = value.replaceAll("$currentDate$", time.toUTCString());
    }
    if (value.includes("$currentISODate$")) {
      value = value.replaceAll("$currentISODate$", time.toISOString());
    }
    let expires = "";
    if (offsetExpiresSec !== "") {
      if (offsetExpiresSec === "1day") {
        time.setDate(time.getDate() + 1);
      } else if (offsetExpiresSec === "1year") {
        time.setFullYear(time.getFullYear() + 1);
      } else {
        if (/^\d+$/.test(offsetExpiresSec) === false) {
          return;
        }
        time.setSeconds(time.getSeconds() + parseInt(offsetExpiresSec, 10));
      }
      expires = time.toUTCString();
    }
    const done = setCookieFn(
      true,
      name,
      value,
      expires,
      path,
      safe.parseVarargs(varargs)
    );
    if (done) {
      safe.uboLog(logPrefix, "Done");
    }
  }
  registerScriptlet(trustedSetCookie, {
    name: "trusted-set-cookie.js",
    requiresTrust: true,
    world: "ISOLATED",
    dependencies: [
      safeSelf,
      setCookieFn
    ]
  });
  function trustedSetCookieReload(name, value, offsetExpiresSec, path, ...args) {
    trustedSetCookie(name, value, offsetExpiresSec, path, "reload", "1", ...args);
  }
  registerScriptlet(trustedSetCookieReload, {
    name: "trusted-set-cookie-reload.js",
    requiresTrust: true,
    world: "ISOLATED",
    dependencies: [
      trustedSetCookie
    ]
  });
  function removeCookie(needle = "", ...varargs) {
    if (typeof needle !== "string") {
      return;
    }
    const safe = safeSelf();
    const reName = safe.patternToRegex(needle);
    const extraArgs = safe.parseVarargs(varargs);
    const throttle = (fn, ms = 500) => {
      if (throttle.timer !== void 0) {
        return;
      }
      throttle.timer = setTimeout(() => {
        throttle.timer = void 0;
        fn();
      }, ms);
    };
    const baseURL = new URL(document.baseURI);
    let targetDomain = extraArgs.domain;
    if (targetDomain && /^\/.+\//.test(targetDomain)) {
      const reDomain = new RegExp(targetDomain.slice(1, -1));
      const match = reDomain.exec(baseURL.hostname);
      targetDomain = match ? match[0] : void 0;
    }
    const remove = () => {
      safe.String_split.call(document.cookie, ";").forEach((cookieStr) => {
        const pos = cookieStr.indexOf("=");
        if (pos === -1) {
          return;
        }
        const cookieName = cookieStr.slice(0, pos).trim();
        if (reName.test(cookieName) === false) {
          return;
        }
        const part1 = cookieName + "=";
        const part2a = `; domain=${baseURL.hostname}`;
        const part2b = `; domain=.${baseURL.hostname}`;
        let part2c, part2d;
        if (targetDomain) {
          part2c = `; domain=${targetDomain}`;
          part2d = `; domain=.${targetDomain}`;
        } else if (document.domain) {
          const domain = document.domain;
          if (domain !== baseURL.hostname) {
            part2c = `; domain=.${domain}`;
          }
          if (domain.startsWith("www.")) {
            part2d = `; domain=${domain.replace("www", "")}`;
          }
        }
        const part3 = "; path=/";
        const part4 = "; Max-Age=-1000; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        document.cookie = part1 + part4;
        document.cookie = part1 + part2a + part4;
        document.cookie = part1 + part2b + part4;
        document.cookie = part1 + part3 + part4;
        document.cookie = part1 + part2a + part3 + part4;
        document.cookie = part1 + part2b + part3 + part4;
        if (part2c !== void 0) {
          document.cookie = part1 + part2c + part3 + part4;
        }
        if (part2d !== void 0) {
          document.cookie = part1 + part2d + part3 + part4;
        }
      });
    };
    remove();
    window.addEventListener("beforeunload", remove);
    if (typeof extraArgs.when !== "string") {
      return;
    }
    const supportedEventTypes = ["scroll", "keydown"];
    const eventTypes = safe.String_split.call(extraArgs.when, /\s/);
    for (const type of eventTypes) {
      if (supportedEventTypes.includes(type) === false) {
        continue;
      }
      document.addEventListener(type, () => {
        throttle(remove);
      }, { passive: true });
    }
  }
  registerScriptlet(removeCookie, {
    name: "remove-cookie.js",
    aliases: [
      "cookie-remover.js"
    ],
    world: "ISOLATED",
    dependencies: [
      safeSelf
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/localstorage.js
  function getAllLocalStorageFn(which = "localStorage") {
    const storage = self[which];
    const out = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      const value = storage.getItem(key);
      return { key, value };
    }
    return out;
  }
  registerScriptlet(getAllLocalStorageFn, {
    name: "get-all-local-storage.fn"
  });
  function setLocalStorageItemFn(which = "local", trusted = false, key = "", value = "", options = {}) {
    if (key === "") {
      return;
    }
    if (value === "emptyArr") {
      value = "[]";
    } else if (value === "emptyObj") {
      value = "{}";
    }
    const trustedValues = [
      "",
      "undefined",
      "null",
      "{}",
      "[]",
      '""',
      "$remove$",
      ...getSafeCookieValuesFn()
    ];
    if (trusted) {
      if (value.includes("$now$")) {
        value = value.replaceAll("$now$", Date.now());
      }
      if (value.includes("$currentDate$")) {
        value = value.replaceAll("$currentDate$", `${Date()}`);
      }
      if (value.includes("$currentISODate$")) {
        value = value.replaceAll("$currentISODate$", (/* @__PURE__ */ new Date()).toISOString());
      }
    } else {
      const normalized = value.toLowerCase();
      const match = /^("?)(.+)\1$/.exec(normalized);
      const unquoted = match && match[2] || normalized;
      if (trustedValues.includes(unquoted) === false) {
        if (/^-?\d+$/.test(unquoted) === false) {
          return;
        }
        const n = parseInt(unquoted, 10) || 0;
        if (n < -32767 || n > 32767) {
          return;
        }
      }
    }
    let modified = false;
    try {
      const storage = self[`${which}Storage`];
      if (value === "$remove$") {
        const safe = safeSelf();
        const pattern = safe.patternToRegex(key, void 0, true);
        const toRemove = [];
        for (let i = 0, n = storage.length; i < n; i++) {
          const key2 = storage.key(i);
          if (pattern.test(key2)) {
            toRemove.push(key2);
          }
        }
        modified = toRemove.length !== 0;
        for (const key2 of toRemove) {
          storage.removeItem(key2);
        }
      } else {
        const before = storage.getItem(key);
        const after = `${value}`;
        modified = after !== before;
        if (modified) {
          storage.setItem(key, after);
        }
      }
    } catch {
    }
    if (modified && typeof options.reload === "number") {
      setTimeout(() => {
        window.location.reload();
      }, options.reload);
    }
  }
  registerScriptlet(setLocalStorageItemFn, {
    name: "set-local-storage-item.fn",
    dependencies: [
      getSafeCookieValuesFn,
      safeSelf
    ]
  });
  function setLocalStorageItem(key = "", value = "", ...varargs) {
    const safe = safeSelf();
    const options = safe.parseVarargs(varargs);
    setLocalStorageItemFn("local", false, key, value, options);
  }
  registerScriptlet(setLocalStorageItem, {
    name: "set-local-storage-item.js",
    world: "ISOLATED",
    dependencies: [
      safeSelf,
      setLocalStorageItemFn
    ]
  });
  function setSessionStorageItem(key = "", value = "", ...varargs) {
    const safe = safeSelf();
    const options = safe.parseVarargs(varargs);
    setLocalStorageItemFn("session", false, key, value, options);
  }
  registerScriptlet(setSessionStorageItem, {
    name: "set-session-storage-item.js",
    world: "ISOLATED",
    dependencies: [
      safeSelf,
      setLocalStorageItemFn
    ]
  });
  function trustedSetLocalStorageItem(key = "", value = "", ...varargs) {
    const safe = safeSelf();
    const options = safe.parseVarargs(varargs);
    setLocalStorageItemFn("local", true, key, value, options);
  }
  registerScriptlet(trustedSetLocalStorageItem, {
    name: "trusted-set-local-storage-item.js",
    requiresTrust: true,
    world: "ISOLATED",
    dependencies: [
      safeSelf,
      setLocalStorageItemFn
    ]
  });
  function trustedSetSessionStorageItem(key = "", value = "", ...varargs) {
    const safe = safeSelf();
    const options = safe.parseVarargs(varargs);
    setLocalStorageItemFn("session", true, key, value, options);
  }
  registerScriptlet(trustedSetSessionStorageItem, {
    name: "trusted-set-session-storage-item.js",
    requiresTrust: true,
    world: "ISOLATED",
    dependencies: [
      safeSelf,
      setLocalStorageItemFn
    ]
  });

  // ../../../../../../tmp/ublock-src-1.77.4/src/js/resources/scriptlets.js
  var builtinScriptlets = registeredScriptlets;
  builtinScriptlets.push({
    name: "replace-node-text.fn",
    fn: replaceNodeTextFn,
    dependencies: [
      "get-random-token.fn",
      "run-at.fn",
      "safe-self.fn"
    ]
  });
  function replaceNodeTextFn(nodeName = "", pattern = "", replacement = "", ...varargs) {
    var _a;
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("replace-node-text.fn", ...Array.from(arguments));
    const reNodeName = safe.patternToRegex(nodeName, "i", true);
    const rePattern = safe.patternToRegex(pattern, "gms");
    const extraArgs = safe.parseVarargs(varargs);
    const reIncludes = extraArgs.includes || extraArgs.condition ? safe.patternToRegex(extraArgs.includes || extraArgs.condition, "ms") : null;
    const reExcludes = extraArgs.excludes ? safe.patternToRegex(extraArgs.excludes, "ms") : null;
    const textContentFactory = (() => {
      const out = { createScript: (s) => s };
      const { trustedTypes: tt } = self;
      if (tt instanceof Object) {
        if (typeof tt.getPropertyType === "function") {
          if (tt.getPropertyType("script", "textContent") === "TrustedScript") {
            return tt.createPolicy(getRandomTokenFn(), out);
          }
        }
      }
      return out;
    })();
    let sedCount = (_a = extraArgs.sedCount) != null ? _a : Number.MAX_SAFE_INTEGER;
    const handleNode = (node) => {
      const before = node.textContent;
      if (reIncludes) {
        reIncludes.lastIndex = 0;
        if (safe.RegExp_test(reIncludes, before) === false) {
          return;
        }
      }
      if (reExcludes) {
        reExcludes.lastIndex = 0;
        if (safe.RegExp_test(reExcludes, before)) {
          return;
        }
      }
      rePattern.lastIndex = 0;
      if (safe.RegExp_test(rePattern, before) === false) {
        return;
      }
      rePattern.lastIndex = 0;
      const after = pattern !== "" ? before.replace(rePattern, replacement) : replacement;
      node.textContent = node.nodeName === "SCRIPT" ? textContentFactory.createScript(after) : after;
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, `Text before:
${before.trim()}`);
      }
      safe.uboLog(logPrefix, `Text after:
${after.trim()}`);
      sedCount -= 1;
    };
    const handleTree = (root) => {
      const treeWalker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
      );
      const { currentScript } = document;
      let count = 0;
      for (; ; ) {
        const node = treeWalker.nextNode();
        if (node === null) {
          break;
        }
        count += 1;
        if (node === currentScript) {
          continue;
        }
        if (reNodeName.test(node.nodeName)) {
          handleNode(node);
        } else if (node.nodeName === "TEMPLATE") {
          count += handleTree(node.content);
        } else {
          continue;
        }
        if (sedCount === 0) {
          break;
        }
      }
      return count;
    };
    if (document.documentElement) {
      const count = handleTree(document.documentElement);
      safe.uboLog(logPrefix, `${count} nodes present before installing mutation observer`);
    }
    const stay = Boolean(extraArgs.stay);
    if (sedCount === 0 && stay === false) {
      return;
    }
    const stop = (takeRecord = true) => {
      const mutations = takeRecord ? observer.takeRecords() : [];
      observer.disconnect();
      handleMutations(mutations);
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, "Quitting");
      }
    };
    const handleMutations = (mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (reNodeName.test(node.nodeName)) {
            handleNode(node);
          } else if (node.nodeName === "TEMPLATE") {
            handleTree(node.content);
          } else {
            continue;
          }
          if (sedCount === 0) {
            return stop(false);
          }
        }
      }
    };
    const observer = new MutationObserver(handleMutations);
    observer.observe(document, { childList: true, subtree: true });
    if (stay) {
      return;
    }
    runAt(() => {
      var _a2;
      const quitAfter = (_a2 = extraArgs.quitAfter) != null ? _a2 : 0;
      if (quitAfter === 0) {
        return stop();
      }
      setTimeout(() => {
        stop();
      }, quitAfter);
    }, "interactive");
  }
  builtinScriptlets.push({
    name: "replace-fetch-response.fn",
    fn: replaceFetchResponseFn,
    dependencies: [
      "collate-fetch-arguments.fn",
      "match-object-properties.fn",
      "parse-properties-to-match.fn",
      "safe-self.fn"
    ]
  });
  function replaceFetchResponseFn(trusted = false, pattern = "", replacement = "", propsToMatch = "", ...varargs) {
    if (trusted !== true) {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("replace-fetch-response", pattern, replacement, propsToMatch);
    if (pattern === "*") {
      pattern = ".*";
    }
    const rePattern = safe.patternToRegex(pattern);
    const propNeedles = parsePropertiesToMatchFn(propsToMatch, "url");
    const extraArgs = safe.parseVarargs(varargs);
    const reIncludes = extraArgs.includes ? safe.patternToRegex(extraArgs.includes) : null;
    self.fetch = new Proxy(self.fetch, {
      apply: function(target, thisArg, args) {
        const fetchPromise = Reflect.apply(target, thisArg, args);
        if (pattern === "") {
          return fetchPromise;
        }
        if (propNeedles.size !== 0) {
          const props = collateFetchArgumentsFn(...args);
          const matched = matchObjectPropertiesFn(propNeedles, props);
          if (matched === void 0) {
            return fetchPromise;
          }
          if (safe.logLevel > 1) {
            safe.uboLog(logPrefix, `Matched "propsToMatch":
	${matched.join("\n	")}`);
          }
        }
        return fetchPromise.then((responseBefore) => {
          const response = responseBefore.clone();
          return response.text().then((textBefore) => {
            if (reIncludes && reIncludes.test(textBefore) === false) {
              return responseBefore;
            }
            const textAfter = textBefore.replace(rePattern, replacement);
            if (textAfter === textBefore) {
              return responseBefore;
            }
            safe.uboLog(logPrefix, "Replaced");
            const responseAfter = new Response(textAfter, {
              status: responseBefore.status,
              statusText: responseBefore.statusText,
              headers: responseBefore.headers
            });
            Object.defineProperties(responseAfter, {
              ok: { value: responseBefore.ok },
              redirected: { value: responseBefore.redirected },
              type: { value: responseBefore.type },
              url: { value: responseBefore.url }
            });
            return responseAfter;
          }).catch((reason) => {
            safe.uboErr(logPrefix, reason);
            return responseBefore;
          });
        }).catch((reason) => {
          safe.uboErr(logPrefix, reason);
          return fetchPromise;
        });
      }
    });
  }
  builtinScriptlets.push({
    name: "abort-on-property-read.js",
    aliases: [
      "aopr.js"
    ],
    fn: abortOnPropertyRead,
    dependencies: [
      "get-exception-token.fn",
      "safe-self.fn"
    ]
  });
  function abortOnPropertyRead(chain = "") {
    if (typeof chain !== "string") {
      return;
    }
    if (chain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("abort-on-property-read", chain);
    const exceptionToken = getExceptionTokenFn();
    const abort = function() {
      safe.uboLog(logPrefix, "Aborted");
      throw new ReferenceError(exceptionToken);
    };
    const makeProxy = function(owner2, chain2) {
      const pos = chain2.indexOf(".");
      if (pos === -1) {
        const desc2 = Object.getOwnPropertyDescriptor(owner2, chain2);
        if (!desc2 || desc2.get !== abort) {
          Object.defineProperty(owner2, chain2, {
            get: abort,
            set: function() {
            }
          });
        }
        return;
      }
      const prop = chain2.slice(0, pos);
      let v = owner2[prop];
      chain2 = chain2.slice(pos + 1);
      if (v) {
        makeProxy(v, chain2);
        return;
      }
      const desc = Object.getOwnPropertyDescriptor(owner2, prop);
      if (desc && desc.set !== void 0) {
        return;
      }
      Object.defineProperty(owner2, prop, {
        get: function() {
          return v;
        },
        set: function(a) {
          v = a;
          if (a instanceof Object) {
            makeProxy(a, chain2);
          }
        }
      });
    };
    const owner = window;
    makeProxy(owner, chain);
  }
  builtinScriptlets.push({
    name: "abort-on-property-write.js",
    aliases: [
      "aopw.js"
    ],
    fn: abortOnPropertyWrite,
    dependencies: [
      "get-exception-token.fn",
      "safe-self.fn"
    ]
  });
  function abortOnPropertyWrite(prop = "") {
    if (typeof prop !== "string") {
      return;
    }
    if (prop === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("abort-on-property-write", prop);
    const exceptionToken = getExceptionTokenFn();
    let owner = window;
    for (; ; ) {
      const pos = prop.indexOf(".");
      if (pos === -1) {
        break;
      }
      owner = owner[prop.slice(0, pos)];
      if (owner instanceof Object === false) {
        return;
      }
      prop = prop.slice(pos + 1);
    }
    delete owner[prop];
    Object.defineProperty(owner, prop, {
      set: function() {
        safe.uboLog(logPrefix, "Aborted");
        throw new ReferenceError(exceptionToken);
      }
    });
  }
  builtinScriptlets.push({
    name: "adjust-setInterval.js",
    aliases: [
      "nano-setInterval-booster.js",
      "nano-sib.js"
    ],
    fn: adjustSetInterval,
    dependencies: [
      "safe-self.fn"
    ]
  });
  function adjustSetInterval(needleArg = "", delayArg = "", boostArg = "") {
    if (typeof needleArg !== "string") {
      return;
    }
    const safe = safeSelf();
    const reNeedle = safe.patternToRegex(needleArg);
    let delay = delayArg !== "*" ? parseInt(delayArg, 10) : -1;
    if (isNaN(delay) || isFinite(delay) === false) {
      delay = 1e3;
    }
    let boost = parseFloat(boostArg);
    boost = isNaN(boost) === false && isFinite(boost) ? Math.min(Math.max(boost, 1e-3), 50) : 0.05;
    self.setInterval = new Proxy(self.setInterval, {
      apply: function(target, thisArg, args) {
        const [a, b] = args;
        if ((delay === -1 || b === delay) && reNeedle.test(a.toString())) {
          args[1] = b * boost;
        }
        return target.apply(thisArg, args);
      }
    });
  }
  builtinScriptlets.push({
    name: "adjust-setTimeout.js",
    aliases: [
      "nano-setTimeout-booster.js",
      "nano-stb.js"
    ],
    fn: adjustSetTimeout,
    dependencies: [
      "safe-self.fn"
    ]
  });
  function adjustSetTimeout(needleArg = "", delayArg = "", boostArg = "") {
    if (typeof needleArg !== "string") {
      return;
    }
    const safe = safeSelf();
    const reNeedle = safe.patternToRegex(needleArg);
    let delay = delayArg !== "*" ? parseInt(delayArg, 10) : -1;
    if (isNaN(delay) || isFinite(delay) === false) {
      delay = 1e3;
    }
    let boost = parseFloat(boostArg);
    boost = isNaN(boost) === false && isFinite(boost) ? Math.min(Math.max(boost, 1e-3), 50) : 0.05;
    self.setTimeout = new Proxy(self.setTimeout, {
      apply: function(target, thisArg, args) {
        const [a, b] = args;
        if ((delay === -1 || b === delay) && reNeedle.test(a.toString())) {
          args[1] = b * boost;
        }
        return target.apply(thisArg, args);
      }
    });
  }
  builtinScriptlets.push({
    name: "prevent-refresh.js",
    aliases: [
      "refresh-defuser.js"
    ],
    fn: preventRefresh,
    world: "ISOLATED",
    dependencies: [
      "safe-self.fn"
    ]
  });
  function preventRefresh(delay = "") {
    if (typeof delay !== "string") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("prevent-refresh", delay);
    const stop = (content) => {
      window.stop();
      safe.uboLog(logPrefix, `Prevented "${content}"`);
    };
    const defuse = () => {
      const meta = document.querySelector('meta[http-equiv="refresh" i][content]');
      if (meta === null) {
        return;
      }
      const content = meta.getAttribute("content") || "";
      const ms = delay === "" ? Math.max(parseFloat(content) || 0, 0) * 500 : 0;
      if (ms === 0) {
        stop(content);
      } else {
        setTimeout(() => {
          stop(content);
        }, ms);
      }
    };
    self.addEventListener("load", defuse, { capture: true, once: true });
  }
  builtinScriptlets.push({
    name: "remove-class.js",
    aliases: [
      "rc.js"
    ],
    fn: removeClass,
    world: "ISOLATED",
    dependencies: [
      "on-idle.fn",
      "run-at.fn",
      "safe-self.fn"
    ]
  });
  function removeClass(rawToken = "", rawSelector = "", behavior = "") {
    if (typeof rawToken !== "string") {
      return;
    }
    if (rawToken === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("remove-class", rawToken, rawSelector, behavior);
    const tokens = safe.String_split.call(rawToken, /\s*\|\s*/);
    const selector = tokens.map((a) => `${rawSelector}.${CSS.escape(a)}`).join(",");
    if (safe.logLevel > 1) {
      safe.uboLog(logPrefix, `Target selector:
	${selector}`);
    }
    const mustStay = /\bstay\b/.test(behavior);
    let timer;
    const rmclass = () => {
      timer = void 0;
      try {
        const nodes = document.querySelectorAll(selector);
        for (const node of nodes) {
          node.classList.remove(...tokens);
          safe.uboLog(logPrefix, "Removed class(es)");
        }
      } catch {
      }
      if (mustStay) {
        return;
      }
      if (document.readyState !== "complete") {
        return;
      }
      observer.disconnect();
    };
    const mutationHandler = (mutations) => {
      if (timer !== void 0) {
        return;
      }
      let skip = true;
      for (let i = 0; i < mutations.length && skip; i++) {
        const { type, addedNodes, removedNodes } = mutations[i];
        if (type === "attributes") {
          skip = false;
        }
        for (let j = 0; j < addedNodes.length && skip; j++) {
          if (addedNodes[j].nodeType === 1) {
            skip = false;
            break;
          }
        }
        for (let j = 0; j < removedNodes.length && skip; j++) {
          if (removedNodes[j].nodeType === 1) {
            skip = false;
            break;
          }
        }
      }
      if (skip) {
        return;
      }
      timer = onIdleFn(rmclass, { timeout: 67 });
    };
    const observer = new MutationObserver(mutationHandler);
    const start = () => {
      rmclass();
      observer.observe(document, {
        attributes: true,
        attributeFilter: ["class"],
        childList: true,
        subtree: true
      });
    };
    runAt(() => {
      start();
    }, /\bcomplete\b/.test(behavior) ? "idle" : "loading");
  }
  builtinScriptlets.push({
    name: "webrtc-if.js",
    fn: webrtcIf,
    dependencies: [
      "safe-self.fn"
    ]
  });
  function webrtcIf(good = "") {
    if (typeof good !== "string") {
      return;
    }
    const safe = safeSelf();
    const reGood = safe.patternToRegex(good);
    const rtcName = window.RTCPeerConnection ? "RTCPeerConnection" : window.webkitRTCPeerConnection ? "webkitRTCPeerConnection" : "";
    if (rtcName === "") {
      return;
    }
    const log = console.log.bind(console);
    const neuteredPeerConnections = /* @__PURE__ */ new WeakSet();
    const isGoodConfig = function(instance, config) {
      if (neuteredPeerConnections.has(instance)) {
        return false;
      }
      if (config instanceof Object === false) {
        return true;
      }
      if (Array.isArray(config.iceServers) === false) {
        return true;
      }
      for (const server of config.iceServers) {
        const urls = typeof server.urls === "string" ? [server.urls] : server.urls;
        if (Array.isArray(urls)) {
          for (const url of urls) {
            if (reGood.test(url)) {
              return true;
            }
          }
        }
        if (typeof server.username === "string") {
          if (reGood.test(server.username)) {
            return true;
          }
        }
        if (typeof server.credential === "string") {
          if (reGood.test(server.credential)) {
            return true;
          }
        }
      }
      neuteredPeerConnections.add(instance);
      return false;
    };
    const peerConnectionCtor = window[rtcName];
    const peerConnectionProto = peerConnectionCtor.prototype;
    peerConnectionProto.createDataChannel = new Proxy(peerConnectionProto.createDataChannel, {
      apply: function(target, thisArg, args) {
        if (isGoodConfig(target, args[1]) === false) {
          log("uBO:", args[1]);
          return Reflect.apply(target, thisArg, args.slice(0, 1));
        }
        return Reflect.apply(target, thisArg, args);
      }
    });
    window[rtcName] = new Proxy(peerConnectionCtor, {
      construct: function(target, args) {
        if (isGoodConfig(target, args[0]) === false) {
          log("uBO:", args[0]);
          return Reflect.construct(target);
        }
        return Reflect.construct(target, args);
      }
    });
  }
  builtinScriptlets.push({
    name: "prevent-window-open.js",
    aliases: [
      "nowoif.js",
      "no-window-open-if.js",
      "window.open-defuser.js"
    ],
    fn: noWindowOpenIf,
    dependencies: [
      "proxy-apply.fn",
      "safe-self.fn"
    ]
  });
  function noWindowOpenIf(pattern = "", delay = "", decoy = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("no-window-open-if", pattern, delay, decoy);
    const targetMatchResult = pattern.startsWith("!") === false;
    if (targetMatchResult === false) {
      pattern = pattern.slice(1);
    }
    const rePattern = safe.patternToRegex(pattern);
    const autoRemoveAfter = (parseFloat(delay) || 0) * 1e3;
    const setTimeout2 = self.setTimeout;
    const createDecoy = function(tag, urlProp, url) {
      const decoyElem = document.createElement(tag);
      decoyElem[urlProp] = url;
      decoyElem.style.setProperty("height", "1px", "important");
      decoyElem.style.setProperty("position", "fixed", "important");
      decoyElem.style.setProperty("top", "-1px", "important");
      decoyElem.style.setProperty("width", "1px", "important");
      document.body.appendChild(decoyElem);
      setTimeout2(() => {
        decoyElem.remove();
      }, autoRemoveAfter);
      return decoyElem;
    };
    const noopFunc = function() {
    };
    proxyApplyFn("open", function open(context) {
      if (pattern === "debug" && safe.logLevel !== 0) {
        debugger;
        return context.reflect();
      }
      const { callArgs } = context;
      const haystack = callArgs.join(" ");
      if (rePattern.test(haystack) !== targetMatchResult) {
        if (safe.logLevel > 1) {
          safe.uboLog(logPrefix, `Allowed (${callArgs.join(", ")})`);
        }
        return context.reflect();
      }
      safe.uboLog(logPrefix, `Prevented (${callArgs.join(", ")})`);
      if (delay === "") {
        return null;
      }
      if (decoy === "blank") {
        callArgs[0] = "about:blank";
        const r = context.reflect();
        setTimeout2(() => {
          r.close();
        }, autoRemoveAfter);
        return r;
      }
      const decoyElem = decoy === "obj" ? createDecoy("object", "data", ...callArgs) : createDecoy("iframe", "src", ...callArgs);
      let popup = decoyElem.contentWindow;
      if (typeof popup === "object" && popup !== null) {
        Object.defineProperty(popup, "closed", { value: false });
      } else {
        popup = new Proxy(self, {
          get: function(target, prop, ...args) {
            if (prop === "closed") {
              return false;
            }
            const r = Reflect.get(target, prop, ...args);
            if (typeof r === "function") {
              return noopFunc;
            }
            return r;
          },
          set: function(...args) {
            return Reflect.set(...args);
          }
        });
      }
      if (safe.logLevel !== 0) {
        popup = new Proxy(popup, {
          get: function(target, prop, ...args) {
            const r = Reflect.get(target, prop, ...args);
            safe.uboLog(logPrefix, `popup / get ${prop} === ${r}`);
            if (typeof r === "function") {
              return (...args2) => {
                return r.call(target, ...args2);
              };
            }
            return r;
          },
          set: function(target, prop, value, ...args) {
            safe.uboLog(logPrefix, `popup / set ${prop} = ${value}`);
            return Reflect.set(target, prop, value, ...args);
          }
        });
      }
      return popup;
    });
  }
  builtinScriptlets.push({
    name: "close-window.js",
    aliases: [
      "window-close-if.js"
    ],
    fn: closeWindow,
    world: "ISOLATED",
    dependencies: [
      "safe-self.fn"
    ]
  });
  function closeWindow(arg1 = "") {
    if (typeof arg1 !== "string") {
      return;
    }
    const safe = safeSelf();
    let subject = "";
    if (/^\/.*\/$/.test(arg1)) {
      subject = window.location.href;
    } else if (arg1 !== "") {
      subject = `${window.location.pathname}${window.location.search}`;
    }
    try {
      const re = safe.patternToRegex(arg1);
      if (re.test(subject)) {
        window.close();
      }
    } catch (ex) {
      console.log(ex);
    }
  }
  builtinScriptlets.push({
    name: "window.name-defuser.js",
    fn: windowNameDefuser
  });
  function windowNameDefuser() {
    if (window === window.top) {
      window.name = "";
    }
  }
  builtinScriptlets.push({
    name: "overlay-buster.js",
    fn: overlayBuster
  });
  function overlayBuster(allFrames) {
    if (allFrames === "" && window !== window.top) {
      return;
    }
    var tstart;
    var ttl = 3e4;
    var delay = 0;
    var delayStep = 50;
    var buster = function() {
      var docEl = document.documentElement, bodyEl = document.body, vw = Math.min(docEl.clientWidth, window.innerWidth), vh = Math.min(docEl.clientHeight, window.innerHeight), tol = Math.min(vw, vh) * 0.05, el = document.elementFromPoint(vw / 2, vh / 2), style, rect;
      for (; ; ) {
        if (el === null || el.parentNode === null || el === bodyEl) {
          break;
        }
        style = window.getComputedStyle(el);
        if (parseInt(style.zIndex, 10) >= 1e3 || style.position === "fixed") {
          rect = el.getBoundingClientRect();
          if (rect.left <= tol && rect.top <= tol && vw - rect.right <= tol && vh - rect.bottom < tol) {
            el.parentNode.removeChild(el);
            tstart = Date.now();
            el = document.elementFromPoint(vw / 2, vh / 2);
            bodyEl.style.setProperty("overflow", "auto", "important");
            docEl.style.setProperty("overflow", "auto", "important");
            continue;
          }
        }
        el = el.parentNode;
      }
      if (Date.now() - tstart < ttl) {
        delay = Math.min(delay + delayStep, 1e3);
        setTimeout(buster, delay);
      }
    };
    var domReady = function(ev) {
      if (ev) {
        document.removeEventListener(ev.type, domReady);
      }
      tstart = Date.now();
      setTimeout(buster, delay);
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", domReady);
    } else {
      domReady();
    }
  }
  builtinScriptlets.push({
    name: "alert-buster.js",
    fn: alertBuster
  });
  function alertBuster() {
    window.alert = new Proxy(window.alert, {
      apply: function(a) {
        console.info(a);
      },
      get(target, prop) {
        if (prop === "toString") {
          return target.toString.bind(target);
        }
        return Reflect.get(target, prop);
      }
    });
  }
  builtinScriptlets.push({
    name: "nowebrtc.js",
    fn: noWebrtc
  });
  function noWebrtc() {
    var rtcName = window.RTCPeerConnection ? "RTCPeerConnection" : window.webkitRTCPeerConnection ? "webkitRTCPeerConnection" : "";
    if (rtcName === "") {
      return;
    }
    var log = console.log.bind(console);
    var pc = function(cfg) {
      log("Document tried to create an RTCPeerConnection: %o", cfg);
    };
    const noop = function() {
    };
    pc.prototype = {
      close: noop,
      createDataChannel: noop,
      createOffer: noop,
      setRemoteDescription: noop,
      toString: function() {
        return "[object RTCPeerConnection]";
      }
    };
    var z = window[rtcName];
    window[rtcName] = pc.bind(window);
    if (z.prototype) {
      z.prototype.createDataChannel = function() {
        return {
          close: function() {
          },
          send: function() {
          }
        };
      }.bind(null);
    }
  }
  builtinScriptlets.push({
    name: "disable-newtab-links.js",
    fn: disableNewtabLinks
  });
  function disableNewtabLinks() {
    document.addEventListener("click", (ev) => {
      let target = ev.target;
      while (target !== null) {
        if (target.localName === "a" && target.hasAttribute("target")) {
          ev.stopPropagation();
          ev.preventDefault();
          break;
        }
        target = target.parentNode;
      }
    }, { capture: true });
  }
  builtinScriptlets.push({
    name: "xml-prune.js",
    fn: xmlPrune,
    dependencies: [
      "modify-xhr-response.fn",
      "safe-self.fn"
    ]
  });
  function xmlPrune(selector = "", selectorCheck = "", urlPattern = "", ...varargs) {
    if (typeof selector !== "string") {
      return;
    }
    if (selector === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("xml-prune", selector, selectorCheck, urlPattern);
    const reUrl = safe.patternToRegex(urlPattern);
    const extraArgs = safe.parseVarargs(varargs);
    const queryAll = (xmlDoc, selector2) => {
      const isXpath = /^xpath\(.+\)$/.test(selector2);
      if (isXpath === false) {
        return Array.from(xmlDoc.querySelectorAll(selector2));
      }
      const xpr = xmlDoc.evaluate(
        selector2.slice(6, -1),
        xmlDoc,
        null,
        XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,
        null
      );
      const out = [];
      for (let i = 0; i < xpr.snapshotLength; i++) {
        const node = xpr.snapshotItem(i);
        out.push(node);
      }
      return out;
    };
    const pruneFromDoc = (xmlDoc) => {
      try {
        if (selectorCheck !== "" && xmlDoc.querySelector(selectorCheck) === null) {
          return xmlDoc;
        }
        if (extraArgs.logdoc) {
          const serializer = new XMLSerializer();
          safe.uboLog(logPrefix, `Document is
	${serializer.serializeToString(xmlDoc)}`);
        }
        const items = queryAll(xmlDoc, selector);
        if (items.length === 0) {
          return xmlDoc;
        }
        safe.uboLog(logPrefix, `Removing ${items.length} items`);
        for (const item of items) {
          if (item.nodeType === 1) {
            item.remove();
          } else if (item.nodeType === 2) {
            item.ownerElement.removeAttribute(item.nodeName);
          }
          safe.uboLog(logPrefix, `${item.constructor.name}.${item.nodeName} removed`);
        }
      } catch (ex) {
        safe.uboErr(logPrefix, `Error: ${ex}`);
      }
      return xmlDoc;
    };
    const pruneFromText = (text) => {
      if ((/^\s*</.test(text) && />\s*$/.test(text)) === false) {
        return text;
      }
      try {
        const xmlParser = new DOMParser();
        const xmlDoc = xmlParser.parseFromString(text, "text/xml");
        pruneFromDoc(xmlDoc);
        const serializer = new XMLSerializer();
        text = serializer.serializeToString(xmlDoc);
      } catch {
      }
      return text;
    };
    const urlFromArg = (arg) => {
      if (typeof arg === "string") {
        return arg;
      }
      if (arg instanceof Request) {
        return arg.url;
      }
      return String(arg);
    };
    self.fetch = new Proxy(self.fetch, {
      apply: function(target, thisArg, args) {
        const fetchPromise = Reflect.apply(target, thisArg, args);
        if (reUrl.test(urlFromArg(args[0])) === false) {
          return fetchPromise;
        }
        return fetchPromise.then((responseBefore) => {
          const response = responseBefore.clone();
          return response.text().then((text) => {
            const responseAfter = new Response(pruneFromText(text), {
              status: responseBefore.status,
              statusText: responseBefore.statusText,
              headers: responseBefore.headers
            });
            Object.defineProperties(responseAfter, {
              ok: { value: responseBefore.ok },
              redirected: { value: responseBefore.redirected },
              type: { value: responseBefore.type },
              url: { value: responseBefore.url }
            });
            return responseAfter;
          }).catch(
            () => responseBefore
          );
        });
      }
    });
    modifyXhrResponseFn(urlPattern, (xhr, before) => {
      if (before instanceof XMLDocument) {
        return pruneFromDoc(before);
      }
      if (typeof before === "string") {
        return pruneFromText(before);
      }
      return before;
    });
  }
  builtinScriptlets.push({
    name: "m3u-prune.js",
    fn: m3uPrune,
    dependencies: [
      "proxy-apply.fn",
      "safe-self.fn"
    ]
  });
  function m3uPrune(m3uPattern = "", urlPattern = "") {
    if (typeof m3uPattern !== "string") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("m3u-prune", m3uPattern, urlPattern);
    const toLog = [];
    const regexFromArg = (arg) => {
      if (arg === "") {
        return /^/;
      }
      const match = /^\/(.+)\/([gms]*)$/.exec(arg);
      if (match !== null) {
        let flags = match[2] || "";
        if (flags.includes("m")) {
          flags += "s";
        }
        return new RegExp(match[1], flags);
      }
      return new RegExp(
        arg.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*+/g, ".*?")
      );
    };
    const reM3u = regexFromArg(m3uPattern);
    const reUrl = regexFromArg(urlPattern);
    const pruneSpliceoutBlock = (lines, i) => {
      if (lines[i].startsWith('#EXT-X-CUE:TYPE="SpliceOut"') === false) {
        return false;
      }
      toLog.push(`	${lines[i]}`);
      lines[i] = void 0;
      i += 1;
      if (lines[i].startsWith("#EXT-X-ASSET:CAID")) {
        toLog.push(`	${lines[i]}`);
        lines[i] = void 0;
        i += 1;
      }
      if (lines[i].startsWith("#EXT-X-SCTE35:")) {
        toLog.push(`	${lines[i]}`);
        lines[i] = void 0;
        i += 1;
      }
      if (lines[i].startsWith("#EXT-X-CUE-IN")) {
        toLog.push(`	${lines[i]}`);
        lines[i] = void 0;
        i += 1;
      }
      if (lines[i].startsWith("#EXT-X-SCTE35:")) {
        toLog.push(`	${lines[i]}`);
        lines[i] = void 0;
        i += 1;
      }
      return true;
    };
    const pruneInfBlock = (lines, i) => {
      if (lines[i].startsWith("#EXTINF") === false) {
        return false;
      }
      if (reM3u.test(lines[i + 1]) === false) {
        return false;
      }
      toLog.push("Discarding", `	${lines[i]}, 	${lines[i + 1]}`);
      lines[i] = lines[i + 1] = void 0;
      i += 2;
      if (lines[i].startsWith("#EXT-X-DISCONTINUITY")) {
        toLog.push(`	${lines[i]}`);
        lines[i] = void 0;
        i += 1;
      }
      return true;
    };
    const pruner = (text) => {
      if (/^\s*#EXTM3U/.test(text) === false) {
        return text;
      }
      if (m3uPattern === "") {
        safe.uboLog(` Content:
${text}`);
        return text;
      }
      if (reM3u.multiline) {
        reM3u.lastIndex = 0;
        for (; ; ) {
          const match = reM3u.exec(text);
          if (match === null) {
            break;
          }
          let discard = match[0];
          let before = text.slice(0, match.index);
          if (/^[\n\r]+/.test(discard) === false && /[\n\r]+$/.test(before) === false) {
            const startOfLine = /[^\n\r]+$/.exec(before);
            if (startOfLine !== null) {
              before = before.slice(0, startOfLine.index);
              discard = startOfLine[0] + discard;
            }
          }
          let after = text.slice(match.index + match[0].length);
          if (/[\n\r]+$/.test(discard) === false && /^[\n\r]+/.test(after) === false) {
            const endOfLine = /^[^\n\r]+/.exec(after);
            if (endOfLine !== null) {
              after = after.slice(endOfLine.index);
              discard += discard + endOfLine[0];
            }
          }
          text = before.trim() + "\n" + after.trim();
          reM3u.lastIndex = before.length + 1;
          toLog.push("Discarding", ...safe.String_split.call(discard, /\n+/).map((s) => `	${s}`));
          if (reM3u.global === false) {
            break;
          }
        }
        return text;
      }
      const lines = safe.String_split.call(text, /\n\r|\n|\r/);
      for (let i = 0; i < lines.length; i++) {
        if (lines[i] === void 0) {
          continue;
        }
        if (pruneSpliceoutBlock(lines, i)) {
          continue;
        }
        if (pruneInfBlock(lines, i)) {
          continue;
        }
      }
      return lines.filter((l) => l !== void 0).join("\n");
    };
    const urlFromArg = (arg) => {
      if (typeof arg === "string") {
        return arg;
      }
      if (arg instanceof Request) {
        return arg.url;
      }
      return String(arg);
    };
    proxyApplyFn("fetch", async function fetch(context) {
      const args = context.callArgs;
      const fetchPromise = context.reflect();
      if (reUrl.test(urlFromArg(args[0])) === false) {
        return fetchPromise;
      }
      const responseBefore = await fetchPromise;
      const responseClone = responseBefore.clone();
      const textBefore = await responseClone.text();
      const textAfter = pruner(textBefore);
      if (textAfter === textBefore) {
        return responseBefore;
      }
      const responseAfter = new Response(textAfter, {
        status: responseBefore.status,
        statusText: responseBefore.statusText,
        headers: responseBefore.headers
      });
      Object.defineProperties(responseAfter, {
        url: { value: responseBefore.url },
        type: { value: responseBefore.type }
      });
      if (toLog.length !== 0) {
        toLog.unshift(logPrefix);
        safe.uboLog(toLog.join("\n"));
      }
      return responseAfter;
    });
    self.XMLHttpRequest.prototype.open = new Proxy(self.XMLHttpRequest.prototype.open, {
      apply: async (target, thisArg, args) => {
        if (reUrl.test(urlFromArg(args[1])) === false) {
          return Reflect.apply(target, thisArg, args);
        }
        thisArg.addEventListener("readystatechange", function() {
          if (thisArg.readyState !== 4) {
            return;
          }
          const type = thisArg.responseType;
          if (type !== "" && type !== "text") {
            return;
          }
          const textin = thisArg.responseText;
          const textout = pruner(textin);
          if (textout === textin) {
            return;
          }
          Object.defineProperty(thisArg, "response", { value: textout });
          Object.defineProperty(thisArg, "responseText", { value: textout });
          if (toLog.length !== 0) {
            toLog.unshift(logPrefix);
            safe.uboLog(toLog.join("\n"));
          }
        });
        return Reflect.apply(target, thisArg, args);
      }
    });
  }
  builtinScriptlets.push({
    name: "call-nothrow.js",
    fn: callNothrow,
    dependencies: [
      "safe-self.fn"
    ]
  });
  function callNothrow(chain = "") {
    if (typeof chain !== "string") {
      return;
    }
    if (chain === "") {
      return;
    }
    const safe = safeSelf();
    const parts = safe.String_split.call(chain, ".");
    let owner = window, prop;
    for (; ; ) {
      prop = parts.shift();
      if (parts.length === 0) {
        break;
      }
      owner = owner[prop];
      if (owner instanceof Object === false) {
        return;
      }
    }
    if (prop === "") {
      return;
    }
    const fn = owner[prop];
    if (typeof fn !== "function") {
      return;
    }
    owner[prop] = new Proxy(fn, {
      apply: function(...args) {
        let r;
        try {
          r = Reflect.apply(...args);
        } catch {
        }
        return r;
      }
    });
  }
  builtinScriptlets.push({
    name: "remove-node-text.js",
    aliases: [
      "rmnt.js"
    ],
    fn: removeNodeText,
    world: "ISOLATED",
    dependencies: [
      "replace-node-text.fn"
    ]
  });
  function removeNodeText(nodeName, includes, ...extraArgs) {
    replaceNodeTextFn(nodeName, "", "", "includes", includes || "", ...extraArgs);
  }
  builtinScriptlets.push({
    name: "prevent-canvas.js",
    fn: preventCanvas,
    dependencies: [
      "safe-self.fn"
    ]
  });
  function preventCanvas(contextType = "") {
    const safe = safeSelf();
    const pattern = safe.initPattern(contextType, { canNegate: true });
    const proto = globalThis.HTMLCanvasElement.prototype;
    proto.getContext = new Proxy(proto.getContext, {
      apply(target, thisArg, args) {
        if (safe.testPattern(pattern, args[0])) {
          return null;
        }
        return Reflect.apply(target, thisArg, args);
      }
    });
  }
  builtinScriptlets.push({
    name: "multiup.js",
    fn: multiup,
    world: "ISOLATED"
  });
  function multiup() {
    const handler = (ev) => {
      const target = ev.target;
      if (target.matches("button[link]") === false) {
        return;
      }
      const ancestor = target.closest("form");
      if (ancestor === null) {
        return;
      }
      if (ancestor !== target.parentElement) {
        return;
      }
      const link = (target.getAttribute("link") || "").trim();
      if (link === "") {
        return;
      }
      ev.preventDefault();
      ev.stopPropagation();
      document.location.href = link;
    };
    document.addEventListener("click", handler, { capture: true });
  }
  builtinScriptlets.push({
    name: "break-on-call.js",
    fn: breakOnCall,
    dependencies: [
      "proxy-apply.fn"
    ]
  });
  function breakOnCall(target) {
    proxyApplyFn(target, function(context) {
      debugger;
      return context.reflect();
    });
  }
  builtinScriptlets.push({
    name: "trusted-replace-node-text.js",
    requiresTrust: true,
    aliases: [
      "trusted-rpnt.js",
      "replace-node-text.js",
      "rpnt.js"
    ],
    fn: replaceNodeText,
    world: "ISOLATED",
    dependencies: [
      "replace-node-text.fn"
    ]
  });
  function replaceNodeText(nodeName, pattern, replacement, ...extraArgs) {
    replaceNodeTextFn(nodeName, pattern, replacement, ...extraArgs);
  }
  builtinScriptlets.push({
    name: "trusted-replace-fetch-response.js",
    requiresTrust: true,
    aliases: [
      "trusted-rpfr.js"
    ],
    fn: trustedReplaceFetchResponse,
    dependencies: [
      "replace-fetch-response.fn"
    ]
  });
  function trustedReplaceFetchResponse(...args) {
    replaceFetchResponseFn(true, ...args);
  }
  builtinScriptlets.push({
    name: "trusted-replace-xhr-response.js",
    requiresTrust: true,
    fn: trustedReplaceXhrResponse,
    dependencies: [
      "match-object-properties.fn",
      "parse-properties-to-match.fn",
      "safe-self.fn"
    ]
  });
  function trustedReplaceXhrResponse(pattern = "", replacement = "", propsToMatch = "", ...varargs) {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-replace-xhr-response", pattern, replacement, propsToMatch);
    const xhrInstances = /* @__PURE__ */ new WeakMap();
    if (pattern === "*") {
      pattern = ".*";
    }
    const rePattern = safe.patternToRegex(pattern);
    const propNeedles = parsePropertiesToMatchFn(propsToMatch, "url");
    const extraArgs = safe.parseVarargs(varargs);
    const reIncludes = extraArgs.includes ? safe.patternToRegex(extraArgs.includes) : null;
    self.XMLHttpRequest = class extends self.XMLHttpRequest {
      open(method, url, ...args) {
        const outerXhr = this;
        const xhrDetails = { method, url };
        let outcome = "match";
        if (propNeedles.size !== 0) {
          if (matchObjectPropertiesFn(propNeedles, xhrDetails) === void 0) {
            outcome = "nomatch";
          }
        }
        if (outcome === "match") {
          if (safe.logLevel > 1) {
            safe.uboLog(logPrefix, `Matched "propsToMatch"`);
          }
          xhrInstances.set(outerXhr, xhrDetails);
        }
        return super.open(method, url, ...args);
      }
      get response() {
        const innerResponse = super.response;
        const xhrDetails = xhrInstances.get(this);
        if (xhrDetails === void 0) {
          return innerResponse;
        }
        const responseLength = typeof innerResponse === "string" ? innerResponse.length : void 0;
        if (xhrDetails.lastResponseLength !== responseLength) {
          xhrDetails.response = void 0;
          xhrDetails.lastResponseLength = responseLength;
        }
        if (xhrDetails.response !== void 0) {
          return xhrDetails.response;
        }
        if (typeof innerResponse !== "string") {
          return xhrDetails.response = innerResponse;
        }
        if (reIncludes && reIncludes.test(innerResponse) === false) {
          return xhrDetails.response = innerResponse;
        }
        const textBefore = innerResponse;
        const textAfter = textBefore.replace(rePattern, replacement);
        if (textAfter !== textBefore) {
          safe.uboLog(logPrefix, "Match");
        }
        return xhrDetails.response = textAfter;
      }
      get responseText() {
        const response = this.response;
        if (typeof response !== "string") {
          return super.responseText;
        }
        return response;
      }
    };
  }
  builtinScriptlets.push({
    name: "trusted-click-element.js",
    requiresTrust: true,
    fn: trustedClickElement,
    world: "ISOLATED",
    dependencies: [
      "get-all-cookies.fn",
      "get-all-local-storage.fn",
      "lookup-elements.fn",
      "run-at-html-element.fn",
      "safe-self.fn"
    ]
  });
  function trustedClickElement(selectors = "", extraMatch = "", delay = "") {
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-click-element", selectors, extraMatch, delay);
    if (extraMatch !== "") {
      const assertions = safe.String_split.call(extraMatch, ",").map((s) => {
        const pos1 = s.indexOf(":");
        const s1 = pos1 !== -1 ? s.slice(0, pos1) : s;
        const not = s1.startsWith("!");
        const type = not ? s1.slice(1) : s1;
        const s2 = pos1 !== -1 ? s.slice(pos1 + 1).trim() : "";
        if (s2 === "") {
          return;
        }
        const out = { not, type };
        const match = /^\/(.+)\/(i?)$/.exec(s2);
        if (match !== null) {
          out.re = new RegExp(match[1], match[2] || void 0);
          return out;
        }
        const pos2 = s2.indexOf("=");
        const key = pos2 !== -1 ? s2.slice(0, pos2).trim() : s2;
        const value = pos2 !== -1 ? s2.slice(pos2 + 1).trim() : "";
        out.re = new RegExp(`^${safe.escapeRegexChars(key)}=${safe.escapeRegexChars(value)}`);
        return out;
      }).filter((details) => details !== void 0);
      const allCookies = assertions.some((o) => o.type === "cookie") ? getAllCookiesFn() : [];
      const allStorageItems = assertions.some((o) => o.type === "localStorage") ? getAllLocalStorageFn() : [];
      const hasNeedle = (haystack, needle) => {
        for (const { key, value } of haystack) {
          if (needle.test(`${key}=${value}`)) {
            return true;
          }
        }
        return false;
      };
      for (const { not, type, re } of assertions) {
        switch (type) {
          case "cookie":
            if (hasNeedle(allCookies, re) === not) {
              return;
            }
            break;
          case "localStorage":
            if (hasNeedle(allStorageItems, re) === not) {
              return;
            }
            break;
        }
      }
    }
    const steps = (() => {
      const steps2 = /^[;|]/.test(selectors) ? safe.String_split.call(selectors.slice(1), selectors.charAt(0)) : safe.String_split.call(selectors, ",");
      return steps2.map((a) => {
        a = a.trim();
        if (/^\d+$/.test(a)) {
          return parseInt(a, 10);
        }
        return a;
      });
    })();
    if (steps.length === 0) {
      return;
    }
    const clickDelay = parseInt(delay, 10) || 1;
    for (let i = steps.length - 1; i > 0; i--) {
      if (typeof steps[i] !== "string") {
        continue;
      }
      if (typeof steps[i - 1] !== "string") {
        continue;
      }
      steps.splice(i, 0, clickDelay);
    }
    if (steps.length === 1 && delay !== "") {
      steps.unshift(clickDelay);
    }
    if (typeof steps.at(-1) !== "number") {
      steps.push(11e3);
    }
    const timeout = steps.pop();
    const waitForTime = (ms) => {
      return new Promise((resolve) => {
        safe.uboLog(logPrefix, `Waiting for ${ms} ms`);
        waitForTime.timer = setTimeout(() => {
          waitForTime.timer = void 0;
          resolve();
        }, ms);
      });
    };
    const waitForElement = (directive) => {
      safe.uboLog(logPrefix, `Waiting for ${directive}`);
      return lookupElementsFn(directive, Date.now() + timeout).then((elems) => {
        if (elems.length === 0) {
          return false;
        }
        elems[0].click();
        safe.uboLog(logPrefix, `Clicked ${directive}`);
        return true;
      });
    };
    const process = async () => {
      while (steps.length !== 0) {
        const step = steps.shift();
        if (step === void 0) {
          break;
        }
        if (typeof step === "number") {
          await waitForTime(step);
          if (step === 1) {
            continue;
          }
          continue;
        }
        if (step.startsWith("!")) {
          continue;
        }
        const clicked = await waitForElement(step);
        if (clicked) {
          continue;
        }
        safe.uboLog(logPrefix, `Timed out waiting on ${step}`);
        break;
      }
    };
    runAtHtmlElementFn(process);
  }
  builtinScriptlets.push({
    name: "trusted-replace-outbound-text.js",
    requiresTrust: true,
    fn: trustedReplaceOutboundText,
    dependencies: [
      "proxy-apply.fn",
      "safe-self.fn"
    ]
  });
  function trustedReplaceOutboundText(propChain = "", rawPattern = "", rawReplacement = "", ...varargs) {
    if (propChain === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-replace-outbound-text", propChain, rawPattern, rawReplacement, ...varargs);
    const rePattern = safe.patternToRegex(rawPattern);
    const replacement = rawReplacement.startsWith("json:") ? safe.JSON_parse(rawReplacement.slice(5)) : rawReplacement;
    const extraArgs = safe.parseVarargs(varargs);
    const reCondition = safe.patternToRegex(extraArgs.condition || "");
    proxyApplyFn(propChain, function(context) {
      const encodedTextBefore = context.reflect();
      let textBefore = encodedTextBefore;
      if (extraArgs.encoding === "base64") {
        try {
          textBefore = self.atob(encodedTextBefore);
        } catch {
          return encodedTextBefore;
        }
      }
      if (rawPattern === "") {
        safe.uboLog(logPrefix, "Decoded outbound text:\n", textBefore);
        return encodedTextBefore;
      }
      reCondition.lastIndex = 0;
      if (reCondition.test(textBefore) === false) {
        return encodedTextBefore;
      }
      const textAfter = textBefore.replace(rePattern, replacement);
      if (textAfter === textBefore) {
        return encodedTextBefore;
      }
      safe.uboLog(logPrefix, "Matched and replaced");
      if (safe.logLevel > 1) {
        safe.uboLog(logPrefix, "Modified decoded outbound text:\n", textAfter);
      }
      let encodedTextAfter = textAfter;
      if (extraArgs.encoding === "base64") {
        encodedTextAfter = self.btoa(textAfter);
      }
      return encodedTextAfter;
    });
  }
  builtinScriptlets.push({
    name: "trusted-suppress-native-method.js",
    requiresTrust: true,
    fn: trustedSuppressNativeMethod,
    dependencies: [
      "matches-stack-trace.fn",
      "proxy-apply.fn",
      "safe-self.fn"
    ]
  });
  function trustedSuppressNativeMethod(methodPath = "", signature = "", how = "", stack = "") {
    if (methodPath === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-suppress-native-method", methodPath, signature, how, stack);
    const signatureArgs = safe.String_split.call(signature, /\s*\|\s*/).map((v) => {
      if (/^".*"$/.test(v)) {
        return { type: "pattern", re: safe.patternToRegex(v.slice(1, -1)) };
      }
      if (/^\/.+\/$/.test(v)) {
        return { type: "pattern", re: safe.patternToRegex(v) };
      }
      if (v === "false") {
        return { type: "exact", value: false };
      }
      if (v === "true") {
        return { type: "exact", value: true };
      }
      if (v === "null") {
        return { type: "exact", value: null };
      }
      if (v === "undefined") {
        return { type: "exact", value: void 0 };
      }
    });
    const stackNeedle = safe.initPattern(stack, { canNegate: true });
    proxyApplyFn(methodPath, function(context) {
      const { callArgs } = context;
      if (signature === "") {
        safe.uboLog(logPrefix, `Arguments:
${callArgs.join("\n")}`);
        return context.reflect();
      }
      for (let i = 0; i < signatureArgs.length; i++) {
        const signatureArg = signatureArgs[i];
        if (signatureArg === void 0) {
          continue;
        }
        const targetArg = i < callArgs.length ? callArgs[i] : void 0;
        if (signatureArg.type === "exact") {
          if (targetArg !== signatureArg.value) {
            return context.reflect();
          }
        }
        if (signatureArg.type === "pattern") {
          if (safe.RegExp_test(signatureArg.re, targetArg) === false) {
            return context.reflect();
          }
        }
      }
      if (stackNeedle.matchAll !== true) {
        const logLevel = safe.logLevel > 1 ? "all" : "";
        if (matchesStackTraceFn(stackNeedle, logLevel) === false) {
          return context.reflect();
        }
      }
      if (how === "debug") {
        debugger;
        return context.reflect();
      }
      safe.uboLog(logPrefix, `Suppressed:
${callArgs.join("\n")}`);
      if (how === "abort") {
        throw new ReferenceError();
      }
    });
  }
  builtinScriptlets.push({
    name: "trusted-prevent-dom-bypass.js",
    requiresTrust: true,
    fn: trustedPreventDomBypass,
    dependencies: [
      "proxy-apply.fn",
      "safe-self.fn"
    ]
  });
  function trustedPreventDomBypass(methodPath = "", targetProp = "") {
    if (methodPath === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-prevent-dom-bypass", methodPath, targetProp);
    proxyApplyFn(methodPath, function(context) {
      const elems = new Set(context.callArgs.filter((e) => e instanceof HTMLElement));
      const r = context.reflect();
      if (elems.length === 0) {
        return r;
      }
      for (const elem of elems) {
        try {
          if (`${elem.contentWindow}` !== "[object Window]") {
            continue;
          }
          if (elem.contentWindow.location.href !== "about:blank") {
            if (elem.contentWindow.location.href !== self.location.href) {
              continue;
            }
          }
          if (targetProp !== "") {
            const chains = targetProp.split(/\s+/);
            let me = self, it = elem.contentWindow;
            for (let chain of chains) {
              for (; ; ) {
                const pos = chain.indexOf(".");
                if (pos === -1) {
                  break;
                }
                const prop = chain.slice(0, pos);
                me = me[prop];
                it = it[prop];
                chain = chain.slice(pos + 1);
              }
              it[chain] = me[chain];
            }
          } else {
            Object.defineProperty(elem, "contentWindow", { value: self });
          }
          safe.uboLog(logPrefix, "Bypass prevented");
        } catch {
        }
      }
      return r;
    });
  }
  builtinScriptlets.push({
    name: "trusted-override-element-method.js",
    requiresTrust: true,
    fn: trustedOverrideElementMethod,
    dependencies: [
      "proxy-apply.fn",
      "safe-self.fn",
      "validate-constant.fn"
    ]
  });
  function trustedOverrideElementMethod(methodPath = "", selector = "", disposition = "", ...varargs) {
    if (methodPath === "") {
      return;
    }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix("trusted-override-element-method", methodPath, selector, disposition);
    const extraArgs = safe.parseVarargs(varargs);
    proxyApplyFn(methodPath, function(context) {
      let override = selector === "";
      if (override === false) {
        const { thisArg } = context;
        try {
          override = thisArg.closest(selector) === thisArg;
        } catch {
        }
      }
      if (override === false) {
        return context.reflect();
      }
      safe.uboLog(logPrefix, "Overridden");
      if (disposition === "") {
        return;
      }
      if (disposition === "debug" && safe.logLevel !== 0) {
        debugger;
      }
      if (disposition === "throw") {
        throw new ReferenceError();
      }
      return validateConstantFn(true, disposition, extraArgs);
    });
  }
  return __toCommonJS(stdin_exports);
})();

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
