// ============================================================
// ui.js -- ported from ui.py
// ============================================================
defineModule("ui", function (__M) {
"use strict";
let font, button_image, _reg, _state, _down_name, _released_name, _frame, _uid, draw_text, _shadow_cache, ACCENT, ACCENT2, BAD, BTN_HOVER_EASE, BTN_PRESS_EASE, BTN_PRESS_SCALE, DARK2, DIM, GOLD_COL, GOOD, GREY, LINE, PANEL, PANEL_HI, SCREEN_H, SCREEN_W, SHADOW_MARGIN, STAR_COL, TAB_W, TEXT_MIN_SIZE, WHITE;
py.exports(__M, {
    font: [() => font, (v) => { font = v; }],
    button_image: [() => button_image, (v) => { button_image = v; }],
    _reg: [() => _reg, (v) => { _reg = v; }],
    _state: [() => _state, (v) => { _state = v; }],
    _down_name: [() => _down_name, (v) => { _down_name = v; }],
    _released_name: [() => _released_name, (v) => { _released_name = v; }],
    _frame: [() => _frame, (v) => { _frame = v; }],
    _uid: [() => _uid, (v) => { _uid = v; }],
    _next_uid: [() => _next_uid, null],
    begin_frame: [() => begin_frame, null],
    _st: [() => _st, null],
    _register: [() => _register, null],
    _unregister: [() => _unregister, null],
    _hit_name: [() => _hit_name, null],
    feed: [() => feed, null],
    update_widgets: [() => update_widgets, null],
    clicked: [() => clicked, null],
    is_pressed: [() => is_pressed, null],
    scale_of: [() => scale_of, null],
    hover_of: [() => hover_of, null],
    _rgb: [() => _rgb, null],
    draw_text: [() => draw_text, (v) => { draw_text = v; }],
    elide: [() => elide, null],
    fit_text: [() => fit_text, null],
    _wrap_lines: [() => _wrap_lines, null],
    wrap_text: [() => wrap_text, null],
    text_height: [() => text_height, null],
    row_split: [() => row_split, null],
    panel: [() => panel, null],
    _shadow_cache: [() => _shadow_cache, (v) => { _shadow_cache = v; }],
    shadow: [() => shadow, null],
    bar: [() => bar, null],
    vgrad: [() => vgrad, null],
    scrollbar: [() => scrollbar, null],
    star_poly: [() => star_poly, null],
    draw_stars: [() => draw_stars, null],
    _btn_face: [() => _btn_face, null],
    Button: [() => Button, null],
    drawui: [() => drawui, null],
    checkmousepos: [() => checkmousepos, null],
    MenuList: [() => MenuList, null],
    Tabs: [() => Tabs, null],
    ScrollPanel: [() => ScrollPanel, null],
    Dropdown: [() => Dropdown, null],
    Toast: [() => Toast, null],
    TextInput: [() => TextInput, null],
    ChoiceRow: [() => ChoiceRow, null],
    FloatText: [() => FloatText, null],
    item_card: [() => item_card, null],
    draw_matrix: [() => draw_matrix, null],
    wrap_lines: [() => wrap_lines, null],
    block_height: [() => block_height, null],
    wrap_center: [() => wrap_center, null],
    ACCENT: [() => ACCENT, (v) => { ACCENT = v; }],
    ACCENT2: [() => ACCENT2, (v) => { ACCENT2 = v; }],
    BAD: [() => BAD, (v) => { BAD = v; }],
    BTN_HOVER_EASE: [() => BTN_HOVER_EASE, (v) => { BTN_HOVER_EASE = v; }],
    BTN_PRESS_EASE: [() => BTN_PRESS_EASE, (v) => { BTN_PRESS_EASE = v; }],
    BTN_PRESS_SCALE: [() => BTN_PRESS_SCALE, (v) => { BTN_PRESS_SCALE = v; }],
    DARK2: [() => DARK2, (v) => { DARK2 = v; }],
    DIM: [() => DIM, (v) => { DIM = v; }],
    GOLD_COL: [() => GOLD_COL, (v) => { GOLD_COL = v; }],
    GOOD: [() => GOOD, (v) => { GOOD = v; }],
    GREY: [() => GREY, (v) => { GREY = v; }],
    LINE: [() => LINE, (v) => { LINE = v; }],
    PANEL: [() => PANEL, (v) => { PANEL = v; }],
    PANEL_HI: [() => PANEL_HI, (v) => { PANEL_HI = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    SHADOW_MARGIN: [() => SHADOW_MARGIN, (v) => { SHADOW_MARGIN = v; }],
    STAR_COL: [() => STAR_COL, (v) => { STAR_COL = v; }],
    TAB_W: [() => TAB_W, (v) => { TAB_W = v; }],
    TEXT_MIN_SIZE: [() => TEXT_MIN_SIZE, (v) => { TEXT_MIN_SIZE = v; }],
    WHITE: [() => WHITE, (v) => { WHITE = v; }],
});

// ============================================================
// ui.py  --  FULL REPLACEMENT  (v4.6)
//   image-backed buttons · release-to-activate · eased press
//   smooth scrolling · drop shadows · parallax-aware offsets
//   layered hit-testing · dropdowns
// ============================================================
({ ACCENT, ACCENT2, BAD, BTN_HOVER_EASE, BTN_PRESS_EASE, BTN_PRESS_SCALE, DARK2, DIM, GOLD_COL, GOOD, GREY, LINE, PANEL, PANEL_HI, SCREEN_H, SCREEN_W, SHADOW_MARGIN, STAR_COL, TAB_W, TEXT_MIN_SIZE, WHITE } = requireModule("settings"));
({ font, button_image } = requireModule("assets"));
// ---- widget registry / shared pointer state ----------------------
// name -> {"rect": Rect, "frame": int, "layer": int}
_reg = py.dict();
// name -> {"scale","pressed","hover"}
_state = py.dict();
_down_name = null;
_released_name = null;
_frame = 0;
_uid = [0];

function _next_uid(tag) {
    py.setitem(_uid, 0, py.iadd(py.get(_uid, 0), 1));
    return py.fmt("%s#%d", [tag, py.get(_uid, 0)], true);
}

function begin_frame() {
    // Called once per frame by Game before anything draws.
    let dead, k;
    _frame += 1;
    if (py.mod(_frame, 120) === 0) {
        dead = (() => { const __r = []; for (const [k, v] of _reg.items()) if (_frame - py.get(v, "frame") > 240) __r.push(k); return __r; })();
        for (k of py.iter(dead)) {
            _reg.pop(k, null);
            _state.pop(k, null);
        }
    }
}

function _st(name) {
    let s;
    s = _state.get(name);
    if (s == null) {
        s = py.dict({scale: 1.0, pressed: false, hover: 0.0});
        py.setitem(_state, name, s);
    }
    return s;
}

function _register(name, rect, layer = 0) {
    // layer > 0 sits above everything at layer 0 (overlays, dropdowns).
    let r;
    r = _reg.get(name);
    if (r == null) {
        py.setitem(_reg, name, py.dict({rect: pygame.Rect(rect), frame: _frame, layer: layer}));
    } else {
        py.setitem(r, "rect", pygame.Rect(rect));
        py.setitem(r, "frame", _frame);
        py.setitem(r, "layer", layer);
    }
}

function _unregister(prefix) {
    // Forget every widget whose name starts with prefix (closed overlays).
    let k;
    for (k of py.iter((() => { const __r = []; for (const k of py.iter(_reg)) if (k.startswith(prefix)) __r.push(k); return __r; })())) {
        _reg.pop(k, null);
    }
}

function _hit_name(pos) {
    // Top-most live widget under pos: highest layer, then most recent.
    let best, bkey, key, name, r;
    [best, bkey] = [null, null];
    for ([name, r] of _reg.items()) {
        if (_frame - py.get(r, "frame") > 3) {
            continue;
        }
        key = [r.get("layer", 0), py.get(r, "frame")];
        if ((bkey == null || py.ge(key, bkey)) && py.get(r, "rect").collidepoint(pos)) {
            [best, bkey] = [name, key];
        }
    }
    return best;
}

function feed(e) {
    // Game feeds EVERY event here before the scene sees it.
    let s;
    if (py.eq(e.type, pygame.MOUSEBUTTONDOWN) && e.button === 1) {
        _released_name = null;
        _down_name = _hit_name(e.pos);
        if (py.bool(_down_name)) {
            py.setitem(_st(_down_name), "pressed", true);
        }
    } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
        _released_name = _down_name;
        for (s of _state.values()) {
            py.setitem(s, "pressed", false);
        }
        _down_name = null;
    }
}

function update_widgets(dt) {
    /*
     * Ease every button toward its target look: sunk while held, lit while
     * hovered. Exponential approach, so it settles without ringing.
     *
     */
    let hot, kh, kp, name, s, target;
    dt = py.min(dt, 0.05);
    hot = _hit_name(pygame.mouse.get_pos());
    kp = 1.0 - py.math.exp(-BTN_PRESS_EASE * dt);
    kh = 1.0 - py.math.exp(-BTN_HOVER_EASE * dt);
    for ([name, s] of _state.items()) {
        target = py.bool(py.get(s, "pressed")) ? BTN_PRESS_SCALE : 1.0;
        py.setitem(s, "scale", py.iadd(py.get(s, "scale"), (target - py.get(s, "scale")) * kp));
        py.setitem(s, "hover", py.iadd(py.get(s, "hover"), ((py.eq(name, hot) ? 1.0 : 0.0) - py.get(s, "hover")) * kh));
    }
}

function clicked(name, e) {
    /*
     * TRUE only when the mouse is RELEASED on `name` AND the press began
     * on `name`. Dragging in from elsewhere never activates anything.
     *
     */
    let r;
    if (py.ne(e.type, pygame.MOUSEBUTTONUP) || e.button !== 1) {
        return false;
    }
    if (py.ne(_released_name, name)) {
        return false;
    }
    r = _reg.get(name);
    return py.bool(py.and(r, () => py.get(r, "rect").collidepoint(e.pos)));
}

function is_pressed(name) {
    return py.get(_st(name), "pressed");
}

function scale_of(name) {
    return py.get(_st(name), "scale");
}

function hover_of(name) {
    return py.get(_st(name), "hover");
}

// ---- drawing primitives ------------------------------------------
function _rgb(c) {
    c = py.tuple(c);
    return py.len(c) >= 3 ? py.slice(c, null, 3) : [255, 255, 255];
}

draw_text = function draw_text(surf, text, x, y, size = 20, col = WHITE, center = false, right = false, midleft = false, bold = false, alpha = 255) {
    let f, r, t;
    f = font(py.max(6, py.int(size)), bold);
    t = f.render(py.str(text), true, _rgb(col));
    if (alpha < 255) {
        t.set_alpha(alpha);
    }
    r = t.get_rect();
    if (py.bool(center)) {
        r.center = [x, y];
    } else if (py.bool(right)) {
        r.midright = [x, y];
    } else if (py.bool(midleft)) {
        r.midleft = [x, y];
    } else {
        r.topleft = [x, y];
    }
    surf.blit(t, r);
    return r;
};

function elide(text, size, max_w, bold = false) {
    // Trim with an ellipsis until it fits max_w.
    let f, t;
    f = font(py.max(6, py.int(size)), bold);
    t = py.str(text);
    if (py.get(f.size(t), 0) <= max_w) {
        return t;
    }
    while (py.bool(t) && py.get(f.size(t + "..."), 0) > max_w) {
        t = py.slice(t, null, -1);
    }
    return py.bool(t) ? t + "..." : "...";
}

draw_text = function draw_text(surf, text, x, y, size = 20, col = WHITE, center = false, right = false, midleft = false, bold = false, alpha = 255, max_w = null) {
    // max_w auto-elides. Nothing can silently run past its budget.
    let f, r, surf_t, t;
    size = py.max(6, py.int(size));
    t = py.str(text);
    if (max_w != null) {
        t = elide(t, size, max_w, bold);
    }
    f = font(size, bold);
    surf_t = f.render(t, true, _rgb(col));
    if (alpha < 255) {
        surf_t.set_alpha(alpha);
    }
    r = surf_t.get_rect();
    if (py.bool(center)) {
        r.center = [x, y];
    } else if (py.bool(right)) {
        r.midright = [x, y];
    } else if (py.bool(midleft)) {
        r.midleft = [x, y];
    } else {
        r.topleft = [x, y];
    }
    surf.blit(surf_t, r);
    return r;
};

function fit_text(surf, text, x, y, max_w, size = 20, col = WHITE, min_size = null, bold = false, center = false, right = false, midleft = false, alpha = 255) {
    // Shrink the font until it fits, then elide as a last resort.
    let s, t;
    min_size = min_size == null ? TEXT_MIN_SIZE : min_size;
    s = py.max(6, py.int(size));
    t = py.str(text);
    while (s > min_size && py.get(font(s, bold).size(t), 0) > max_w) {
        s -= 1;
    }
    return draw_text(surf, t, x, y, s, col, center, right, midleft, bold, alpha, max_w);
}

function _wrap_lines(text, width, size, bold = false) {
    // Split into drawable lines. Honours explicit \n and long words.
    let cut, f, line, out, para, test, w;
    f = font(py.max(6, py.int(size)), bold);
    out = [];
    for (para of py.iter(py.split(py.str(text).replaceAll("\r", ""), "\n"))) {
        para = para.strip();
        if (!py.bool(para)) {
            out.append("");
            continue;
        }
        line = "";
        for (w of py.iter(py.split(para, " "))) {
            if (!py.bool(w)) {
                continue;
            }
            test = py.add(line + " ", w).strip();
            if (py.get(f.size(test), 0) <= width || !py.bool(line)) {
                line = test;
                continue;
            }
            out.append(line);
            // a single word wider than the box gets hard-broken
            while (py.get(f.size(w), 0) > width && py.len(w) > 1) {
                cut = py.len(w);
                while (cut > 1 && py.get(f.size(py.slice(w, null, cut)), 0) > width) {
                    cut -= 1;
                }
                out.append(py.slice(w, null, cut));
                w = py.slice(w, cut);
            }
            line = w;
        }
        if (py.bool(line)) {
            out.append(line);
        }
    }
    return out;
}

function wrap_text(surf, text, x, y, width, size = 18, col = WHITE, gap = 5, max_lines = 99, bold = false, max_y = null) {
    /*
     * Returns the TRUE bottom y of what was drawn, so callers can chain
     * safely. max_y hard-stops drawing before a boundary.
     *
     */
    let f, lh, lines, ln, yy;
    size = py.max(6, py.int(size));
    f = font(size, bold);
    lh = f.get_height() + gap;
    lines = _wrap_lines(text, width, size, bold);
    if (py.len(lines) > max_lines) {
        lines = py.slice(lines, null, max_lines);
        if (py.bool(lines)) {
            py.setitem(lines, -1, elide(py.get(lines, -1) + " ...", size, width, bold));
        }
    }
    yy = y;
    for (ln of py.iter(lines)) {
        if (max_y != null && yy + f.get_height() > max_y) {
            break;
        }
        if (py.bool(ln)) {
            surf.blit(f.render(ln, true, _rgb(col)), [x, yy]);
        }
        yy += lh;
    }
    return yy;
}

function text_height(text, width, size = 18, gap = 5, max_lines = 99, bold = false) {
    // Measure a wrapped block WITHOUT drawing it. Use it to reserve space.
    let n;
    size = py.max(6, py.int(size));
    n = py.min(max_lines, py.len(_wrap_lines(text, width, size, bold)));
    return n * (font(size, bold).get_height() + gap);
}

function row_split(total_w, right_text, right_size, pad = 14, bold = false) {
    // Width budget for a left label sharing a row with a right label.
    let rw;
    rw = py.get(font(py.max(6, py.int(right_size)), bold).size(py.str(right_text)), 0);
    return py.max(24, total_w - rw - pad * 2);
}

function panel(surf, rect, col = PANEL, border = LINE, radius = 10, width = 2) {
    pygame.draw.rect(surf, _rgb(col), rect, undefined, radius);
    if (py.bool(width) && py.bool(border)) {
        pygame.draw.rect(surf, _rgb(border), rect, width, radius);
    }
}

_shadow_cache = py.dict();

function shadow(surf, rect, margin = SHADOW_MARGIN, radius = 18, alpha = 118, drop = 5) {
    // Soft translucent rounded shadow sitting UNDER a panel.
    let a, f, i, key, layers, pad, r, s;
    r = pygame.Rect(rect).inflate(margin * 2, margin * 2);
    r.y += drop;
    key = [r.w, r.h, radius, alpha, margin];
    s = _shadow_cache.get(key);
    if (s == null) {
        s = new pygame.Surface([r.w, r.h], pygame.SRCALPHA);
        layers = py.max(3, Math.floor(margin / 3));
        for (i of py.range(layers)) {
            f = i / py.float(layers);
            pad = py.int(margin * f);
            a = py.int(alpha * (1.0 - f) / layers * 2.6);
            if (a <= 0) {
                continue;
            }
            pygame.draw.rect(s, [0, 0, 0, a], pygame.Rect(pad, pad, r.w - pad * 2, r.h - pad * 2), undefined, radius + margin - pad);
        }
        py.setitem(_shadow_cache, key, s);
    }
    surf.blit(s, r);
}

function bar(surf, rect, frac, fg, bg = [38, 40, 54], border = LINE, radius = 6) {
    let inner;
    frac = py.max(0.0, py.min(1.0, frac));
    rect = pygame.Rect(rect);
    pygame.draw.rect(surf, _rgb(bg), rect, undefined, radius);
    inner = pygame.Rect(rect.x, rect.y, py.int(rect.w * frac), rect.h);
    if (inner.w > 3) {
        pygame.draw.rect(surf, _rgb(fg), inner, undefined, radius);
    }
    pygame.draw.rect(surf, _rgb(border), rect, 2, radius);
}

function vgrad(surf, rect, top, bottom) {
    let c, f, i, r;
    r = pygame.Rect(rect);
    for (i of py.range(r.h)) {
        f = i / py.max(1, r.h - 1);
        c = [py.int(py.get(top, 0) + (py.get(bottom, 0) - py.get(top, 0)) * f), py.int(py.get(top, 1) + (py.get(bottom, 1) - py.get(top, 1)) * f), py.int(py.get(top, 2) + (py.get(bottom, 2) - py.get(top, 2)) * f)];
        pygame.draw.line(surf, c, [r.x, r.y + i], [py.bound(r, "right"), r.y + i]);
    }
}

function scrollbar(surf, track, frac_visible, frac_pos) {
    let h, t, y;
    if (frac_visible >= 1.0) {
        return;
    }
    t = pygame.Rect(track);
    pygame.draw.rect(surf, [30, 32, 46], t, undefined, 3);
    h = py.max(28, py.int(t.h * frac_visible));
    y = t.y + py.int((t.h - h) * py.max(0.0, py.min(1.0, frac_pos)));
    pygame.draw.rect(surf, GREY, [t.x, y, t.w, h], undefined, 3);
}

function star_poly(cx, cy, r) {
    let ang, i, pts, rad;
    pts = [];
    for (i of py.range(10)) {
        ang = -py.math.pi / 2 + i * py.math.pi / 5;
        rad = py.mod(i, 2) === 0 ? r : r * 0.44;
        pts.append([cx + rad * py.math.cos(ang), cy + rad * py.math.sin(ang)]);
    }
    return pts;
}

function draw_stars(surf, x, y, n, size = 7, gap = 4, special = false) {
    let col, cx, d, i;
    col = STAR_COL.get(py.bool(special) ? 5 : n, GREY);
    if (py.bool(special)) {
        d = size + 2;
        pygame.draw.polygon(surf, col, [[x + d, y - d], [x + 2 * d, y], [x + d, y + d], [x, y]]);
        draw_text(surf, "SPECIAL", x + 2 * d + 8, y, 12, col, undefined, undefined, true);
        return;
    }
    for (i of py.range(n)) {
        cx = x + size + i * (size * 2 + gap - 4);
        pygame.draw.polygon(surf, col, star_poly(cx, y, size));
    }
}

// ------------------------------------------------------------------
function _btn_face(surf, rect, name, img_id, enabled, accent, bgcolor, selected) {
    // Image if one exists, otherwise the procedural panel.
    let bd, c, h, im, s, state;
    s = _st(name);
    state = py.bool(py.get(s, "pressed")) ? "press" : py.get(s, "hover") > 0.5 ? "hover" : "idle";
    im = py.bool(enabled) ? button_image(img_id, [rect.w, rect.h], state) : null;
    if (im != null) {
        if (py.get(s, "hover") > 0.02 && state === "idle") {
            im = im.copy();
            im.fill([py.int(26 * py.get(s, "hover")), py.int(26 * py.get(s, "hover")), py.int(26 * py.get(s, "hover")), 0], undefined, pygame.BLEND_RGB_ADD);
        }
        surf.blit(im, rect);
        if (py.bool(selected)) {
            pygame.draw.rect(surf, _rgb(accent), rect, 3, 10);
        }
        return true;
    }
    h = py.get(s, "hover");
    if (!py.bool(enabled)) {
        [c, bd] = [[34, 35, 44], LINE];
    } else if (py.bool(selected) || py.bool(py.get(s, "pressed"))) {
        [c, bd] = [PANEL_HI, accent];
    } else {
        c = [py.int(py.get(bgcolor, 0) + (py.get(PANEL_HI, 0) - py.get(bgcolor, 0)) * h), py.int(py.get(bgcolor, 1) + (py.get(PANEL_HI, 1) - py.get(bgcolor, 1)) * h), py.int(py.get(bgcolor, 2) + (py.get(PANEL_HI, 2) - py.get(bgcolor, 2)) * h)];
        bd = [py.int(py.get(LINE, 0) + (py.get(accent, 0) - py.get(LINE, 0)) * h), py.int(py.get(LINE, 1) + (py.get(accent, 1) - py.get(LINE, 1)) * h), py.int(py.get(LINE, 2) + (py.get(accent, 2) - py.get(LINE, 2)) * h)];
    }
    panel(surf, rect, c, bd, 10, py.bool(selected) ? 3 : 2);
    return false;
}

class Button extends PyObject {
    /*
     * Immediate-mode friendly: rebuilt every frame, but its press/hover
     * state lives in the module registry keyed by `name`.
     *
     */
    __init__(name, x, y, w, h, text = "", bottom_left = false, enabled = true, txtcolor = WHITE, bgcolor = PANEL, size = 20, accent = ACCENT, selected = false, img = null, offset = [0, 0]) {
        const self = this;
        if (py.bool(bottom_left)) {
            y = SCREEN_H - y - h;
        }
        self.name = name;
        self.rect = pygame.Rect(x, y, w, h);
        [self.text, self.enabled] = [text, enabled];
        [self.txtcolor, self.bgcolor, self.size] = [txtcolor, bgcolor, size];
        [self.accent, self.selected] = [accent, selected];
        self.img = py.or(img, () => name);
        self.offset = offset;
        if (py.bool(enabled)) {
            _register(name, self.rect);
        }
        self.hover = py.get(_st(name), "hover") > 0.5;
    }

    hit(pos) {
        const self = this;
        return py.and(self.enabled, () => self.rect.collidepoint(pos));
    }

    clicked(e) {
        const self = this;
        return py.and(self.enabled, () => clicked(self.name, e));
    }

    update(mouse = null) {
        const self = this;
        // legacy no-op, animation is global
        return self;
    }

    draw(surf) {
        const self = this;
        let dh, dw, r, sc;
        sc = py.bool(self.enabled) ? py.get(_st(self.name), "scale") : 1.0;
        r = self.rect.move(self.offset);
        [dw, dh] = [py.int(r.w * (sc - 1.0)), py.int(r.h * (sc - 1.0))];
        r = r.inflate(dw, dh);
        _btn_face(surf, r, self.name, self.img, self.enabled, self.accent, self.bgcolor, self.selected);
        // label size is FIXED - scaling it made the text jitter as the
        // press eased through integer font sizes
        draw_text(surf, self.text, r.centerx, r.centery, self.size, py.bool(self.enabled) ? self.txtcolor : DIM, true);
    }
}

function drawui(surf, x, y, width, height, name, text = "", txtcolor = WHITE, bgcolor = PANEL, enabled = true, size = 20, img = null, offset = [0, 0]) {
    // Your original signature. Origin = BOTTOM-LEFT corner.
    let b;
    b = new Button(name, x, y, width, height, text, true, enabled, txtcolor, bgcolor, size, undefined, undefined, img, offset);
    b.draw(surf);
    return b;
}

function checkmousepos(name, pos = null) {
    // Legacy hover/containment test. Use clicked() for activation.
    let r;
    r = _reg.get(name);
    return py.bool(py.and(r, () => py.get(r, "rect").collidepoint(py.or(pos, () => pygame.mouse.get_pos()))));
}

// ------------------------------------------------------------------
class MenuList extends PyObject {
    // Vertical nav. Rows are real buttons: image, press, release-click.
    __init__(items, x, y, w = 380, h = 54, gap = 12, size = 22, view_h = null, tag = "menu") {
        const self = this;
        self.items = items;
        [self.x, self.y, self.w, self.h] = [x, y, w, h];
        [self.gap, self.size] = [gap, size];
        self.view_h = view_h;
        self.scroll = 0.0;
        self.scroll_t = 0.0;
        self.i = 0;
        // parallax, visual only
        self.offset = [0, 0];
        self.key = _next_uid(tag);
        self._rects = [];
        self._down_i = null;
        self._snap();
    }

    name_of(k) {
        const self = this;
        return py.fmt("%s:%d", [self.key, k], true);
    }

    total_h() {
        const self = this;
        return py.len(self.items) * (self.h + self.gap) - self.gap;
    }

    viewport() {
        const self = this;
        return py.bool(self.view_h) ? self.view_h : self.total_h();
    }

    max_scroll() {
        const self = this;
        return py.max(0.0, self.total_h() - self.viewport());
    }

    layout() {
        const self = this;
        self._rects = py.range(py.len(self.items)).map((k) => pygame.Rect(self.x, py.int(self.y + k * (self.h + self.gap) - self.scroll), self.w, self.h));
        return self._rects;
    }

    ensure_visible() {
        const self = this;
        let bot, top;
        if (!py.bool(self.view_h)) {
            return;
        }
        top = self.i * (self.h + self.gap);
        bot = top + self.h;
        if (top - self.scroll_t < 0) {
            self.scroll_t = top;
        } else if (bot - self.scroll_t > self.view_h) {
            self.scroll_t = bot - self.view_h;
        }
        self.scroll_t = py.max(0.0, py.min(self.max_scroll(), self.scroll_t));
    }

    _snap() {
        const self = this;
        let _;
        for (_ of py.range(py.len(self.items))) {
            if (py.bool(py.get(self.items, self.i).get("enabled", true))) {
                return;
            }
            self.i = py.mod(self.i + 1, py.len(self.items));
        }
    }

    move(d) {
        const self = this;
        let _;
        for (_ of py.range(py.len(self.items))) {
            self.i = py.mod(self.i + d, py.len(self.items));
            if (py.bool(py.get(self.items, self.i).get("enabled", true))) {
                break;
            }
        }
        self.ensure_visible();
    }

    activate() {
        const self = this;
        let it;
        it = py.get(self.items, self.i);
        if (py.bool(it.get("enabled", true)) && py.bool(it.get("action"))) {
            py.get(it, "action")();
        }
    }

    update(dt) {
        const self = this;
        self.scroll += (self.scroll_t - self.scroll) * py.min(1.0, dt * 15);
        if (py.abs(self.scroll_t - self.scroll) < 0.4) {
            self.scroll = self.scroll_t;
        }
    }

    handle(e) {
        const self = this;
        let it, k, r;
        self.layout();
        if (py.eq(e.type, pygame.KEYDOWN)) {
            if (py.contains([pygame.K_UP, pygame.K_w], e.key)) {
                self.move(-1);
            } else if (py.contains([pygame.K_DOWN, pygame.K_s], e.key)) {
                self.move(1);
            } else if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE], e.key)) {
                self.activate();
            }
        } else if (py.eq(e.type, pygame.MOUSEWHEEL) && py.bool(self.view_h)) {
            self.scroll_t = py.max(0.0, py.min(self.max_scroll(), self.scroll_t - e.y * 64));
        } else if (py.eq(e.type, pygame.MOUSEMOTION)) {
            for ([k, r] of py.enumerate(self._rects)) {
                if (r.collidepoint(e.pos) && py.bool(py.get(self.items, k).get("enabled", true))) {
                    self.i = k;
                }
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for ([k, it] of py.enumerate(self.items)) {
                if (py.bool(it.get("enabled", true)) && py.bool(clicked(self.name_of(k), e))) {
                    self.i = k;
                    self.activate();
                    break;
                }
            }
        }
    }

    draw(s) {
        const self = this;
        let clip, dr, en, it, k, name, ox, oy, r, sc, sel;
        self.layout();
        [ox, oy] = py.unpack(self.offset, 2);
        clip = null;
        if (py.bool(self.view_h)) {
            clip = s.get_clip();
            s.set_clip(pygame.Rect(self.x - 10 + ox, self.y + oy, self.w + 24, self.view_h));
        }
        for ([k, it] of py.enumerate(self.items)) {
            r = py.get(self._rects, k);
            if (py.bool(self.view_h) && (r.bottom < self.y - 8 || r.y > self.y + self.view_h + 8)) {
                continue;
            }
            en = it.get("enabled", true);
            name = self.name_of(k);
            if (py.bool(en)) {
                _register(name, r);
            }
            sel = py.and(py.eq(k, self.i), () => en);
            sc = py.bool(en) ? py.get(_st(name), "scale") : 1.0;
            dr = r.move(ox, oy);
            dr = dr.inflate(py.int(dr.w * (sc - 1.0)), py.int(dr.h * (sc - 1.0)));
            _btn_face(s, dr, name, it.get("img", "btn_row"), en, ACCENT, PANEL, sel);
            if (py.bool(sel)) {
                pygame.draw.rect(s, ACCENT, [dr.x, dr.y + 8, 5, dr.h - 16], undefined, 3);
            }
            draw_text(s, py.get(it, "label"), dr.x + 22, dr.centery, self.size, py.bool(en) ? WHITE : DIM, undefined, undefined, true);
            if (py.bool(it.get("note"))) {
                draw_text(s, py.get(it, "note"), dr.right - 18, dr.centery, 15, py.bool(en) ? ACCENT2 : DIM, undefined, true);
            }
        }
        if (clip != null) {
            s.set_clip(clip);
        }
        if (py.bool(self.view_h) && self.max_scroll() > 0) {
            scrollbar(s, [self.x + self.w + 10 + ox, self.y + oy, 5, self.view_h], self.viewport() / py.float(self.total_h()), self.scroll / self.max_scroll());
        }
    }
}

// ------------------------------------------------------------------
class Tabs extends PyObject {
    // Category sidebar. self.key is the SELECTED CATEGORY (not a uid).
    __init__(items, x, y, w = TAB_W, h = 42, gap = 5, size = 17, tag = "tab") {
        const self = this;
        self.items = items;
        [self.x, self.y, self.w, self.h, self.gap, self.size] = [x, y, w, h, gap, size];
        self.uid = _next_uid(tag);
        self.key = py.get(py.get(items, 0), 0);
        self.sel_y = py.float(y);
        self._rects = [];
    }

    name_of(k) {
        const self = this;
        return py.fmt("%s:%d", [self.uid, k], true);
    }

    layout() {
        const self = this;
        self._rects = py.range(py.len(self.items)).map((k) => pygame.Rect(self.x, self.y + k * (self.h + self.gap), self.w, self.h));
        return self._rects;
    }

    bottom() {
        const self = this;
        return self.y + py.len(self.items) * (self.h + self.gap);
    }

    index() {
        const self = this;
        let _, i, k;
        for ([i, [k, _]] of py.enumerate(self.items)) {
            if (py.eq(k, self.key)) {
                return i;
            }
        }
        return 0;
    }

    update(dt) {
        const self = this;
        let t;
        t = self.y + self.index() * (self.h + self.gap);
        self.sel_y += (t - self.sel_y) * py.min(1.0, dt * 16);
    }

    handle(e) {
        const self = this;
        let d, k;
        self.layout();
        if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for (k of py.range(py.len(self.items))) {
                if (py.bool(clicked(self.name_of(k), e))) {
                    self.key = py.get(py.get(self.items, k), 0);
                    return true;
                }
            }
        } else if (py.eq(e.type, pygame.KEYDOWN) && py.contains([pygame.K_q, pygame.K_e, pygame.K_TAB], e.key)) {
            d = py.eq(e.key, pygame.K_q) ? -1 : 1;
            self.key = py.get(py.get(self.items, py.mod(self.index() + d, py.len(self.items))), 0);
            return true;
        }
        return false;
    }

    draw(s) {
        const self = this;
        let dr, k, key, label, marker, name, r, sc, sel;
        self.layout();
        marker = pygame.Rect(self.x - 6, py.int(self.sel_y) + 6, 4, self.h - 12);
        pygame.draw.rect(s, ACCENT, marker, undefined, 2);
        for ([k, [key, label]] of py.enumerate(self.items)) {
            r = py.get(self._rects, k);
            name = self.name_of(k);
            _register(name, r);
            sel = py.eq(key, self.key);
            sc = py.get(_st(name), "scale");
            dr = r.inflate(py.int(r.w * (sc - 1.0)), py.int(r.h * (sc - 1.0)));
            _btn_face(s, dr, name, "btn_tab", true, ACCENT, py.bool(sel) ? PANEL_HI : DARK2, sel);
            draw_text(s, label, dr.x + 18, dr.centery, self.size, py.bool(sel) ? WHITE : GREY, undefined, undefined, true);
        }
    }
}

