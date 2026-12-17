// ============================================================
// boot.js  --  starts the game in the page
//   * picks a render scale so text is sharp on phones
//   * fits the 1120x640 canvas to the window
//   * turns mouse / touch / keyboard into pygame events
//   * loads the font, then runs main.js
// ============================================================
"use strict";

(function () {
    const W = 1120, H = 640;
    const canvas = document.getElementById("game");
    const stage = document.getElementById("stage");
    const rotate = document.getElementById("rotate");
    const errBox = document.getElementById("error");

    // ---- sizing ---------------------------------------------------
    function fitSize() {
        const vw = window.innerWidth, vh = window.innerHeight;
        const s = Math.min(vw / W, vh / H);
        return { css: s, w: Math.floor(W * s), h: Math.floor(H * s) };
    }
    function layout() {
        const f = fitSize();
        canvas.style.width = f.w + "px";
        canvas.style.height = f.h + "px";
        rotate.style.display = (window.innerHeight > window.innerWidth * 1.05) ? "flex" : "none";
    }
    // device pixels per game pixel, chosen once (canvases are sized by it)
    (function pickScale() {
        const f = fitSize();
        const dpr = window.devicePixelRatio || 1;
        const want = Math.max(f.css * dpr, 1);
        pygame.SCALE = Math.min(2, Math.ceil(want * 4) / 4);
    })();
    pygame.__canvas = canvas;
    window.addEventListener("resize", layout);
    window.addEventListener("orientationchange", () => setTimeout(layout, 120));
    layout();

    // ---- input ------------------------------------------------------
    function toGame(ev) {
        const r = canvas.getBoundingClientRect();
        const x = (ev.clientX - r.left) * W / r.width;
        const y = (ev.clientY - r.top) * H / r.height;
        return [Math.floor(x), Math.floor(y)];
    }
    function push(e) { pygame.__events.push(e); }

    // touch: a drag that moves far enough becomes scrolling instead of a tap
    const SCROLL_START = 14;
    const WHEEL_STEP = 56;
    let touch = null;       // { id, x0, y0, lastY, scrolling, pos0 }

    canvas.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
        const pos = toGame(ev);
        pygame.__mouse = pos;
        pygame.__mouseDown = true;
        // the touch keypad shows only while a finger is being used
        pygame.touchMode = ev.pointerType !== "mouse";
        if (ev.pointerType !== "mouse") {
            touch = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, lastY: ev.clientY, acc: 0, scrolling: false, pos0: pos };
            maybeFullscreen();
        }
        push({ type: pygame.MOUSEMOTION, pos: pos, rel: [0, 0], buttons: [0, 0, 0] });
        push({ type: pygame.MOUSEBUTTONDOWN, pos: pos, button: 1 });
    });
    canvas.addEventListener("pointermove", (ev) => {
        const pos = toGame(ev);
        if (touch && ev.pointerId === touch.id) {
            const dy = ev.clientY - touch.y0, dx = ev.clientX - touch.x0;
            if (!touch.scrolling && Math.abs(dy) > SCROLL_START && Math.abs(dy) > Math.abs(dx)) {
                // cancel the press: release far away, so nothing is clicked
                touch.scrolling = true;
                touch.lastY = touch.y0;
                push({ type: pygame.MOUSEBUTTONUP, pos: [-9999, -9999], button: 1 });
                pygame.__mouseDown = false;
                pygame.__mouse = touch.pos0;
            }
            if (touch.scrolling) {
                // one wheel "notch" per WHEEL_STEP game pixels of finger travel:
                // lists that move a row per notch and lists that move
                // 50-60 px per notch both follow the finger
                const r = canvas.getBoundingClientRect();
                touch.acc += (ev.clientY - touch.lastY) * H / r.height;
                touch.lastY = ev.clientY;
                while (Math.abs(touch.acc) >= WHEEL_STEP) {
                    const y = touch.acc > 0 ? 1 : -1;
                    touch.acc -= y * WHEEL_STEP;
                    push({ type: pygame.MOUSEWHEEL, x: 0, y: y, precise_y: y });
                }
                return;
            }
        }
        const prev = pygame.__mouse;
        pygame.__mouse = pos;
        push({ type: pygame.MOUSEMOTION, pos: pos, rel: [pos[0] - prev[0], pos[1] - prev[1]],
               buttons: [pygame.__mouseDown ? 1 : 0, 0, 0] });
    });
    function pointerEnd(ev) {
        if (touch && ev.pointerId === touch.id) {
            const wasScroll = touch.scrolling;
            touch = null;
            if (!wasScroll) {
                const pos = toGame(ev);
                pygame.__mouse = pos;
                pygame.__mouseDown = false;
                push({ type: pygame.MOUSEBUTTONUP, pos: pos, button: 1 });
            }
            // no hover on touch screens once the finger is up
            pygame.__mouse = [-100, -100];
            push({ type: pygame.MOUSEMOTION, pos: [-100, -100], rel: [0, 0], buttons: [0, 0, 0] });
            return;
        }
        if (ev.button !== 0 && ev.type === "pointerup") return;
        const pos = toGame(ev);
        pygame.__mouse = pos;
        if (pygame.__mouseDown) {
            pygame.__mouseDown = false;
            push({ type: pygame.MOUSEBUTTONUP, pos: pos, button: 1 });
        }
    }
    canvas.addEventListener("pointerup", pointerEnd);
    canvas.addEventListener("pointercancel", pointerEnd);
    canvas.addEventListener("wheel", (ev) => {
        ev.preventDefault();
        let d = ev.deltaY;
        if (ev.deltaMode === 1) d *= 40;
        else if (ev.deltaMode === 2) d *= 600;
        const y = Math.max(-4, Math.min(4, -d / 100));
        push({ type: pygame.MOUSEWHEEL, x: 0, y: y, precise_y: y });
    }, { passive: false });
    canvas.addEventListener("contextmenu", (ev) => ev.preventDefault());

    const KEYMAP = {
        Enter: pygame.K_RETURN, Escape: pygame.K_ESCAPE, Backspace: pygame.K_BACKSPACE,
        Tab: pygame.K_TAB, " ": pygame.K_SPACE, Delete: pygame.K_DELETE,
        ArrowUp: pygame.K_UP, ArrowDown: pygame.K_DOWN, ArrowLeft: pygame.K_LEFT, ArrowRight: pygame.K_RIGHT,
        PageUp: pygame.K_PAGEUP, PageDown: pygame.K_PAGEDOWN, Home: pygame.K_HOME, End: pygame.K_END,
    };
    window.addEventListener("keydown", (ev) => {
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
        pygame.touchMode = false;
        let key = KEYMAP[ev.key];
        if (ev.key === "Enter" && ev.code === "NumpadEnter") key = pygame.K_KP_ENTER;
        let uni = ev.key.length === 1 ? ev.key : "";
        if (key === undefined) {
            if (uni) key = uni.toLowerCase().charCodeAt(0);
            else return;
        }
        if (ev.key === "Enter") uni = "\r";
        else if (ev.key === "Tab") uni = "\t";
        else if (ev.key === "Backspace") uni = "\b";
        else if (ev.key === "Escape") uni = "\x1b";
        ev.preventDefault();
        push({ type: pygame.KEYDOWN, key: key, unicode: uni, mod: 0 });
    });
    window.addEventListener("keyup", (ev) => {
        const key = KEYMAP[ev.key] || (ev.key.length === 1 ? ev.key.toLowerCase().charCodeAt(0) : 0);
        push({ type: pygame.KEYUP, key: key, unicode: "", mod: 0 });
    });

    // On a phone, the first tap goes fullscreen (not when installed as an app)
    let triedFs = false;
    function maybeFullscreen() {
        if (triedFs) return;
        triedFs = true;
        const standalone = window.matchMedia && window.matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;
        if (standalone || document.fullscreenElement) return;
        const el = document.documentElement;
        if (el.requestFullscreen) {
            el.requestFullscreen({ navigationUI: "hide" }).then(() => {
                if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {});
                setTimeout(layout, 150);
            }).catch(() => {});
        }
    }

    // ---- errors ------------------------------------------------------
    function showError(e) {
        console.error(e);
        errBox.style.display = "block";
        errBox.textContent = "Something broke:\n\n" + ((e && (e.stack || e.message)) || String(e)) +
            "\n\nReload the page to try again.";
    }
    window.__showError = showError;
    window.addEventListener("error", (ev) => showError(ev.error || ev.message));
    window.addEventListener("unhandledrejection", (ev) => showError(ev.reason));

    // ---- art ---------------------------------------------------------
    // images listed in asset_list.js; a missing file just stays a placeholder
    function loadAssets() {
        const list = (typeof ASSET_LIST !== "undefined") ? ASSET_LIST : [];
        return Promise.all(list.map((path) => new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                // x.webp is registered as x.png: the game's paths say .png
                const key = path.replace(/^\.\//, "").replace(/\.webp$/, ".png");
                pygame.__images.set(key, img);
                py.assetFiles.add(key);
                resolve();
            };
            img.onerror = () => resolve();
            img.src = path;
        })));
    }

    // the game's own font (settings FONT_NAME). If the file isn't there,
    // the game keeps the bundled monospace font, like the Python version did.
    async function loadFontFiles() {
        const list = (typeof FONT_LIST !== "undefined") ? FONT_LIST : [];
        await Promise.all(list.map(async (path, i) => {
            try {
                const fam = "GameFile" + i;
                const face = new FontFace(fam, "url(" + JSON.stringify(path) + ")");
                await face.load();
                document.fonts.add(face);
                const key = path.replace(/^\.\//, "");
                pygame.__fontFiles.set(key, fam);
                py.assetFiles.add(key);
            } catch (e) { /* missing or unreadable: keep the default font */ }
        }));
    }

    // ---- start -------------------------------------------------------
    async function start() {
        try {
            if (document.fonts && document.fonts.load) {
                await Promise.all([
                    document.fonts.load('16px "GameMono"'),
                    document.fonts.load('bold 16px "GameMono"'),
                ]);
            }
        } catch (e) { /* fall back to the system monospace font */ }
        await Promise.all([loadAssets(), loadFontFiles()]);
        stage.classList.add("ready");
        py.runMain("main");
    }
    start();

    // offline play once the game has been opened online
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
    }
})();
