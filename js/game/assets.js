// ============================================================
// assets.js -- ported from assets.py
// ============================================================
defineModule("assets", function (__M) {
"use strict";
let _img_cache, _font_cache, _btn_missing, ASSET_DIR, BG_DIR, BUTTON_DIR, ENTITY_DIR, FONT_NAME, FX_DIR, ITEM_DIR, PLACEHOLDER_COL, PORTRAIT_DIR, PREVIEW_DIR, SPECUI_DIR;
py.exports(__M, {
    _img_cache: [() => _img_cache, (v) => { _img_cache = v; }],
    _font_cache: [() => _font_cache, (v) => { _font_cache = v; }],
    ensure_dirs: [() => ensure_dirs, null],
    font: [() => font, null],
    make_placeholder: [() => make_placeholder, null],
    load_image: [() => load_image, null],
    icon: [() => icon, null],
    Animation: [() => Animation, null],
    load_anim: [() => load_anim, null],
    _btn_missing: [() => _btn_missing, (v) => { _btn_missing = v; }],
    button_image: [() => button_image, null],
    ASSET_DIR: [() => ASSET_DIR, (v) => { ASSET_DIR = v; }],
    BG_DIR: [() => BG_DIR, (v) => { BG_DIR = v; }],
    BUTTON_DIR: [() => BUTTON_DIR, (v) => { BUTTON_DIR = v; }],
    ENTITY_DIR: [() => ENTITY_DIR, (v) => { ENTITY_DIR = v; }],
    FONT_NAME: [() => FONT_NAME, (v) => { FONT_NAME = v; }],
    FX_DIR: [() => FX_DIR, (v) => { FX_DIR = v; }],
    ITEM_DIR: [() => ITEM_DIR, (v) => { ITEM_DIR = v; }],
    PLACEHOLDER_COL: [() => PLACEHOLDER_COL, (v) => { PLACEHOLDER_COL = v; }],
    PORTRAIT_DIR: [() => PORTRAIT_DIR, (v) => { PORTRAIT_DIR = v; }],
    PREVIEW_DIR: [() => PREVIEW_DIR, (v) => { PREVIEW_DIR = v; }],
    SPECUI_DIR: [() => SPECUI_DIR, (v) => { SPECUI_DIR = v; }],
});

// ============================================================
// assets.py  --  loading, placeholders, animation
// ============================================================
({ ASSET_DIR, BG_DIR, BUTTON_DIR, ENTITY_DIR, FONT_NAME, FX_DIR, ITEM_DIR, PLACEHOLDER_COL, PORTRAIT_DIR, PREVIEW_DIR, SPECUI_DIR } = requireModule("settings"));
_img_cache = py.dict();
_font_cache = py.dict();

function ensure_dirs() {
    let d;
    for (d of [ASSET_DIR, SPECUI_DIR, ITEM_DIR, ENTITY_DIR, BG_DIR, FX_DIR, PORTRAIT_DIR, PREVIEW_DIR, BUTTON_DIR]) {
        py.os.makedirs(d, undefined, true);
    }
}

function font(size, bold = false) {
    let f, key;
    key = [size, bold];
    if (!py.contains(_font_cache, key)) {
        if (py.bool(FONT_NAME) && py.bool(py.os.path.exists(FONT_NAME))) {
            f = pygame.font.Font(FONT_NAME, size);
        } else {
            f = pygame.font.SysFont("consolas,dejavusansmono,menlo,monospace", size, bold);
        }
        py.setitem(_font_cache, key, f);
    }
    return py.get(_font_cache, key);
}

function make_placeholder(size, label, color = PLACEHOLDER_COL) {
    let f, h, k, s, t, w;
    [w, h] = [py.max(8, py.int(py.get(size, 0))), py.max(8, py.int(py.get(size, 1)))];
    s = new pygame.Surface([w, h], pygame.SRCALPHA);
    s.fill([py.get(color, 0), py.get(color, 1), py.get(color, 2), 232]);
    for (k of py.range(-h, w, 20)) {
        pygame.draw.line(s, [255, 255, 255, 20], [k, 0], [k + h, h], 2);
    }
    pygame.draw.rect(s, [255, 255, 255, 64], [0, 0, w, h], 2);
    f = font(py.max(9, py.min(16, Math.floor(h / 7))));
    t = f.render(py.slice(py.str(label), null, 24), true, [255, 255, 255]);
    if (t.get_width() < w - 6) {
        s.blit(t, [Math.floor(w / 2) - Math.floor(t.get_width() / 2), Math.floor(h / 2) - Math.floor(t.get_height() / 2)]);
    }
    return s;
}

function load_image(path, size = null, label = null, color = PLACEHOLDER_COL) {
    let img, key, nice;
    key = [path, size];
    if (py.contains(_img_cache, key)) {
        return py.get(_img_cache, key);
    }
    img = null;
    if (py.bool(py.os.path.exists(path))) {
        try {
            img = pygame.image.load(path).convert_alpha();
            if (py.bool(size)) {
                img = pygame.transform.smoothscale(img, [py.int(py.get(size, 0)), py.int(py.get(size, 1))]);
            }
        } catch (__e1) {
            py.__lastError = __e1;
            img = null;
        }
    }
    if (img == null) {
        nice = py.or(label, () => py.get(py.os.path.splitext(py.os.path.basename(path)), 0));
        img = make_placeholder(py.or(size, () => [96, 96]), nice, color);
    }
    py.setitem(_img_cache, key, img);
    return img;
}

function icon(name, size = [52, 52]) {
    return load_image(py.fmt("%s/%s.png", [ITEM_DIR, name], true), size, py.slice(name, null, 8), [46, 44, 72]);
}

class Animation extends PyObject {
    __init__(frames, fps = 8, loop = true) {
        const self = this;
        self.frames = py.bool(frames) ? frames : [make_placeholder([96, 96], "?")];
        [self.fps, self.loop] = [fps, loop];
        [self.t, self.i, self.done] = [0.0, 0, false];
    }

    reset() {
        const self = this;
        [self.t, self.i, self.done] = [0.0, 0, false];
    }

    update(dt) {
        const self = this;
        let step;
        if (py.bool(self.done) || py.len(self.frames) <= 1) {
            return;
        }
        self.t = py.iadd(self.t, dt);
        step = py.int(py.mul(self.t, self.fps));
        if (py.bool(step)) {
            self.t -= step / self.fps;
            self.i += step;
            if (self.i >= py.len(self.frames)) {
                if (py.bool(self.loop)) {
                    self.i = py.mod(self.i, py.len(self.frames));
                } else {
                    self.i = py.len(self.frames) - 1;
                    self.done = true;
                }
            }
        }
    }

    image() {
        const self = this;
        return py.get(self.frames, self.i);
    }
}

function load_anim(folder, name, size, fps = 8, loop = true, color = PLACEHOLDER_COL) {
    // name_0.png,name_1.png... -> animated | name.png -> static | else placeholder
    let frames, i, p;
    [frames, i] = [[], 0];
    while (true) {
        p = py.os.path.join(folder, py.fmt("%s_%d.png", [name, i], true));
        if (py.bool(py.os.path.exists(p))) {
            frames.append(load_image(p, size));
            i += 1;
        } else {
            break;
        }
    }
    if (!py.bool(frames)) {
        p = py.os.path.join(folder, py.fmt("%s.png", name));
        frames = [load_image(p, size, name, color)];
    }
    return new Animation(frames, fps, loop);
}

_btn_missing = py.set();

function button_image(img_id, size, state = "idle") {
    /*
     * Looks for, in order:
     *     buttons/<id>_press.png      (state == 'press')
     *     buttons/<id>_hover.png      (state == 'hover')
     *     buttons/<id>.png
     *     buttons/btn_default_<state>.png
     *     buttons/btn_default.png
     * Returns None if nothing exists -> caller draws the procedural look.
     *
     */
    let ck, im, key, names, nm, p;
    if (!py.bool(img_id)) {
        img_id = "btn_default";
    }
    names = [];
    if (state !== "idle") {
        names.append(py.fmt("%s_%s", [img_id, state], true));
    }
    names.append(img_id);
    if (img_id !== "btn_default") {
        if (state !== "idle") {
            names.append(py.fmt("btn_default_%s", state));
        }
        names.append("btn_default");
    }
    for (nm of py.iter(names)) {
        key = [nm, py.tuple(size)];
        if (py.contains(_btn_missing, key)) {
            continue;
        }
        p = py.os.path.join(BUTTON_DIR, nm + ".png");
        if (py.bool(py.os.path.exists(p))) {
            ck = ["BTN::" + p, py.tuple(size)];
            if (py.contains(_img_cache, ck)) {
                return py.get(_img_cache, ck);
            }
            try {
                im = pygame.image.load(p).convert_alpha();
                im = pygame.transform.smoothscale(im, [py.int(py.get(size, 0)), py.int(py.get(size, 1))]);
                py.setitem(_img_cache, ck, im);
                return im;
            } catch (__e2) {
                py.__lastError = __e2;
            }
        }
        _btn_missing.add(key);
    }
    return null;
}
});