// ------------------------------------------------------------------
class ScrollPanel extends PyObject {
    // Off-screen content buffer with a smooth scrolled viewport.
    __init__(rect, content_h = 1600) {
        const self = this;
        self.rect = pygame.Rect(rect);
        self.buf = new pygame.Surface([self.rect.w, content_h], pygame.SRCALPHA);
        self.content_h = content_h;
        self.used_h = 0;
        self.scroll = 0.0;
        self.scroll_t = 0.0;
    }

    begin() {
        const self = this;
        self.buf.fill([0, 0, 0, 0]);
        return self.buf;
    }

    end(used_h) {
        const self = this;
        self.used_h = py.max(0, used_h);
    }

    max_scroll() {
        const self = this;
        return py.max(0.0, self.used_h - self.rect.h);
    }

    update(dt) {
        const self = this;
        self.scroll_t = py.max(0.0, py.min(self.max_scroll(), self.scroll_t));
        self.scroll += (self.scroll_t - self.scroll) * py.min(1.0, dt * 15);
    }

    handle(e) {
        const self = this;
        if (py.eq(e.type, pygame.MOUSEWHEEL) && self.rect.collidepoint(pygame.mouse.get_pos())) {
            self.scroll_t = py.max(0.0, py.min(self.max_scroll(), self.scroll_t - e.y * 58));
            return true;
        }
        if (py.eq(e.type, pygame.KEYDOWN) && self.max_scroll() > 0) {
            if (py.eq(e.key, pygame.K_PAGEDOWN)) {
                self.scroll_t = py.min(self.max_scroll(), self.scroll_t + self.rect.h * 0.8);
                return true;
            }
            if (py.eq(e.key, pygame.K_PAGEUP)) {
                self.scroll_t = py.max(0.0, self.scroll_t - self.rect.h * 0.8);
                return true;
            }
        }
        return false;
    }

