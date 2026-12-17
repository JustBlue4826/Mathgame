// ============================================================
// pg.js  --  the slice of pygame this game uses, on an HTML canvas
//
//   Surface   -> a canvas (rendered at device resolution: SCALE)
//   Rect      -> pygame.Rect, same integer rules
//   draw.*    -> canvas paths
//   font      -> canvas text with a bundled monospace font
//   events    -> pointer / keyboard / wheel turned into pygame events
// ============================================================
"use strict";

const pygame = {};
// Device pixels per game pixel. Set once by the loader before any Surface
// exists, so everything is drawn sharp on high-DPI phones.
pygame.SCALE = 1;

pygame.SRCALPHA = 65536;
pygame.BLEND_RGB_ADD = 1;
pygame.QUIT = 256;
pygame.KEYDOWN = 768;
pygame.KEYUP = 769;
pygame.MOUSEMOTION = 1024;
pygame.MOUSEBUTTONDOWN = 1025;
pygame.MOUSEBUTTONUP = 1026;
pygame.MOUSEWHEEL = 1027;

// key codes (same numbers as pygame 2 / SDL2)
const K = {
    K_BACKSPACE: 8, K_TAB: 9, K_RETURN: 13, K_ESCAPE: 27, K_SPACE: 32, K_DELETE: 127,
    K_KP_ENTER: 1073741912, K_RIGHT: 1073741903, K_LEFT: 1073741904, K_DOWN: 1073741905,
    K_UP: 1073741906, K_HOME: 1073741898, K_PAGEUP: 1073741899, K_END: 1073741901,
    K_PAGEDOWN: 1073741902, K_MINUS: 45, K_PERIOD: 46, K_SLASH: 47,
};
for (let i = 0; i <= 9; i++) K["K_" + i] = 48 + i;
for (let c = 97; c <= 122; c++) K["K_" + String.fromCharCode(c)] = c;
Object.assign(pygame, K);

// ---- colours --------------------------------------------------------
function clampByte(v) { v = Math.round(+v); return v < 0 ? 0 : (v > 255 ? 255 : v); }
function parseColor(c) {
    if (c === null || c === undefined) return [0, 0, 0, 255];
    if (typeof c === "string") return [0, 0, 0, 255];
    const a = Array.from(c);
    return [clampByte(a[0]), clampByte(a[1]), clampByte(a[2]), a.length > 3 ? clampByte(a[3]) : 255];
}
function cssColor(rgba, opaque) {
    const a = opaque ? 1 : rgba[3] / 255;
    return "rgba(" + rgba[0] + "," + rgba[1] + "," + rgba[2] + "," + a + ")";
}

// ---- Rect -------------------------------------------------------------
function tr(v) { return Math.trunc(+v) || 0; }
function seq2(a, b) {
    if (b !== undefined) return [+a, +b];
    if (a && typeof a === "object") { const t = Array.from(a); return [+t[0], +t[1]]; }
    return [+a, +a];
}

