// The element picker of the ad blocker (a trimmed port of uBlock Origin's epicker): the user picks an
// element of the page with the mouse cursor and the app offers the filters that hide it. The app starts it
// with start() and hears about the pick through the TVBroPicker bridge:
//   picked(json): { candidates: [{ filter, selector, count, kind }] }, kind "cosmetic" or "network"
// (a count of -1: the page can not count them; a network filter blocks the request of the element itself).
// The app shows the candidates, previews each (preview), creates one (apply, which hides the elements right
// away; the engine of the next page load has it) or quits (quit).
// Only trusted events pick: the page can not pretend the user picked.
(function() {
    'use strict';
    if (self.tvBroPickerInstalled) return;
    self.tvBroPickerInstalled = true;

    const bridge = self.TVBroPicker;
    let active = false;
    let highlight = null;
    const ownStyle = document.createElement('style');
    ownStyle.setAttribute('data-tvbro-picker', '');
    (document.head || document.documentElement).appendChild(ownStyle);

    const highlightElement = element => {
        const rect = element.getBoundingClientRect();
        if (highlight === null) {
            highlight = document.createElement('div');
            highlight.style.cssText =
                'all:initial !important;position:fixed !important;z-index:2147483647 !important;' +
                'pointer-events:none !important;background:rgba(255,0,0,0.15) !important;' +
                'outline:2px solid #f00 !important;';
            document.documentElement.appendChild(highlight);
        }
        highlight.style.left = rect.left + 'px';
        highlight.style.top = rect.top + 'px';
        highlight.style.width = rect.width + 'px';
        highlight.style.height = rect.height + 'px';
    };

    const unhighlight = () => {
        if (highlight !== null) { highlight.remove(); highlight = null; }
    };

    const onMove = event => {
        if (event.isTrusted === false) return;
        const element = document.elementFromPoint(event.clientX, event.clientY);
        if (element === null || element === document.documentElement) { unhighlight(); return; }
        highlightElement(element);
    };

    // a selector of the element itself: its id, each class, its tag with a class, pairs of classes, a path
    // of tags, and its src for pictures and frames (as uBlock Origin's picker)
    const selectorsFor = node => {
        const selectors = [];
        const tag = node.localName;
        if (node.id) {
            selectors.push({ selector: '#' + node.id });
        }
        const classes = [];
        for (const name of node.classList) { classes.push(name); }
        for (const name of classes) {
            selectors.push({ selector: '.' + name });
            selectors.push({ selector: tag + '.' + name });
        }
        for (let i = 0; i < classes.length; i++) {
            for (let j = i + 1; j < classes.length; j++) {
                selectors.push({ selector: '.' + classes[i] + '.' + classes[j] });
            }
        }
        selectors.push({ selector: pathOf(node) });
        if (tag === 'img' || tag === 'iframe' || tag === 'frame' || tag === 'video' || tag === 'audio' ||
            tag === 'embed' || tag === 'source') {
            const src = node.getAttribute('src');
            if (src) {
                selectors.push({ selector: tag + '[src^="' + src.slice(0, 64).replace(/"/g, '') + '"]' });
            }
        }
        return selectors;
    };

    const pathOf = node => {
        const parts = [];
        let current = node;
        for (let depth = 0; current && current !== document.body && depth < 4; depth++) {
            const tag = current.localName;
            let index = 1;
            for (let sibling = current.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
                if (sibling.localName === tag) index++;
            }
            parts.unshift(tag + ':nth-of-type(' + index + ')');
            current = current.parentElement;
        }
        if (current && current !== document.body) parts.unshift(current.localName);
        return parts.join(' > ');
    };

    // a filter of the request of a picture or a frame (its address), for the elements the page can not hide
    const networkCandidateFor = element => {
        let node = element;
        while (node && node.nodeType === 1) {
            const tag = node.localName;
            if (tag === 'img' || tag === 'iframe' || tag === 'frame' || tag === 'video' || tag === 'audio' ||
                tag === 'embed' || tag === 'source') {
                const src = node.currentSrc || node.getAttribute('src');
                if (src && /^https?:/.test(src)) {
                    try {
                        const url = new URL(src);
                        const path = url.pathname === '/' ? '' : url.pathname;
                        return '||' + url.hostname + path + '^';
                    } catch (e) { }
                }
            }
            node = node.parentElement;
        }
        return null;
    };

    // the candidates of the element: the selectors of it and of its ancestors (each counted, up to a few),
    // and the network filter of its request first
    const candidatesFor = element => {
        const candidates = [];
        const network = networkCandidateFor(element);
        if (network !== null) {
            candidates.push({ filter: network, selector: network, count: -1, kind: 'network' });
        }
        const hostname = location.hostname;
        const seen = new Set();
        let node = element;
        for (let depth = 0; node && node !== document.documentElement && depth < 6; depth++) {
            if (node.nodeType !== 1) { node = node.parentElement; continue; }
            for (const entry of selectorsFor(node)) {
                const key = entry.selector;
                if (seen.has(key)) continue;
                seen.add(key);
                let count = -1;
                try { count = document.querySelectorAll(key).length; } catch (e) { continue; }
                candidates.push({
                    filter: hostname + '##' + key,
                    selector: key,
                    count: count,
                    kind: 'cosmetic',
                });
            }
            node = node.parentElement;
        }
        return candidates;
    };

    const onClick = event => {
        if (event.isTrusted === false) return;
        event.stopPropagation();
        event.preventDefault();
        const element = document.elementFromPoint(event.clientX, event.clientY);
        if (element === null || element === document.documentElement) return;
        const candidates = candidatesFor(element);
        quit();
        if (bridge && candidates.length !== 0) {
            bridge.picked(JSON.stringify({ candidates: candidates.slice(0, 24) }));
        }
    };

    self.tvBroPicker = {
        start() {
            if (active) return;
            active = true;
            document.addEventListener('mousemove', onMove, true);
            document.addEventListener('click', onClick, true);
        },
        // shows every element the selector matches (of the candidate chosen in the dialog of the app)
        preview(selector) {
            unhighlight();
            ownStyle.textContent = '';
            ownStyle.appendChild(document.createTextNode(
                selector + ' { outline: 2px solid #f00 !important; background: rgba(255,0,0,0.15) !important; }'
            ));
        },
        // hides every element the selector matches right away (the engine of the next page load has the
        // filter too), and ends the picking
        apply(selector) {
            ownStyle.textContent = '';
            ownStyle.appendChild(document.createTextNode(selector + ' { display: none !important; }'));
            quit(true);
        },
        quit: quit,
    };

    function quit(keepStyle) {
        if (!active) return;
        active = false;
        document.removeEventListener('mousemove', onMove, true);
        document.removeEventListener('click', onClick, true);
        unhighlight();
        if (!keepStyle) ownStyle.textContent = '';
    }
})();