    blit(s) {
        const self = this;
        self.scroll = py.max(0.0, py.min(self.max_scroll(), py.bound(self, "scroll")));
        s.blit(self.buf, self.rect, pygame.Rect(0, py.int(py.bound(self, "scroll")), self.rect.w, self.rect.h));
        if (self.max_scroll() > 0) {
            scrollbar(s, [self.rect.right - 8, self.rect.y + 6, 5, self.rect.h - 12], self.rect.h / py.float(py.max(1, self.used_h)), self.scroll / self.max_scroll());
        }
    }
}

// ------------------------------------------------------------------
class Dropdown extends PyObject {
    /*
     * A field that opens a scrollable pick-list over everything else.
     *
     * rows: (value, label, note) for a choice, or (None, title) for a group
     * header. While open, the list sits on overlay layers, so nothing under
     * it can be hovered or clicked; send it every event until it closes.
     * Draw the field with draw(), and the list LAST with draw_overlay().
     *
     * handle() returns False (not ours), True (consumed) or "changed".
     *
     */
    __init__(rect, rows, value, size = 18, max_rows = 10, tag = "dd") {
        const self = this;
        self.rect = pygame.Rect(rect);
        [self.size, self.max_rows] = [size, max_rows];
        self.key = _next_uid(tag);
        self.open = false;
        // keyboard focus, set by the scene
        self.focus = false;
        // highlighted row while open
        self.hi = 0;
        self.scroll = self.scroll_t = 0.0;
        self.value = value;
        self.set_rows(rows);
    }