class Rect {
    constructor(a, b, c, d) {
        if (a instanceof Rect) { this._x = a._x; this._y = a._y; this._w = a._w; this._h = a._h; return; }
        if (c === undefined && b !== undefined) {
            // Rect((x, y), (w, h))
            const p = Array.from(a), s = Array.from(b);
            a = p[0]; b = p[1]; c = s[0]; d = s[1];
        } else if (b === undefined && a && typeof a === "object") {
            const t = Array.from(a);
            if (t.length === 2) { a = t[0][0]; b = t[0][1]; c = t[1][0]; d = t[1][1]; }
            else { a = t[0]; b = t[1]; c = t[2]; d = t[3]; }
        }
        this._x = tr(a); this._y = tr(b); this._w = tr(c); this._h = tr(d);
    }
    get x() { return this._x; } set x(v) { this._x = tr(v); }
    get y() { return this._y; } set y(v) { this._y = tr(v); }
    get w() { return this._w; } set w(v) { this._w = tr(v); }
    get h() { return this._h; } set h(v) { this._h = tr(v); }
    get width() { return this._w; } set width(v) { this._w = tr(v); }
    get height() { return this._h; } set height(v) { this._h = tr(v); }
    get left() { return this._x; } set left(v) { this._x = tr(v); }
    get top() { return this._y; } set top(v) { this._y = tr(v); }
    get right() { return this._x + this._w; } set right(v) { this._x = tr(v) - this._w; }
    get bottom() { return this._y + this._h; } set bottom(v) { this._y = tr(v) - this._h; }
    get centerx() { return this._x + Math.floor(this._w / 2); } set centerx(v) { this._x = tr(v) - Math.floor(this._w / 2); }
    get centery() { return this._y + Math.floor(this._h / 2); } set centery(v) { this._y = tr(v) - Math.floor(this._h / 2); }
    get center() { return [this.centerx, this.centery]; } set center(p) { const [a, b] = seq2(p); this.centerx = a; this.centery = b; }
    get topleft() { return [this._x, this._y]; } set topleft(p) { const [a, b] = seq2(p); this.x = a; this.y = b; }
    get topright() { return [this.right, this._y]; } set topright(p) { const [a, b] = seq2(p); this.right = a; this.y = b; }
    get bottomleft() { return [this._x, this.bottom]; } set bottomleft(p) { const [a, b] = seq2(p); this.x = a; this.bottom = b; }
    get bottomright() { return [this.right, this.bottom]; } set bottomright(p) { const [a, b] = seq2(p); this.right = a; this.bottom = b; }
    get midtop() { return [this.centerx, this._y]; } set midtop(p) { const [a, b] = seq2(p); this.centerx = a; this.y = b; }
    get midbottom() { return [this.centerx, this.bottom]; } set midbottom(p) { const [a, b] = seq2(p); this.centerx = a; this.bottom = b; }
    get midleft() { return [this._x, this.centery]; } set midleft(p) { const [a, b] = seq2(p); this.x = a; this.centery = b; }
    get midright() { return [this.right, this.centery]; } set midright(p) { const [a, b] = seq2(p); this.right = a; this.centery = b; }
    get size() { return [this._w, this._h]; } set size(p) { const [a, b] = seq2(p); this.w = a; this.h = b; }

    copy() { return new Rect(this); }
    move(a, b) { const [dx, dy] = seq2(a, b); return new Rect(this._x + tr(dx), this._y + tr(dy), this._w, this._h); }
    move_ip(a, b) { const [dx, dy] = seq2(a, b); this._x += tr(dx); this._y += tr(dy); return null; }
    inflate(a, b) {
        const [dx0, dy0] = seq2(a, b);
        const dx = tr(dx0), dy = tr(dy0);
        return new Rect(this._x - Math.trunc(dx / 2), this._y - Math.trunc(dy / 2), this._w + dx, this._h + dy);
    }
    inflate_ip(a, b) { const r = this.inflate(a, b); Object.assign(this, { _x: r._x, _y: r._y, _w: r._w, _h: r._h }); return null; }
    collidepoint(a, b) {
        const [px, py] = seq2(a, b);
        return px >= this._x && px < this._x + this._w && py >= this._y && py < this._y + this._h;
    }
    colliderect(o) {
        o = toRect(o);
        return this._x < o._x + o._w && o._x < this._x + this._w &&
            this._y < o._y + o._h && o._y < this._y + this._h && this._w > 0 && this._h > 0 && o._w > 0 && o._h > 0;
    }
    clip(o) {
        o = toRect(o);
        const x1 = Math.max(this._x, o._x), y1 = Math.max(this._y, o._y);
        const x2 = Math.min(this._x + this._w, o._x + o._w), y2 = Math.min(this._y + this._h, o._y + o._h);
        if (x2 <= x1 || y2 <= y1) return new Rect(this._x, this._y, 0, 0);
        return new Rect(x1, y1, x2 - x1, y2 - y1);
    }
    union(o) {
        o = toRect(o);
        const x1 = Math.min(this._x, o._x), y1 = Math.min(this._y, o._y);
        const x2 = Math.max(this._x + this._w, o._x + o._w), y2 = Math.max(this._y + this._h, o._y + o._h);
        return new Rect(x1, y1, x2 - x1, y2 - y1);
    }
    contains(o) {
        o = toRect(o);
        return o._x >= this._x && o._y >= this._y && o._x + o._w <= this._x + this._w && o._y + o._h <= this._y + this._h;
    }
    clamp(o) {
        o = toRect(o);
        const r = this.copy();
        if (r._w >= o._w) r._x = o._x + Math.floor(o._w / 2) - Math.floor(r._w / 2);
        else if (r._x < o._x) r._x = o._x;
        else if (r._x + r._w > o._x + o._w) r._x = o._x + o._w - r._w;
        if (r._h >= o._h) r._y = o._y + Math.floor(o._h / 2) - Math.floor(r._h / 2);
        else if (r._y < o._y) r._y = o._y;
        else if (r._y + r._h > o._y + o._h) r._y = o._y + o._h - r._h;
        return r;
    }
    __getitem__(i) { return [this._x, this._y, this._w, this._h][i < 0 ? i + 4 : i]; }
    __len__() { return 4; }
    __eq__(o) { o = toRect(o); return o._x === this._x && o._y === this._y && o._w === this._w && o._h === this._h; }
    *[Symbol.iterator]() { yield this._x; yield this._y; yield this._w; yield this._h; }
    __repr__() { return "<rect(" + this._x + ", " + this._y + ", " + this._w + ", " + this._h + ")>"; }
}
function toRect(r) { return r instanceof Rect ? r : new Rect(r); }
// pygame.Rect(...) works with or without "new"
pygame.Rect = function (a, b, c, d) { return new Rect(a, b, c, d); };
pygame.Rect.prototype = Rect.prototype;
pygame.RectClass = Rect;

