/* Discovery catalogue is based on the project's element and attribute checklists */
const DISCOVERY_ELEMENTS = [
    "a", "abbr", "acronym", "address", "applet", "area", "article", "aside", "audio", "b", "base",
    "basefont", "bdi", "bdo", "bgsound", "big", "blink", "blockquote", "body", "br", "button", "canvas",
    "caption", "center", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details",
    "dfn", "dialog", "dir", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "font",
    "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup",
    "hr", "html", "i", "iframe", "img", "input", "ins", "isindex", "kbd", "keygen", "label", "legend", "li",
    "link", "listing", "main", "map", "mark", "marquee", "menu", "menuitem", "meta", "meter", "multicol",
    "nav", "nextid", "nobr", "noembed", "noframes", "noscript", "object", "ol", "optgroup", "option",
    "output", "p", "param", "picture", "plaintext", "pre", "progress", "q", "rb", "rp", "rt", "rtc", "ruby",
    "s", "samp", "script", "search", "section", "select", "selectedcontent", "slot", "small", "source",
    "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td",
    "template", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "tt", "u", "ul", "var",
    "video", "wbr", "xmp"
];
const DISCOVERY_ATTRIBUTES = [
    "abbr", "accept", "accept-charset", "accesskey", "action", "align", "allow", "allowfullscreen", "alpha",
    "alt", "archive", "as", "async", "autocapitalize", "autocomplete", "autocorrect", "autofocus",
    "autoplay", "axis", "bgcolor", "blocking", "border", "cellpadding", "cellspacing", "charset", "checked",
    "cite", "class", "classid", "closedby", "codebase", "color", "colorspace", "cols", "colspan", "command",
    "commandfor", "content", "contenteditable", "contextmenu", "controls", "coords", "crossorigin",
    "customelementregistry", "data", "datafld", "dataformatas", "datapagesize", "datasrc", "datetime",
    "decoding", "default", "defer", "dir", "dirname", "disabled", "download", "draggable", "dropzone",
    "enctype", "enterkeyhint", "event", "fetchpriority", "for", "form", "formaction", "formenctype",
    "formmethod", "formnovalidate", "formtarget", "frameborder", "headers", "headingoffset", "headingreset",
    "height", "hidden", "high", "href", "hreflang", "hspace", "http-equiv", "id", "imagesizes",
    "imagesrcset", "inert", "inputmode", "integrity", "is", "ismap", "itemid", "itemprop", "itemref",
    "itemscope", "itemtype", "kind", "label", "lang", "language", "list", "loading", "longdesc", "loop",
    "low", "lowsrc", "max", "maxlength", "media", "method", "methods", "min", "minlength", "multiple",
    "muted", "name", "nohref", "nomodule", "nonce", "novalidate", "onshow", "open", "optimum", "pattern",
    "ping", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster",
    "preload", "readonly", "referrerpolicy", "rel", "required", "rev", "reversed", "rows", "rowspan",
    "sandbox", "scope", "scrolling", "selected", "shadowrootclonable", "shadowrootcustomelementregistry",
    "shadowrootdelegatesfocus", "shadowrootmode", "shadowrootserializable", "shadowrootslotassignment",
    "shape", "size", "sizes", "slot", "span", "spellcheck", "src", "srcdoc", "srclang", "srcset", "start",
    "step", "style", "summary", "switch", "tabindex", "target", "title", "translate", "type", "urn",
    "usemap", "valign", "value", "vspace", "width", "wrap"
];