    // ---- data --------------------------------------------------------
    set_rows(rows, value = null) {
        const self = this;
        let first, r;
        self.rows = [];
        for (r of py.iter(rows)) {
            if (py.get(r, 0) == null) {
                self.rows.append(py.dict({hdr: true, label: py.get(r, 1)}));
            } else {
                self.rows.append(py.dict({hdr: false, value: py.get(r, 0), label: py.get(r, 1), note: py.len(r) > 2 ? py.get(r, 2) : ""}));
            }
        }
        if (value != null) {
            self.value = value;
        }
        if (self.index_of(self.value) == null) {
            first = (() => { const __r = []; for (const r of py.iter(self.rows)) if (!py.bool(py.get(r, "hdr"))) __r.push(py.get(r, "value")); return __r; })();
            if (py.bool(first)) {
                self.value = py.get(first, 0);
            }
        }
    }

    index_of(value) {
        const self = this;
        let i, r;
        for ([i, r] of py.enumerate(py.bound(self, "rows"))) {
            if (!py.bool(py.get(r, "hdr")) && py.eq(py.get(r, "value"), value)) {
                return i;
            }
        }
        return null;
    }

    current() {
        const self = this;
        return py.get(self.rows, self.index_of(self.value));
    }

    step(d) {
        // Select the previous / next choice without opening the list.
        const self = this;
        let i;
        i = self._next_choice(self.index_of(self.value), d);
        if (i == null) {
            return false;
        }
        self.value = py.get(py.get(self.rows, i), "value");
        return true;
    }