// ---- canvases ---------------------------------------------------------
function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(Math.max(1, w), Math.max(1, h));
    const c = document.createElement("canvas");
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
}

// ---- fonts ------------------------------------------------------------
// One family for everything; the game asks for a monospace system font.
pygame.FONT_FAMILY = '"GameMono", "DejaVu Sans Mono", Consolas, Menlo, monospace';
let __measureCtx = null;
function measureCtx() {
    if (!__measureCtx) __measureCtx = makeCanvas(4, 4).getContext("2d");
    return __measureCtx;
}

class Font {
    constructor(size, bold, family) {
        this.px = Math.max(1, Math.round(size));
        this.bold = !!bold;
        this.css = (this.bold ? "bold " : "") + this.px + "px " + (family || pygame.FONT_FAMILY);
        const ctx = measureCtx();
        ctx.font = this.css;
        const m = ctx.measureText("Hg");
        const asc = m.fontBoundingBoxAscent !== undefined ? m.fontBoundingBoxAscent : this.px * 0.93;
        const desc = m.fontBoundingBoxDescent !== undefined ? m.fontBoundingBoxDescent : this.px * 0.24;
        this.ascent = Math.round(asc);
        this.descent = Math.round(desc);
        this.height = Math.ceil(asc + desc);
        this._widths = new Map();
    }
    _w(text) {
        let w = this._widths.get(text);
        if (w === undefined) {
            const ctx = measureCtx();
            ctx.font = this.css;
            w = Math.round(ctx.measureText(text).width);
            if (this._widths.size > 4000) this._widths.clear();
            this._widths.set(text, w);
        }
        return w;
    }
    size(text) { return [this._w(String(text)), this.height]; }
    get_height() { return this.height; }
    get_linesize() { return this.height + 1; }
    get_ascent() { return this.ascent; }
    get_descent() { return -this.descent; }
    render(text, antialias, color, background) {
        return new TextSurface(this, String(text), parseColor(color), background ? parseColor(background) : null);
    }
}
const __fontCache = new Map();
function getFont(size, bold, family) {
    const key = Math.round(size) + (bold ? "b" : "") + (family || "");
    let f = __fontCache.get(key);
    if (!f) { f = new Font(size, bold, family); __fontCache.set(key, f); }
    return f;
}
// font files that boot.js loaded, by path -> CSS family name
pygame.__fontFiles = new Map();
pygame.font = {
    init() { return null; },
    SysFont(name, size, bold, italic) { return getFont(size, bold); },
    Font(file, size) {
        const key = String(file).replace(/\\/g, "/").replace(/^\.\//, "");
        const fam = pygame.__fontFiles.get(key);
        return getFont(size, false, fam ? '"' + fam + '", ' + pygame.FONT_FAMILY : null);
    },
};

// ---- surfaces -----------------------------------------------------------
class Surface {
    constructor(size, flags) {
        const [w, h] = seq2(size);
        this.w = Math.max(0, Math.trunc(w));
        this.h = Math.max(0, Math.trunc(h));
        this.flags = flags || 0;
        this.srcalpha = !!(this.flags & pygame.SRCALPHA);
        this.alpha = null;
        this.scale = pygame.SCALE;
        this.canvas = this._canvasOverride || makeCanvas(Math.ceil(this.w * this.scale), Math.ceil(this.h * this.scale));
        this.ctx = this.canvas.getContext("2d", { alpha: this.srcalpha || !!this._canvasOverride });
        this.ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
        this.ctx.imageSmoothingEnabled = true;
        this._clip = null;
        if (!this.srcalpha) {
            this.ctx.fillStyle = "#000";
            this.ctx.fillRect(0, 0, this.w, this.h);
        }
    }
    get_width() { return this.w; }
    get_height() { return this.h; }
    get_size() { return [this.w, this.h]; }
    get_rect(kw) {
        const r = new Rect(0, 0, this.w, this.h);
        if (kw) for (const k of Object.keys(kw)) r[k] = kw[k];
        return r;
    }
    get_flags() { return this.flags; }
    set_alpha(a) { this.alpha = a === null || a === undefined ? null : clampByte(a); return null; }
    get_alpha() { return this.alpha; }
    convert_alpha() { return this; }
    convert() { return this; }
    set_clip(r) {
        const ctx = this.ctx;
        if (this._clip) { ctx.restore(); this._clip = null; }
        if (r) {
            const rr = toRect(r);
            ctx.save();
            ctx.beginPath();
            ctx.rect(rr.x, rr.y, rr.w, rr.h);
            ctx.clip();
            this._clip = rr;
        }
        return null;
    }
    get_clip() { return this._clip ? this._clip.copy() : new Rect(0, 0, this.w, this.h); }
    copy() {
        const s = new Surface([this.w, this.h], this.flags);
        s.ctx.save();
        s.ctx.setTransform(1, 0, 0, 1, 0, 0);
        s.ctx.globalCompositeOperation = "copy";
        s.ctx.drawImage(this.canvas, 0, 0);
        s.ctx.restore();
        s.alpha = this.alpha;
        return s;
    }
    fill(color, rect, special_flags) {
        const c = parseColor(color);
        const ctx = this.ctx;
        const r = rect ? toRect(rect) : null;
        const x = r ? r.x : 0, y = r ? r.y : 0, w = r ? r.w : this.w, h = r ? r.h : this.h;
        if (special_flags === pygame.BLEND_RGB_ADD) {
            ctx.globalCompositeOperation = "lighter";
            ctx.fillStyle = cssColor([c[0], c[1], c[2], 255], true);
            ctx.fillRect(x, y, w, h);
            ctx.globalCompositeOperation = "source-over";
            return new Rect(x, y, w, h);
        }
        if (this.srcalpha) {
            ctx.clearRect(x, y, w, h);
            if (c[3] > 0) {
                ctx.fillStyle = cssColor(c, false);
                ctx.fillRect(x, y, w, h);
            }
        } else {
            ctx.fillStyle = cssColor(c, true);
            ctx.fillRect(x, y, w, h);
        }
        return new Rect(x, y, w, h);
    }
    blit(source, dest, area, special_flags) {
        let dx, dy;
        if (dest instanceof Rect) { dx = dest.x; dy = dest.y; }
        else { const d = Array.from(dest); dx = tr(d[0]); dy = tr(d[1]); }
        if (source instanceof TextSurface) return source._drawOn(this, dx, dy, area);
        const ctx = this.ctx;
        const sa = source.alpha;
        if (sa !== null && sa !== undefined) {
            if (sa <= 0) return new Rect(dx, dy, 0, 0);
            ctx.globalAlpha = sa / 255;
        }
        let sx = 0, sy = 0, sw = source.w, sh = source.h;
        if (area) {
            const a = toRect(area).clip(new Rect(0, 0, source.w, source.h));
            sx = a.x; sy = a.y; sw = a.w; sh = a.h;
        }
        if (sw > 0 && sh > 0) {
            const k = source.scale;
            ctx.drawImage(source.canvas, sx * k, sy * k, sw * k, sh * k, dx, dy, sw, sh);
        }
        ctx.globalAlpha = 1;
        return new Rect(dx, dy, sw, sh);
    }
    scroll() { return null; }
}
pygame.Surface = Surface;

// Text is drawn straight onto the target when blitted, so the game can call
// render() hundreds of times a frame without allocating canvases.
class TextSurface {
    constructor(font, text, rgba, bg) {
        this.font = font;
        this.text = text;
        this.rgba = rgba;
        this.bg = bg;
        this.w = font._w(text);
        this.h = font.height;
        this.alpha = null;
        this.scale = pygame.SCALE;
        this._real = null;
    }
    get_width() { return this.w; }
    get_height() { return this.h; }
    get_size() { return [this.w, this.h]; }
    get_rect(kw) {
        const r = new Rect(0, 0, this.w, this.h);
        if (kw) for (const k of Object.keys(kw)) r[k] = kw[k];
        return r;
    }
    set_alpha(a) { this.alpha = a === null || a === undefined ? null : clampByte(a); if (this._real) this._real.alpha = this.alpha; return null; }
    get_alpha() { return this.alpha; }
    convert_alpha() { return this; }
    _drawOn(target, dx, dy, area) {
        const ctx = target.ctx;
        const a = this.alpha === null ? 1 : this.alpha / 255;
        if (a <= 0 || !this.text) return new Rect(dx, dy, this.w, this.h);
        let clipped = false;
        if (area) {
            const ar = toRect(area);
            ctx.save();
            ctx.beginPath();
            ctx.rect(dx, dy, ar.w, ar.h);
            ctx.clip();
            dx -= ar.x; dy -= ar.y;
            clipped = true;
        }
        if (this.bg) {
            ctx.fillStyle = cssColor(this.bg, !target.srcalpha);
            ctx.globalAlpha = a;
            ctx.fillRect(dx, dy, this.w, this.h);
        }
        ctx.globalAlpha = a;
        ctx.font = this.font.css;
        ctx.fillStyle = cssColor(this.rgba, true);
        ctx.textBaseline = "alphabetic";
        ctx.fillText(this.text, dx, dy + this.font.ascent);
        ctx.globalAlpha = 1;
        if (clipped) ctx.restore();
        return new Rect(dx, dy, this.w, this.h);
    }
    // anything that needs real pixels gets a real Surface
    _materialize() {
        if (!this._real) {
            const s = new Surface([this.w, this.h], pygame.SRCALPHA);
            const saved = this.alpha;
            this.alpha = null;
            this._drawOn(s, 0, 0);
            this.alpha = saved;
            s.alpha = saved;
            this._real = s;
        }
        return this._real;
    }
    get canvas() { return this._materialize().canvas; }
    get ctx() { return this._materialize().ctx; }
    get srcalpha() { return true; }
    copy() { const t = new TextSurface(this.font, this.text, this.rgba, this.bg); t.alpha = this.alpha; return t; }
    fill(c, r, f) { return this._materialize().fill(c, r, f); }
    blit(s, d, a, f) { return this._materialize().blit(s, d, a, f); }
}
pygame.TextSurface = TextSurface;

// ---- drawing ----------------------------------------------------------
// pygame's draw functions write pixels; they do not blend. On a surface
// with per-pixel alpha that matters for translucent colours (shadows), so
// the shape's area is cleared first and then painted.
function paint(surf, color, build, mode, lineWidth) {
    const ctx = surf.ctx;
    const c = parseColor(color);
    const translucent = surf.srcalpha && c[3] < 255;
    ctx.beginPath();
    build(ctx);
    if (mode === "stroke") {
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "butt";
        ctx.lineJoin = "miter";
    }
    if (translucent) {
        ctx.globalCompositeOperation = "destination-out";
        if (mode === "stroke") { ctx.strokeStyle = "#000"; ctx.stroke(); } else { ctx.fillStyle = "#000"; ctx.fill(); }
        ctx.globalCompositeOperation = "source-over";
        if (c[3] === 0) return;
    }
    const css = cssColor(c, !surf.srcalpha);
    if (mode === "stroke") { ctx.strokeStyle = css; ctx.stroke(); } else { ctx.fillStyle = css; ctx.fill(); }
}

function roundRectPath(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    if (r <= 0) { ctx.rect(x, y, w, h); return; }
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
}

function ptsOf(points) { return Array.from(points, (p) => { const t = Array.from(p); return [+t[0], +t[1]]; }); }

pygame.draw = {
    rect(surf, color, rect, width, border_radius) {
        const r = toRect(rect);
        width = width === undefined || width === null ? 0 : tr(width);
        const rad = border_radius === undefined || border_radius === null ? 0 : Math.max(0, tr(border_radius));
        if (r.w <= 0 || r.h <= 0) return r;
        if (width <= 0) {
            if (rad <= 0 && !(surf.srcalpha && parseColor(color)[3] < 255)) {
                const ctx = surf.ctx;
                ctx.fillStyle = cssColor(parseColor(color), !surf.srcalpha);
                ctx.fillRect(r.x, r.y, r.w, r.h);
                return r;
            }
            paint(surf, color, (ctx) => roundRectPath(ctx, r.x, r.y, r.w, r.h, rad), "fill");
            return r;
        }
        // outline drawn inside the rect, like pygame
        const wd = Math.min(width, Math.floor(Math.min(r.w, r.h) / 2) || 1);
        paint(surf, color, (ctx) => roundRectPath(ctx, r.x + wd / 2, r.y + wd / 2, r.w - wd, r.h - wd,
            Math.max(0, rad - wd / 2)), "stroke", wd);
        return r;
    },
    line(surf, color, start, end, width) {
        width = width === undefined || width === null ? 1 : tr(width);
        if (width < 1) return null;
        const [x1, y1] = seq2(start), [x2, y2] = seq2(end);
        const ax1 = Math.trunc(x1), ay1 = Math.trunc(y1), ax2 = Math.trunc(x2), ay2 = Math.trunc(y2);
        const c = parseColor(color);
        if (width === 1 && (ay1 === ay2 || ax1 === ax2) && !(surf.srcalpha && c[3] < 255)) {
            // axis-aligned hairline: exact pixels, end point included
            const ctx = surf.ctx;
            ctx.fillStyle = cssColor(c, !surf.srcalpha);
            ctx.fillRect(Math.min(ax1, ax2), Math.min(ay1, ay2), Math.abs(ax2 - ax1) + 1, Math.abs(ay2 - ay1) + 1);
            return null;
        }
        const off = width % 2 === 1 ? 0.5 : 0;
        paint(surf, color, (ctx) => { ctx.moveTo(x1 + off, y1 + off); ctx.lineTo(x2 + off, y2 + off); }, "stroke", width);
        return null;
    },
    lines(surf, color, closed, points, width) {
        width = width === undefined || width === null ? 1 : tr(width);
        const pts = ptsOf(points);
        if (pts.length < 2) return null;
        const off = width % 2 === 1 ? 0.5 : 0;
        paint(surf, color, (ctx) => {
            ctx.moveTo(pts[0][0] + off, pts[0][1] + off);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + off, pts[i][1] + off);
            if (py.bool(closed)) ctx.closePath();
        }, "stroke", width);
        return null;
    },
    polygon(surf, color, points, width) {
        width = width === undefined || width === null ? 0 : tr(width);
        const pts = ptsOf(points);
        if (pts.length < 3) return null;
        if (width > 0) return pygame.draw.lines(surf, color, true, pts, width);
        paint(surf, color, (ctx) => {
            ctx.moveTo(pts[0][0] + 0.5, pts[0][1] + 0.5);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + 0.5, pts[i][1] + 0.5);
            ctx.closePath();
        }, "fill");
        return null;
    },
    circle(surf, color, center, radius, width) {
        width = width === undefined || width === null ? 0 : tr(width);
        const [cx, cy] = seq2(center);
        const r = +radius;
        if (r < 1) return null;
        if (width > 0) {
            paint(surf, color, (ctx) => ctx.arc(cx + 0.5, cy + 0.5, Math.max(0, r - width / 2), 0, Math.PI * 2), "stroke", width);
        } else {
            paint(surf, color, (ctx) => ctx.arc(cx + 0.5, cy + 0.5, r, 0, Math.PI * 2), "fill");
        }
        return null;
    },
};