(() => {
    if (!document.querySelector("main")) return;

    const catalogue = {
        elements: new Set(DISCOVERY_ELEMENTS),
        attributes: new Set(DISCOVERY_ATTRIBUTES)
    };
    const storageKey = "semantic-html-discovery-v1";
    let saved = {};
    let storageAvailable = true;
    try {
        saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        if (!saved || typeof saved !== "object") saved = {};
    } catch {
        storageAvailable = false;
    }
    const found = {};
    for (const kind of Object.keys(catalogue)) {
        found[kind] = new Set(Array.isArray(saved[kind]) ? saved[kind].filter(item => catalogue[kind].has(item)) : []);
    }
    let enabled = saved.enabled === true;
    let soundEnabled = saved.sound !== false;
    let highlighted = null;
    let keyboardSelection = null;
    let hoverTimer;
    let drawing = false;
    let pulseNextDraw = false;
    let audioContext;
    let lastSoundTime = 0;

    function makeElement(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    const widget = makeElement("div", "discovery-widget");
    const launcher = makeElement("button", "discovery-launcher");
    launcher.type = "button";
    const launcherWide = makeElement("span", "discovery-launcher-wide");
    const launcherCompact = makeElement("span", "discovery-launcher-compact", "Discovery");
    launcherWide.setAttribute("aria-hidden", "true");
    launcherCompact.setAttribute("aria-hidden", "true");
    launcher.append(launcherWide, launcherCompact);
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "discovery-panel");
    const panel = makeElement("section", "discovery-panel");
    panel.id = "discovery-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "HTML discovery");
    const toggle = makeElement("button", "discovery-toggle");
    toggle.type = "button";
    toggle.setAttribute("role", "switch");
    const toggleLabel = makeElement("span", "discovery-toggle-label", "Discovery mode");
    const toggleState = makeElement("span", "discovery-toggle-state");
    toggleState.setAttribute("aria-hidden", "true");
    const toggleTrack = makeElement("span", "discovery-switch-track");
    toggleTrack.setAttribute("aria-hidden", "true");
    toggleTrack.append(makeElement("span", "discovery-switch-thumb"));
    toggle.append(toggleLabel, toggleState, toggleTrack);
    const help = makeElement("p", "discovery-help", "Hover or click to discover. With the mode button focused, use ↑ and ↓ to explore by keyboard.");
    toggle.setAttribute("aria-describedby", "discovery-help");
    help.id = "discovery-help";
    const progressItems = {};
    panel.append(toggle);
    for (const kind of ["elements", "attributes"]) {
        const group = makeElement("div", `discovery-progress discovery-progress--${kind}`);
        const label = makeElement("label", "discovery-progress-label", kind === "elements" ? "Elements" : "Attributes");
        const count = makeElement("span", "discovery-count");
        const bar = makeElement("progress", "discovery-bar");
        const track = makeElement("span", "discovery-progress-track");
        track.setAttribute("aria-hidden", "true");
        const fill = makeElement("span", "discovery-progress-fill");
        track.append(fill);
        bar.id = `discovery-${kind}-progress`;
        bar.max = catalogue[kind].size;
        label.htmlFor = bar.id;
        group.append(label, count, bar, track);
        panel.append(group);
        progressItems[kind] = { count, bar, track, fill };
    }
    const soundToggle = makeElement("button", "discovery-sound");
    soundToggle.type = "button";
    soundToggle.setAttribute("aria-label", "Discovery sound");
    const resetButton = makeElement("button", "discovery-reset", "Reset progress");
    resetButton.type = "button";
    const actions = makeElement("div", "discovery-actions");
    actions.append(soundToggle, resetButton);
    const storageMessage = makeElement("p", "discovery-storage", "Progress cannot be saved in this browser.");
    storageMessage.hidden = storageAvailable;
    const announcement = makeElement("p", "discovery-announcement");
    announcement.setAttribute("role", "status");
    panel.append(actions, help, storageMessage);
    widget.append(launcher, panel, announcement);
    const skipLink = document.querySelector("body > .skip-link");
    if (skipLink) skipLink.after(widget);
    else document.body.prepend(widget);

    // The overlay is visual only and never intercepts clicks or keyboard input
    const layer = makeElement("div", "discovery-overlay");
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);

    function save() {
        try {
            localStorage.setItem(storageKey, JSON.stringify({
                enabled,
                sound: soundEnabled,
                elements: [...found.elements],
                attributes: [...found.attributes]
            }));
        } catch {
            storageAvailable = false;
            storageMessage.hidden = false;
        }
    }

    function pageElements() {
        return [...document.body.querySelectorAll("*")].filter(node =>
            !widget.contains(node) && !layer.contains(node) &&
            !node.classList.contains("skip-link") && catalogue.elements.has(node.localName) &&
            node.getClientRects().length > 0 && getComputedStyle(node).visibility !== "hidden"
        );
    }

    function scheduleDraw() {
        if (drawing) return;
        drawing = true;
        requestAnimationFrame(() => {
            drawing = false;
            draw();
        });
    }

    function makeBadge(node) {
        const badge = makeElement("span", "discovery-outline-label");
        const tag = makeElement("span", "discovery-tag-token", `<${node.localName}`);
        tag.classList.toggle("is-found", found.elements.has(node.localName));
        badge.append(tag);
        for (const attribute of node.attributes) {
            let value = attribute.value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
            if (value.length > 80) value = `${value.slice(0, 80)}…`;
            const token = makeElement("span", "discovery-attribute-token", ` ${attribute.name}="${value}"`);
            token.classList.toggle("is-found", found.attributes.has(attribute.name));
            badge.append(token);
        }
        badge.append(makeElement("span", "", ">"));
        return badge;
    }

    function draw() {
        layer.replaceChildren();
        layer.hidden = !enabled;
        if (!enabled || !highlighted || !highlighted.isConnected) {
            pulseNextDraw = false;
            return;
        }
        const rect = highlighted.getBoundingClientRect();
        if (rect.width < 4 || rect.height < 4 || rect.bottom < 0 || rect.top > innerHeight || rect.right < 0 || rect.left > innerWidth) {
            pulseNextDraw = false;
            return;
        }
        const outline = makeElement("div", "discovery-outline");
        const trackedAttributes = [...highlighted.attributes].filter(attribute => catalogue.attributes.has(attribute.name));
        const allFound = found.elements.has(highlighted.localName) && trackedAttributes.every(attribute => found.attributes.has(attribute.name));
        outline.classList.toggle("is-found", allFound);
        outline.classList.toggle("is-celebrating", pulseNextDraw);
        pulseNextDraw = false;
        Object.assign(outline.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        const badge = makeBadge(highlighted);
        outline.append(badge);
        layer.append(outline);
        const badgeRect = badge.getBoundingClientRect();
        const labelLeft = Math.max(4, Math.min(rect.left + 4, innerWidth - badgeRect.width - 4));
        let labelTop = rect.top + 4;
        if (rect.height < 60 || rect.width < 180) {
            const above = rect.top - badgeRect.height - 6;
            labelTop = above >= 4 ? above : rect.bottom + 6;
        }
        labelTop = Math.max(4, Math.min(labelTop, innerHeight - badgeRect.height - 4));
        badge.style.left = `${labelLeft}px`;
        badge.style.top = `${labelTop}px`;
    }

    function addSnippet(text, items) {
        // Read examples as text instead of executing their markup
        for (const match of text.matchAll(/<\/?([a-z][\w-]*)(?=[\s/>])([^<>]*?)\/?\s*>/gi)) {
            const tag = match[1].toLowerCase();
            if (catalogue.elements.has(tag)) items.elements.add(tag);
            for (const attribute of match[2].matchAll(/(?:^|\s)([a-z_:][\w:.-]*)(?=\s*(?:=|\s|\/|$))/gi)) {
                const name = attribute[1].toLowerCase();
                if (catalogue.attributes.has(name)) items.attributes.add(name);
            }
        }
        const name = text.trim().toLowerCase();
        if (/^[a-z][\w-]*$/.test(name)) {
            if (catalogue.elements.has(name)) items.elements.add(name);
            if (catalogue.attributes.has(name)) items.attributes.add(name);
        }
    }

    function collect(node) {
        const items = { elements: new Set(), attributes: new Set() };
        const add = element => {
            if (catalogue.elements.has(element.localName)) items.elements.add(element.localName);
            for (const attribute of element.attributes) {
                if (catalogue.attributes.has(attribute.name)) items.attributes.add(attribute.name);
            }
        };
        add(node);
        // Some supporting elements have no box to hover over, so discover them with their visible parent
        const supporting = "br, wbr, datalist, optgroup, option, selectedcontent, colgroup, col, source, track, area, template, slot, noscript";
        node.querySelectorAll(supporting).forEach(element => {
            add(element);
            if (element.localName === "template") element.content.querySelectorAll("*").forEach(add);
        });
        if (node.localName === "input" && node.hasAttribute("list")) {
            const list = document.getElementById(node.getAttribute("list"));
            if (list && list.localName === "datalist") {
                add(list);
                list.querySelectorAll("option").forEach(add);
            }
        }
        if (node.localName === "code") addSnippet(node.textContent, items);
        if (node.localName === "pre") node.querySelectorAll("code").forEach(child => addSnippet(child.textContent, items));
        return items;
    }

    function updateProgress() {
        launcherWide.textContent = enabled ? "Discover HTML · On" : "Discover HTML";
        launcher.setAttribute("aria-label", `Discovery mode ${enabled ? "on" : "off"}`);
        toggleState.textContent = enabled ? "On" : "Off";
        toggle.setAttribute("aria-checked", String(enabled));
        soundToggle.textContent = `Sound: ${soundEnabled ? "On" : "Off"}`;
        soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        for (const kind of ["elements", "attributes"]) {
            const { count, bar, fill } = progressItems[kind];
            count.textContent = `${found[kind].size} / ${catalogue[kind].size}`;
            count.classList.toggle("is-found", found[kind].size > 0);
            bar.value = found[kind].size;
            fill.style.width = `${found[kind].size / catalogue[kind].size * 100}%`;
        }
    }

    function prepareAudio() {
        if (!soundEnabled) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            audioContext ||= new AudioContext();
            if (audioContext.state === "suspended") audioContext.resume().catch(() => { });
        } catch {
            // Discovery still works when audio is unavailable
        }
    }

    function playDiscoverySound() {
        if (!soundEnabled || !audioContext) return;
        try {
            if (audioContext.state === "suspended") audioContext.resume().catch(() => { });
            const now = Date.now();
            if (now - lastSoundTime < 100) return;
            lastSoundTime = now;
            const start = audioContext.currentTime;
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(660, start);
            oscillator.frequency.exponentialRampToValueAtTime(880, start + 0.12);
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.035, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.18);
        } catch {
            // Discovery still works when audio is unavailable
        }
    }

    function discover(node, announce = false, clicked = false, hovered = false) {
        if (!enabled || !node) return;
        const items = collect(node);
        const changedKinds = new Set();
        for (const kind of ["elements", "attributes"]) {
            for (const name of items[kind]) {
                if (!found[kind].has(name)) {
                    found[kind].add(name);
                    changedKinds.add(kind);
                }
            }
        }
        if (changedKinds.size) {
            save();
            updateProgress();
            for (const kind of changedKinds) {
                const track = progressItems[kind].track;
                track.classList.remove("is-celebrating");
                // Restart the animation when discoveries happen close together
                void track.offsetWidth;
                track.classList.add("is-celebrating");
            }
            if (highlighted === node) pulseNextDraw = true;
            scheduleDraw();
            if (hovered) playDiscoverySound();
        }
        if (clicked && catalogue.elements.has(node.localName)) {
            highlighted = node;
            pulseNextDraw = true;
            scheduleDraw();
            prepareAudio();
            playDiscoverySound();
        }
        if (announce) {
            const names = [...node.attributes].map(attribute => attribute.name);
            const description = names.length ? `Attributes: ${names.slice(0, 6).join(", ")}${names.length > 6 ? `, and ${names.length - 6} more` : ""}.` : "No attributes.";
            announcement.textContent = `${node.localName} element. ${description}`;
        }
    }

    launcher.addEventListener("click", () => {
        prepareAudio();
        if (panel.hidden) document.dispatchEvent(new Event("discovery:open"));
        panel.hidden = !panel.hidden;
        launcher.setAttribute("aria-expanded", String(!panel.hidden));
    });
    document.addEventListener("site-menu:open", () => {
        if (panel.contains(document.activeElement)) document.querySelector(".site-menu-button")?.focus();
        panel.hidden = true;
        launcher.setAttribute("aria-expanded", "false");
    });
    widget.addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) {
            event.preventDefault();
            panel.hidden = true;
            launcher.setAttribute("aria-expanded", "false");
            launcher.focus();
        }
        if (enabled && event.target === toggle && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
            event.preventDefault();
            const elements = pageElements();
            if (!elements.length) return;
            const direction = event.key === "ArrowDown" ? 1 : -1;
            let index = elements.indexOf(keyboardSelection);
            index = index < 0 ? (direction > 0 ? 0 : elements.length - 1) : Math.max(0, Math.min(elements.length - 1, index + direction));
            keyboardSelection = highlighted = elements[index];
            highlighted.scrollIntoView({ block: "center", inline: "nearest" });
            scheduleDraw();
            discover(highlighted, true);
        }
    });
    toggle.addEventListener("click", () => {
        enabled = !enabled;
        if (enabled) prepareAudio();
        if (!enabled) {
            clearTimeout(hoverTimer);
            highlighted = keyboardSelection = null;
        }
        save();
        updateProgress();
        scheduleDraw();
        announcement.textContent = `Discovery mode ${enabled ? "on" : "off"}.`;
    });
    soundToggle.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        if (soundEnabled) prepareAudio();
        save();
        updateProgress();
        announcement.textContent = `Discovery sound ${soundEnabled ? "on" : "off"}.`;
    });
    resetButton.addEventListener("click", () => {
        clearTimeout(hoverTimer);
        pulseNextDraw = false;
        for (const kind of ["elements", "attributes"]) {
            found[kind].clear();
            progressItems[kind].track.classList.remove("is-celebrating");
        }
        save();
        updateProgress();
        scheduleDraw();
        announcement.textContent = "Progress reset. No elements or attributes found.";
    });
    document.body.addEventListener("pointerover", event => {
        if (!enabled || event.pointerType !== "mouse" || widget.contains(event.target) || layer.contains(event.target)) return;
        const node = event.target;
        if (!catalogue.elements.has(node.localName)) return;
        highlighted = node;
        scheduleDraw();
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => discover(node, false, false, true), 500);
    });
    document.body.addEventListener("pointerout", event => {
        if (!widget.contains(event.target)) {
            clearTimeout(hoverTimer);
            if (event.target === highlighted) {
                highlighted = null;
                scheduleDraw();
            }
        }
    });
    document.body.addEventListener("click", event => {
        if (enabled && !widget.contains(event.target) && !layer.contains(event.target)) discover(event.target, false, true);
    });
    document.body.addEventListener("focusin", event => {
        if (enabled && !widget.contains(event.target) && !layer.contains(event.target)) {
            highlighted = keyboardSelection = event.target;
            scheduleDraw();
            clearTimeout(hoverTimer);
            hoverTimer = setTimeout(() => discover(event.target), 500);
        }
    });
    document.body.addEventListener("focusout", event => {
        if (event.target === highlighted) {
            clearTimeout(hoverTimer);
            highlighted = null;
            scheduleDraw();
        }
    });
    window.addEventListener("storage", event => {
        if (event.key !== storageKey || !event.newValue) return;
        try {
            const progress = JSON.parse(event.newValue);
            if (!Array.isArray(progress.elements) || !Array.isArray(progress.attributes)) return;
            clearTimeout(hoverTimer);
            pulseNextDraw = false;
            for (const kind of ["elements", "attributes"]) {
                found[kind].clear();
                progress[kind].forEach(name => {
                    if (catalogue[kind].has(name)) found[kind].add(name);
                });
            }
            updateProgress();
            scheduleDraw();
        } catch {
            // Ignore invalid data from another tab
        }
    });
    window.addEventListener("scroll", scheduleDraw, true);
    window.addEventListener("resize", scheduleDraw);
    document.body.addEventListener("toggle", scheduleDraw, true);
    updateProgress();
    scheduleDraw();
})();