    _next_choice(i, d) {
        const self = this;
        let j;
        j = i + d;
        while (0 <= j && j < py.len(py.bound(self, "rows"))) {
            if (!py.bool(py.get(py.get(self.rows, j), "hdr"))) {
                return j;
            }
            j += d;
        }
        return null;
    }

    // ---- geometry ----------------------------------------------------
    _layout() {
        const self = this;
        let h, out, r, y;
        [out, y] = [[], 0];
        for (r of py.iter(self.rows)) {
            h = py.bool(py.get(r, "hdr")) ? self.HDR_H : self.ROW_H;
            out.append([y, h]);
            y = py.iadd(y, h);
        }
        return [out, y];
    }

    _view_h() {
        const self = this;
        return py.min(py.get(self._layout(), 1), py.mul(self.max_rows, self.ROW_H));
    }

    list_rect() {
        const self = this;
        let above, below, view;
        view = self._view_h() + self.PAD_IN * 2;
        below = SCREEN_H - 12 - self.rect.bottom - 4;
        above = self.rect.y - 12 - 4;
        if (view > below && above > below) {
            view = py.min(view, above);
            return pygame.Rect(self.rect.x, self.rect.y - 4 - view, self.rect.w, view);
        }
        return pygame.Rect(self.rect.x, self.rect.bottom + 4, self.rect.w, py.min(view, below));
    }

    _inner() {
        const self = this;
        return self.list_rect().inflate(-4, -self.PAD_IN * 2);
    }