pygame.transform = {
    smoothscale(surf, size) {
        const [w, h] = seq2(size);
        const src = surf instanceof TextSurface ? surf._materialize() : surf;
        const out = new Surface([w, h], src.srcalpha ? pygame.SRCALPHA : 0);
        const ctx = out.ctx;
        ctx.imageSmoothingQuality = "high";
        if (src.w > 0 && src.h > 0) ctx.drawImage(src.canvas, 0, 0, src.w * src.scale, src.h * src.scale, 0, 0, out.w, out.h);
        out.alpha = src.alpha;
        return out;
    },
    scale(surf, size) { return pygame.transform.smoothscale(surf, size); },
    flip(surf, fx, fy) {
        const src = surf instanceof TextSurface ? surf._materialize() : surf;
        const out = new Surface([src.w, src.h], src.srcalpha ? pygame.SRCALPHA : 0);
        const ctx = out.ctx;
        ctx.save();
        ctx.translate(fx ? src.w : 0, fy ? src.h : 0);
        ctx.scale(fx ? -1 : 1, fy ? -1 : 1);
        ctx.drawImage(src.canvas, 0, 0, src.w * src.scale, src.h * src.scale, 0, 0, src.w, src.h);
        ctx.restore();
        return out;
    },
};

// images under assets/ are preloaded by the loader (none exist yet)
pygame.__images = new Map();
pygame.image = {
    load(path) {
        const key = String(path).replace(/\\/g, "/").replace(/^\.\//, "");
        const img = pygame.__images.get(key);
        if (!img) throw new py.Exception("Couldn't open " + path);
        const s = new Surface([img.width, img.height], pygame.SRCALPHA);
        s.ctx.drawImage(img, 0, 0);
        return s;
    },
};

// ---- display, events, time ----------------------------------------------
pygame.__events = [];
pygame.__mouse = [0, 0];
pygame.__start = performance.now();
pygame.__screen = null;
pygame.__canvas = null;

pygame.init = function () { return [0, 0]; };
pygame.quit = function () { return null; };
pygame.display = {
    set_mode(size) {
        const [w, h] = seq2(size);
        const canvas = pygame.__canvas;
        canvas.width = Math.ceil(w * pygame.SCALE);
        canvas.height = Math.ceil(h * pygame.SCALE);
        // the visible canvas becomes the screen Surface
        Surface.prototype._canvasOverride = canvas;
        const s = new Surface([w, h], 0);
        delete Surface.prototype._canvasOverride;
        pygame.__screen = s;
        return s;
    },
    set_caption(t) { if (typeof document !== "undefined") document.title = t; return null; },
    set_icon() { return null; },
    flip() { return null; },
    update() { return null; },
    get_surface() { return pygame.__screen; },
};
pygame.event = {
    get() {
        const ev = pygame.__events;
        pygame.__events = [];
        return ev;
    },
    post(e) { pygame.__events.push(e); return null; },
};
pygame.mouse = {
    get_pos() { return [pygame.__mouse[0], pygame.__mouse[1]]; },
    get_pressed() { return [!!pygame.__mouseDown, false, false]; },
};
pygame.time = {
    get_ticks() { return Math.floor(performance.now() - pygame.__start); },
    Clock: function () {
        let last = performance.now();
        return {
            tick() {
                const now = performance.now();
                const dt = now - last;
                last = now;
                return dt;
            },
            get_fps() { return 60; },
        };
    },
};

globalThis.pygame = pygame;