    _max_scroll() {
        const self = this;
        return py.max(0.0, py.get(self._layout(), 1) - self._inner().h);
    }

    _row_name(i) {
        const self = this;
        return py.fmt("%s:row%d", [self.key, i], true);
    }

    _row_at(pos) {
        const self = this;
        let h, i, inner, ry, y;
        inner = self._inner();
        if (!inner.collidepoint(pos)) {
            return null;
        }
        y = py.get(pos, 1) - inner.y + self.scroll;
        for ([i, [ry, h]] of py.enumerate(py.get(self._layout(), 0))) {
            if (ry <= y && y < py.add(ry, h)) {
                return py.bool(py.get(py.get(self.rows, i), "hdr")) ? null : i;
            }
        }
        return null;
    }

    _ensure_visible(i) {
        const self = this;
        let _, h, lay, top, view;
        [lay, _] = py.unpack(self._layout(), 2);
        [top, h] = py.unpack(py.get(lay, i), 2);
        if (i > 0 && py.bool(py.get(py.get(self.rows, i - 1), "hdr"))) {
            // keep its header in view
            top = py.get(py.get(lay, i - 1), 0);
        }
        view = self._inner().h;
        if (py.lt(top, self.scroll_t)) {
            self.scroll_t = top;
        } else if (py.add(py.get(py.get(lay, i), 0), h) > self.scroll_t + view) {
            self.scroll_t = py.add(py.get(py.get(lay, i), 0), h) - view;
        }
        self.scroll_t = py.max(0.0, py.min(self._max_scroll(), self.scroll_t));
    }

    // ---- open / close ------------------------------------------------
    open_list() {
        const self = this;
        let _, lay;
        self.open = true;
        self.hi = self.index_of(self.value);
        [lay, _] = py.unpack(self._layout(), 2);
        // open with the current choice in the middle of the list
        self.scroll_t = py.get(py.get(lay, self.hi), 0) - (self._inner().h - self.ROW_H) / 2.0;
        self.scroll_t = py.max(0.0, py.min(self._max_scroll(), self.scroll_t));
        self.scroll = self.scroll_t;
    }

    close() {
        const self = this;
        self.open = false;
        _unregister(self.key + ":");
    }

    _pick(i) {
        const self = this;
        let old;
        if (i == null || py.bool(py.get(py.get(self.rows, i), "hdr"))) {
            return true;
        }
        old = self.value;
        self.value = py.get(py.get(self.rows, i), "value");
        self.close();
        return py.ne(self.value, old) ? "changed" : true;
    }

    _move(d) {
        const self = this;
        let j;
        j = self._next_choice(self.hi, d);
        if (j != null) {
            self.hi = j;
            self._ensure_visible(j);
        }
    }

    // ---- events ------------------------------------------------------
    handle(e) {
        const self = this;
        let _, ch, i, j, k, n, page, r;
        if (!py.bool(self.open)) {
            if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1 && py.bool(clicked(self.key, e))) {
                self.open_list();
                return true;
            }
            return false;
        }
        if (py.eq(e.type, pygame.MOUSEWHEEL)) {
            self.scroll_t = py.max(0.0, py.min(self._max_scroll(), self.scroll_t - e.y * self.ROW_H * 1.5));
        } else if (py.eq(e.type, pygame.MOUSEMOTION)) {
            i = self._row_at(e.pos);
            if (i != null) {
                self.hi = i;
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for ([i, r] of py.enumerate(py.bound(self, "rows"))) {
                if (!py.bool(py.get(r, "hdr")) && py.bool(clicked(self._row_name(i), e))) {
                    return self._pick(i);
                }
            }
            if (py.bool(clicked(self.key, e)) || py.bool(clicked(self.key + ":veil", e))) {
                self.close();
            }
        } else if (py.eq(e.type, pygame.KEYDOWN)) {
            page = py.max(1, self.max_rows - 1);
            if (py.eq(e.key, pygame.K_ESCAPE)) {
                self.close();
            } else if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE], e.key)) {
                return self._pick(self.hi);
            } else if (py.eq(e.key, pygame.K_UP)) {
                self._move(-1);
            } else if (py.eq(e.key, pygame.K_DOWN)) {
                self._move(1);
            } else if (py.eq(e.key, pygame.K_PAGEUP)) {
                for (_ of py.range(page)) {
                    self._move(-1);
                }
            } else if (py.eq(e.key, pygame.K_PAGEDOWN)) {
                for (_ of py.range(page)) {
                    self._move(1);
                }
            } else if (py.eq(e.key, pygame.K_HOME)) {
                self.hi = self._next_choice(-1, 1);
                self._ensure_visible(self.hi);
            } else if (py.eq(e.key, pygame.K_END)) {
                self.hi = self._next_choice(py.len(py.bound(self, "rows")), -1);
                self._ensure_visible(self.hi);
            } else if (py.bool(e.unicode) && e.unicode.isalnum()) {
                // type a letter to jump to the next choice starting with it
                [ch, n] = [e.unicode.lower(), py.len(py.bound(self, "rows"))];
                for (k of py.range(1, n + 1)) {
                    j = py.mod(self.hi + k, n);
                    r = py.get(self.rows, j);
                    if (!py.bool(py.get(r, "hdr")) && py.get(r, "label").lower().startswith(ch)) {
                        self.hi = j;
                        self._ensure_visible(j);
                        break;
                    }
                }
            }
        }
        return true;
    }

    update(dt) {
        const self = this;
        self.scroll += (self.scroll_t - self.scroll) * py.min(1.0, dt * 18);
        if (py.abs(self.scroll_t - self.scroll) < 0.4) {
            self.scroll = self.scroll_t;
        }
    }

    // ---- drawing -----------------------------------------------------
    draw(s) {
        const self = this;
        let cur, cx, cy, k, nr, pts, r, right, sc;
        _register(self.key, self.rect, py.bool(self.open) ? 2 : 0);
        sc = py.get(_st(self.key), "scale");
        r = self.rect.inflate(py.int(self.rect.w * (sc - 1.0)), py.int(self.rect.h * (sc - 1.0)));
        _btn_face(s, r, self.key, "btn_dropdown", true, py.bool(self.open) ? ACCENT2 : ACCENT, PANEL, py.or(self.open, () => self.focus));
        cur = self.current();
        // chevron: down when closed, up when open
        [cx, cy, k] = [r.right - 22, r.centery, 6];
        pts = !py.bool(self.open) ? [[cx - k, cy - 3], [py.add(cx, k), cy - 3], [cx, cy + 4]] : [[cx - k, cy + 3], [py.add(cx, k), cy + 3], [cx, cy - 4]];
        pygame.draw.polygon(s, py.bool(self.open) || py.bool(self.focus) ? ACCENT2 : GREY, pts);
        right = r.right - 44;
        if (py.bool(py.get(cur, "note"))) {
            nr = draw_text(s, py.get(cur, "note"), right, cy, 14, ACCENT2, undefined, true, undefined, undefined, undefined, Math.floor(r.w / 2) - 20);
            right = nr.x - 12;
        }
        fit_text(s, py.get(cur, "label"), r.x + 18, cy, right - r.x - 18, self.size, WHITE, undefined, undefined, undefined, undefined, true);
    }

    draw_overlay(s) {
        const self = this;
        let h, i, inner, lay, lr, nr, on, prev, right, row, rr, ry, t, total, vis, y;
        if (!py.bool(self.open)) {
            return;
        }
        _register(self.key + ":veil", [0, 0, SCREEN_W, SCREEN_H], 1);
        lr = self.list_rect();
        inner = self._inner();
        shadow(s, lr, 14, 14, 150, 6);
        panel(s, lr, [24, 26, 40], ACCENT2, 10);
        prev = s.get_clip();
        s.set_clip(inner);
        [lay, total] = py.unpack(self._layout(), 2);
        for ([i, [ry, h]] of py.enumerate(lay)) {
            y = py.int(inner.y + ry - self.scroll);
            if (y + h < inner.y || y > inner.bottom) {
                continue;
            }
            row = py.get(self.rows, i);
            rr = pygame.Rect(inner.x, y, inner.w, h);
            if (py.bool(py.get(row, "hdr"))) {
                t = draw_text(s, py.get(row, "label").upper(), rr.x + 14, rr.centery + 3, 12, ACCENT2, undefined, undefined, true);
                pygame.draw.line(s, LINE, [t.right + 10, t.centery], [rr.right - 14, t.centery], 1);
                continue;
            }
            vis = rr.clip(inner);
            if (vis.h > 4) {
                _register(self._row_name(i), vis, 2);
            }
            on = py.eq(py.get(row, "value"), self.value);
            if (py.eq(i, self.hi)) {
                pygame.draw.rect(s, PANEL_HI, rr.inflate(-8, -4), undefined, 7);
            }
            if (py.bool(on)) {
                pygame.draw.rect(s, ACCENT, [rr.x + 8, rr.y + 9, 4, h - 18], undefined, 2);
            }
            right = rr.right - 16;
            if (py.bool(py.get(row, "note"))) {
                nr = draw_text(s, py.get(row, "note"), right, rr.centery, 13, py.eq(i, self.hi) ? ACCENT2 : GREY, undefined, true, undefined, undefined, undefined, Math.floor(rr.w / 2) - 16);
                right = nr.x - 10;
            }
            fit_text(s, py.get(row, "label"), rr.x + 22, rr.centery, right - rr.x - 22, 16, py.bool(on) ? ACCENT : py.eq(i, self.hi) ? WHITE : [206, 210, 224], undefined, undefined, undefined, undefined, true);
        }
        s.set_clip(prev);
        if (total > inner.h) {
            scrollbar(s, [lr.right - 9, inner.y + 2, 4, inner.h - 4], inner.h / py.float(total), self.scroll / py.max(1.0, self._max_scroll()));
        }
    }
}
py.classattr(Dropdown, "ROW_H", 34);
py.classattr(Dropdown, "HDR_H", 28);
py.classattr(Dropdown, "PAD_IN", 6);

// ------------------------------------------------------------------
class Toast extends PyObject {
    __init__() {
        const self = this;
        self.text = "";
        self.col = ACCENT2;
        self.life = 0.0;
    }

    show(text, col = ACCENT2, life = 2.6) {
        const self = this;
        [self.text, self.col, self.life] = [text, col, life];
    }

    update(dt) {
        const self = this;
        self.life = py.max(0.0, self.life - dt);
    }

    draw(s) {
        const self = this;
        let a, f, r, srf, w;
        if (self.life <= 0 || !py.bool(self.text)) {
            return;
        }
        f = font(17);
        w = py.get(f.size(self.text), 0) + 44;
        r = pygame.Rect(0, 0, py.min(w, SCREEN_W - 80), 46);
        r.center = [Math.floor(SCREEN_W / 2), SCREEN_H - 64];
        a = py.min(1.0, self.life / 0.45);
        shadow(s, r, 10, 12, py.int(90 * a), 4);
        srf = new pygame.Surface([r.w, r.h], pygame.SRCALPHA);
        pygame.draw.rect(srf, [18, 20, 32, py.int(240 * a)], srf.get_rect(), undefined, 11);
        pygame.draw.rect(srf, py.add(_rgb(self.col), [py.int(255 * a)]), srf.get_rect(), 2, 11);
        s.blit(srf, r);
        draw_text(s, self.text, r.centerx, r.centery, 17, self.col, true, undefined, undefined, undefined, py.int(255 * a));
    }
}

// ------------------------------------------------------------------
class TextInput extends PyObject {
    __init__(rect, maxlen = 14, size = 34, mode = "num") {
        const self = this;
        self.rect = pygame.Rect(rect);
        self.text = "";
        [self.maxlen, self.size] = [maxlen, size];
        self.allowed = mode === "num" ? self.NUM : self.ALPHA;
        self.blink = 0.0;
        self.shake = 0.0;
        self.flash = null;
        self.active = true;
    }

    clear() {
        const self = this;
        self.text = "";
    }

    handle(e) {
        const self = this;
        let ch;
        if (py.ne(e.type, pygame.KEYDOWN) || !py.bool(self.active)) {
            return null;
        }
        if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER], e.key)) {
            return "submit";
        }
        if (py.eq(e.key, pygame.K_ESCAPE)) {
            return "cancel";
        }
        if (py.eq(e.key, pygame.K_BACKSPACE)) {
            self.text = py.slice(self.text, null, -1);
            return null;
        }
        if (py.eq(e.key, pygame.K_DELETE)) {
            self.text = "";
            return null;
        }
        ch = e.unicode;
        if (py.bool(ch) && py.contains(self.allowed, ch) && py.len(self.text) < self.maxlen) {
            self.text = py.iadd(self.text, ch);
        }
        return null;
    }

    wrong() {
        const self = this;
        self.shake = 0.35;
        self.flash = [BAD, 0.5];
    }

    right() {
        const self = this;
        self.flash = [GOOD, 0.5];
    }

    update(dt) {
        const self = this;
        self.blink = py.mod(self.blink + dt, 1.0);
        self.shake = py.max(0.0, self.shake - dt);
        if (py.bool(self.flash)) {
            py.setitem(self.flash, 1, py.sub(py.get(self.flash, 1), dt));
            if (py.get(self.flash, 1) <= 0) {
                self.flash = null;
            }
        }
    }

    draw(s, placeholder = "") {
        const self = this;
        let border, cx, r, shown, w;
        r = self.rect.copy();
        if (self.shake > 0) {
            r.x += py.int(py.random.uniform(-8, 8) * (self.shake / 0.35));
        }
        border = py.bool(self.flash) ? py.get(self.flash, 0) : py.bool(self.active) ? ACCENT2 : LINE;
        panel(s, r, [20, 22, 34], border, 9, 3);
        shown = py.bool(self.text) ? self.text : placeholder;
        draw_text(s, shown, r.centerx, r.centery, self.size, py.bool(self.text) ? WHITE : DIM, true);
        if (py.bool(self.active) && self.blink < 0.5) {
            w = py.get(font(self.size).size(self.text), 0);
            cx = r.centerx + Math.floor(w / 2) + 5;
            pygame.draw.line(s, ACCENT, [cx, r.centery - 15], [cx, r.centery + 15], 2);
        }
    }
}
py.classattr(TextInput, "NUM", "0123456789-./");
py.classattr(TextInput, "ALPHA", "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 _-");

// ------------------------------------------------------------------
class ChoiceRow extends PyObject {
    __init__(choices, y, w = 232, h = 56, gap = 14) {
        const self = this;
        let n, total, x0;
        self.choices = choices;
        n = py.len(choices);
        total = n * w + (n - 1) * gap;
        x0 = Math.floor((SCREEN_W - total) / 2);
        self.rects = py.range(n).map((i) => pygame.Rect(x0 + i * (w + gap), y, w, h));
        self.key = _next_uid("choice");
        self.sel = 0;
        self.locked = null;
    }

    name_of(i) {
        const self = this;
        return py.fmt("%s:%d", [self.key, i], true);
    }

    handle(e) {
        const self = this;
        let i, r;
        if (self.locked != null) {
            return null;
        }
        if (py.eq(e.type, pygame.KEYDOWN)) {
            if (py.contains([pygame.K_LEFT, pygame.K_a], e.key)) {
                self.sel = py.mod(self.sel - 1, py.len(self.choices));
            } else if (py.contains([pygame.K_RIGHT, pygame.K_d], e.key)) {
                self.sel = py.mod(self.sel + 1, py.len(self.choices));
            } else if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE], e.key)) {
                return self.sel;
            } else if (py.le(pygame.K_1, e.key) && py.le(e.key, pygame.K_9)) {
                i = e.key - pygame.K_1;
                if (i < py.len(self.choices)) {
                    self.sel = i;
                    return i;
                }
            }
        } else if (py.eq(e.type, pygame.MOUSEMOTION)) {
            for ([i, r] of py.enumerate(self.rects)) {
                if (r.collidepoint(e.pos)) {
                    self.sel = i;
                }
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for (i of py.range(py.len(self.choices))) {
                if (py.bool(clicked(self.name_of(i), e))) {
                    return i;
                }
            }
        }
        return null;
    }

    draw(s) {
        const self = this;
        let bd, col, dr, i, li, name, ok, r, sc, sel, size, txt;
        for ([i, r] of py.enumerate(self.rects)) {
            name = self.name_of(i);
            _register(name, r);
            sc = py.get(_st(name), "scale");
            dr = r.inflate(py.int(r.w * (sc - 1.0)), py.int(r.h * (sc - 1.0)));
            [col, bd, sel] = [PANEL, LINE, false];
            if (self.locked != null) {
                [li, ok] = py.unpack(py.bound(self, "locked"), 2);
                if (py.eq(i, li)) {
                    [col, bd] = py.unpack(py.bool(ok) ? [[40, 70, 52], GOOD] : [[70, 34, 44], BAD], 2);
                }
            } else if (py.eq(i, self.sel)) {
                [col, bd, sel] = [PANEL_HI, ACCENT, true];
            }
            _btn_face(s, dr, name, "btn_choice", true, bd, col, sel);
            draw_text(s, py.fmt("%d", i + 1), dr.x + 12, dr.y + 8, 14, DIM);
            txt = py.str(py.get(self.choices, i));
            size = py.len(txt) <= 10 ? 24 : py.len(txt) <= 16 ? 19 : 15;
            draw_text(s, txt, dr.centerx, dr.centery + 3, size, WHITE, true);
        }
    }
}

// ------------------------------------------------------------------
class FloatText extends PyObject {
    __init__(text, x, y, col = WHITE, size = 28, life = 1.0, vy = -70) {
        const self = this;
        [self.text, self.x, self.y] = [text, x, y];
        [self.col, self.size] = [col, size];
        self.life = self.max_life = life;
        self.vy = vy;
    }

    update(dt) {
        const self = this;
        self.y += self.vy * dt;
        self.vy += 62 * dt;
        self.life -= dt;
        return self.life > 0;
    }

    draw(s) {
        const self = this;
        let a, t;
        a = py.max(0.0, py.min(1.0, self.life / self.max_life));
        t = font(self.size, true).render(py.str(self.text), true, _rgb(self.col));
        t.set_alpha(py.int(255 * a));
        s.blit(t, t.get_rect({center: [py.int(self.x), py.int(self.y)]}));
    }
}

// ------------------------------------------------------------------
function item_card(s, rect, img, name, sub, sub_col = GOLD_COL, selected = false, dimmed = false, badge = null, star = 1, key = null, clip = null) {
    // Cards are buttons: they register, light up and sink when held.
    let bd, br, dr, hit, hv, ir, nm, sc, scol;
    if (py.bool(key)) {
        hit = clip == null ? rect : rect.clip(clip);
        if (hit.h >= 14 && hit.w >= 14) {
            _register(key, hit);
        }
        sc = py.get(_st(key), "scale");
        hv = py.get(_st(key), "hover");
    } else {
        [sc, hv] = [1.0, 0.0];
    }
    dr = rect.inflate(py.int(rect.w * (sc - 1.0)), py.int(rect.h * (sc - 1.0)));
    scol = STAR_COL.get(star, LINE);
    bd = py.bool(selected) ? ACCENT : hv < 0.5 ? scol : ACCENT2;
    _btn_face(s, dr, py.or(key, () => "card"), "btn_card", true, bd, py.bool(selected) ? PANEL_HI : hv > 0.5 ? PANEL : DARK2, selected);
    ir = img.get_rect({center: [dr.centerx, dr.y + 44]});
    if (py.bool(dimmed)) {
        img = img.copy();
        img.set_alpha(90);
    }
    s.blit(img, ir);
    nm = py.len(name) <= 19 ? name : py.slice(name, null, 18) + ".";
    draw_text(s, nm, dr.centerx, dr.y + 88, 13, !py.bool(dimmed) ? WHITE : DIM, true);
    if (star >= 5) {
        draw_text(s, "SPECIAL", dr.centerx, dr.y + 108, 12, py.get(STAR_COL, 5), true);
    } else {
        draw_stars(s, dr.centerx - star * 9, dr.y + 110, star, 6);
    }
    draw_text(s, sub, dr.centerx, dr.y + 124, 14, sub_col, true);
    if (py.bool(badge)) {
        br = pygame.Rect(dr.right - 46, dr.y + 6, 40, 20);
        panel(s, br, [18, 20, 30], ACCENT2, 6);
        draw_text(s, badge, br.centerx, br.centery, 13, ACCENT2, true);
    }
}

function draw_matrix(surf, cx, cy, rows, size = 22, col = WHITE, name = null, bracket = ACCENT2) {
    /*
     * Real square-bracket matrix notation, drawn with line segments.
     *
     * Returns the full bounding Rect (label included).
     *
     *
     */
    let arm, body_w, bot, bx, c, cells, ch, cw, f, gh, gw, gx, lab_w, ncol, nrow, pad, r, row, rx, t, top, total_w, v, x0, y0;
    f = font(size, true);
    cells = Array.from(py.iter(rows), (r) => Array.from(py.iter(r), (v) => py.str(v)));
    cw = py.max((() => { const __r = []; for (const r of py.iter(cells)) for (const v of py.iter(r)) __r.push(py.get(f.size(v), 0)); return __r; })()) + 16;
    ch = f.get_height() + 4;
    ncol = py.len(py.get(cells, 0));
    nrow = py.len(cells);
    [gw, gh] = [cw * ncol, ch * nrow];
    arm = py.max(6, Math.floor(size / 3));
    pad = 6;
    body_w = gw + (arm + pad) * 2;
    lab_w = py.bool(name) ? py.get(f.size(name + " ="), 0) + 10 : 0;
    total_w = lab_w + body_w;
    x0 = py.int(cx - Math.floor(total_w / 2));
    y0 = py.int(cy - Math.floor(gh / 2));
    if (py.bool(name)) {
        draw_text(surf, name + " =", x0, cy, size, ACCENT2, undefined, undefined, true);
    }
    bx = x0 + lab_w;
    [top, bot] = [y0 - pad, y0 + gh + pad];
    t = py.max(2, Math.floor(size / 11));
    pygame.draw.lines(surf, bracket, false, [[bx + arm, top], [bx, top], [bx, bot], [bx + arm, bot]], t);
    rx = bx + body_w;
    pygame.draw.lines(surf, bracket, false, [[rx - arm, top], [rx, top], [rx, bot], [rx - arm, bot]], t);
    gx = bx + arm + pad;
    for ([r, row] of py.enumerate(cells)) {
        for ([c, v] of py.enumerate(row)) {
            draw_text(surf, v, gx + c * cw + Math.floor(cw / 2), y0 + r * ch + Math.floor(ch / 2), size, col, true);
        }
    }
    return pygame.Rect(x0, top, total_w, bot - top);
}

function wrap_lines(text, width, size = 18, bold = false) {
    // Public access to the line splitter, for measuring.
    return _wrap_lines(text, width, py.max(6, py.int(size)), bold);
}

function block_height(text, width, size = 18, gap = 4, bold = false, max_lines = 99) {
    let n;
    size = py.max(6, py.int(size));
    n = py.min(max_lines, py.len(_wrap_lines(text, width, size, bold)));
    return n * (font(size, bold).get_height() + gap);
}

function wrap_center(surf, text, cx, y, width, size = 18, col = WHITE, gap = 4, bold = false, max_lines = 99, alpha = 255) {
    // Centre-aligned wrapped text. Returns the true bottom y.
    let f, lines, ln, t;
    size = py.max(6, py.int(size));
    f = font(size, bold);
    lines = _wrap_lines(text, width, size, bold);
    if (py.len(lines) > max_lines) {
        lines = py.slice(lines, null, max_lines);
        if (py.bool(lines)) {
            py.setitem(lines, -1, elide(py.get(lines, -1) + " ...", size, width, bold));
        }
    }
    for (ln of py.iter(lines)) {
        if (py.bool(ln)) {
            t = f.render(ln, true, _rgb(col));
            if (alpha < 255) {
                t.set_alpha(alpha);
            }
            surf.blit(t, t.get_rect({midtop: [py.int(cx), py.int(y)]}));
        }
        y += f.get_height() + gap;
    }
    return y;
}
});
