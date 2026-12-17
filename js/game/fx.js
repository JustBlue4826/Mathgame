// ============================================================
// fx.js -- ported from fx.py
// ============================================================
defineModule("fx", function (__M) {
"use strict";
let TAU, FX_CORE, FX_CREST, FX_CREST_HI, FX_DEEP, FX_MID, PARALLAX_EASE, PARALLAX_PX, RIPPLE_LIFE, RIPPLE_MAX_R, RIPPLE_MIN_R, RIPPLE_VERTS, SCREEN_H, SCREEN_W, TRAIL_LIFE, TRAIL_WIDTH;
py.exports(__M, {
    TAU: [() => TAU, (v) => { TAU = v; }],
    Ripple: [() => Ripple, null],
    Trail: [() => Trail, null],
    CursorFX: [() => CursorFX, null],
    Parallax: [() => Parallax, null],
    FX_CORE: [() => FX_CORE, (v) => { FX_CORE = v; }],
    FX_CREST: [() => FX_CREST, (v) => { FX_CREST = v; }],
    FX_CREST_HI: [() => FX_CREST_HI, (v) => { FX_CREST_HI = v; }],
    FX_DEEP: [() => FX_DEEP, (v) => { FX_DEEP = v; }],
    FX_MID: [() => FX_MID, (v) => { FX_MID = v; }],
    PARALLAX_EASE: [() => PARALLAX_EASE, (v) => { PARALLAX_EASE = v; }],
    PARALLAX_PX: [() => PARALLAX_PX, (v) => { PARALLAX_PX = v; }],
    RIPPLE_LIFE: [() => RIPPLE_LIFE, (v) => { RIPPLE_LIFE = v; }],
    RIPPLE_MAX_R: [() => RIPPLE_MAX_R, (v) => { RIPPLE_MAX_R = v; }],
    RIPPLE_MIN_R: [() => RIPPLE_MIN_R, (v) => { RIPPLE_MIN_R = v; }],
    RIPPLE_VERTS: [() => RIPPLE_VERTS, (v) => { RIPPLE_VERTS = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    TRAIL_LIFE: [() => TRAIL_LIFE, (v) => { TRAIL_LIFE = v; }],
    TRAIL_WIDTH: [() => TRAIL_WIDTH, (v) => { TRAIL_WIDTH = v; }],
});

// ============================================================
// fx.py  --  FULL REPLACEMENT  (v4.2)
//   smaller, shorter-lived, near-circular ripple with a
//   non-uniform neon-blue crest
// ============================================================
({ FX_CORE, FX_CREST, FX_CREST_HI, FX_DEEP, FX_MID, PARALLAX_EASE, PARALLAX_PX, RIPPLE_LIFE, RIPPLE_MAX_R, RIPPLE_MIN_R, RIPPLE_VERTS, SCREEN_H, SCREEN_W, TRAIL_LIFE, TRAIL_WIDTH } = requireModule("settings"));
TAU = py.math.pi * 2.0;

class Ripple extends PyObject {
    /*
     * Near-circular expanding wave. The rim ("crest") is deliberately
     * uneven: a smooth random profile around the ring decides where the
     * crest is bright, where it is faint, and where it is absent.
     *
     */
    __init__(pos) {
        const self = this;
        self.pos = [py.float(py.get(pos, 0)), py.float(py.get(pos, 1))];
        self.t = 0.0;
        self.life = RIPPLE_LIFE * py.random.uniform(0.86, 1.0);
        self.r0 = py.random.uniform(RIPPLE_MIN_R, RIPPLE_MIN_R + 4);
        self.r1 = py.random.uniform(RIPPLE_MAX_R * 0.74, RIPPLE_MAX_R);
        self.n = py.random.randint(py.get(RIPPLE_VERTS, 0), py.get(RIPPLE_VERTS, 1));
        self.rot = py.random.uniform(0.0, TAU);
        self.spin = py.random.uniform(-0.55, 0.55);
        self.wob = py.random.uniform(1.3, 2.8);
        // undulation: low-amplitude smooth radial harmonics (kept)
        self.harm = py.range(3).map((_) => [py.random.uniform(0.012, 0.034), py.random.randint(2, 5), py.random.uniform(0.0, TAU)]);
        // crest profile: decides brightness of the rim per angle
        self.cprof = py.range(3).map((_) => [py.random.uniform(0.45, 1.0), py.random.randint(1, 4), py.random.uniform(0.0, TAU)]);
        self.cbias = py.random.uniform(-0.34, 0.26);
        self.cgain = py.random.uniform(1.05, 1.75);
        self.tint = py.random.uniform(0.0, 1.0);
        self.echo = py.random.uniform(0.2, 0.36);
    }

    alive() {
        const self = this;
        return py.lt(self.t, self.life);
    }

    update(dt) {
        const self = this;
        self.t = py.iadd(self.t, dt);
        return self.alive();
    }

    _radius_at(a, rad) {
        const self = this;
        let amp, k, ph, w;
        w = 1.0;
        for ([amp, k, ph] of py.iter(self.harm)) {
            w += amp * py.math.sin(py.add(py.mul(k, a), ph) + py.mul(self.t, self.wob) * 5.0);
        }
        return rad * w;
    }

    _crest_at(a) {
        const self = this;
        let amp, k, ph, tot, v;
        v = self.cbias;
        tot = 0.0;
        for ([amp, k, ph] of py.iter(self.cprof)) {
            v += amp * py.math.sin(py.add(py.mul(k, a), ph));
            tot += amp;
        }
        v = v / py.max(0.001, tot);
        v = (v + 1.0) * 0.5 * self.cgain;
        return py.max(0.0, py.min(1.0, v));
    }

    _pt(a, rad, cx, cy, squash) {
        const self = this;
        let r;
        r = self._radius_at(a, rad);
        return [cx + r * py.math.cos(a), cy + r * py.math.sin(a) * squash];
    }

    draw(layer) {
        const self = this;
        let a, a2, al, base, c, col, core_a, cr, cur, cx, cy, e2, ease, fade, i, inner_a, mix, p, p2, prev, pts, r2, rad, squash, step, w;
        p = py.max(0.0, py.min(1.0, self.t / self.life));
        ease = 1.0 - (1.0 - p) ** 3;
        rad = self.r0 + (self.r1 - self.r0) * ease;
        [cx, cy] = py.unpack(self.pos, 2);
        squash = 0.97;
        base = py.add(self.rot, py.mul(self.spin, self.t));
        step = TAU / self.n;
        // --- soft interior ---
        inner_a = py.int(66 * (1.0 - p) ** 2.2);
        if (inner_a > 2) {
            pts = py.range(self.n).map((i) => self._pt(base + i * step, rad * 0.93, cx, cy, squash));
            pygame.draw.polygon(layer, py.add(FX_MID, [inner_a]), pts);
        }
        // --- crest, segment by segment, non-uniform ---
        fade = (1.0 - p) ** 1.25;
        if (fade > 0.02) {
            prev = self._pt(base, rad, cx, cy, squash);
            for (i of py.range(1, self.n + 1)) {
                a = base + i * step;
                cur = self._pt(a, rad, cx, cy, squash);
                c = self._crest_at(a - py.mul(self.spin, self.t) - step * 0.5);
                al = py.int(250 * fade * c ** 1.6);
                if (al > 6) {
                    mix = py.min(1.0, c * (0.55 + 0.45 * self.tint));
                    col = [py.int(py.get(FX_CREST, 0) + (py.get(FX_CREST_HI, 0) - py.get(FX_CREST, 0)) * mix), py.int(py.get(FX_CREST, 1) + (py.get(FX_CREST_HI, 1) - py.get(FX_CREST, 1)) * mix), py.int(py.get(FX_CREST, 2) + (py.get(FX_CREST_HI, 2) - py.get(FX_CREST, 2)) * mix)];
                    w = 1 + py.int(2.4 * c * (1.0 - p * 0.6));
                    pygame.draw.line(layer, py.add(col, [al]), prev, cur, w);
                }
                prev = cur;
            }
        }
        // --- faint trailing echo ---
        p2 = p - self.echo;
        if (p2 > 0) {
            e2 = 1.0 - (1.0 - p2) ** 3;
            r2 = self.r0 + (self.r1 - self.r0) * e2 * 0.8;
            a2 = py.int(92 * (1.0 - p) ** 2.2);
            if (a2 > 3) {
                pts = py.range(self.n).map((i) => self._pt(base + i * step, r2, cx, cy, squash));
                pygame.draw.polygon(layer, py.add(FX_DEEP, [a2]), pts, 1);
            }
        }
        // --- hot core at the click point ---
        core_a = py.int(205 * (1.0 - p) ** 3.0);
        if (core_a > 4) {
            cr = py.max(2, py.int(6 * (1.0 - p)));
            pygame.draw.circle(layer, py.add(FX_CORE, [core_a]), [py.int(cx), py.int(cy)], cr);
        }
    }
}

class Trail extends PyObject {
    // Cyan drag ribbon. Only exists while the button is held down.
    __init__() {
        const self = this;
        self.pts = [];
    }

    clear() {
        const self = this;
        self.pts = [];
    }

    add(pos) {
        const self = this;
        let _, lx, ly;
        if (py.bool(self.pts)) {
            [lx, ly, _] = py.unpack(py.get(self.pts, -1), 3);
            if (py.abs(lx - py.get(pos, 0)) + py.abs(ly - py.get(pos, 1)) < 1.5) {
                return;
            }
        }
        self.pts.append([py.float(py.get(pos, 0)), py.float(py.get(pos, 1)), 0.0]);
        if (py.len(self.pts) > 72) {
            self.pts.pop(0);
        }
    }

    update(dt) {
        const self = this;
        let p;
        for (p of py.iter(self.pts)) {
            py.setitem(p, 2, py.iadd(py.get(p, 2), dt));
        }
        self.pts = (() => { const __r = []; for (const p of py.iter(self.pts)) if (py.get(p, 2) < TRAIL_LIFE) __r.push(p); return __r; })();
    }

    draw(layer) {
        const self = this;
        let _, a, al, ax, ay, bage, bx, by, ha, hage, head, hx, hy, i, n, w;
        n = py.len(self.pts);
        if (n < 2) {
            return;
        }
        for (i of py.range(1, n)) {
            [ax, ay, _] = py.unpack(py.get(self.pts, i - 1), 3);
            [bx, by, bage] = py.unpack(py.get(self.pts, i), 3);
            a = 1.0 - bage / TRAIL_LIFE;
            head = i / py.float(n);
            w = py.max(1, py.int(TRAIL_WIDTH * a * (0.35 + 0.65 * head)));
            al = py.int(215 * a * a);
            if (al < 4) {
                continue;
            }
            pygame.draw.line(layer, py.add(FX_MID, [al]), [ax, ay], [bx, by], w);
            if (w > 3) {
                pygame.draw.line(layer, py.add(FX_CORE, [py.int(al * 0.8)]), [ax, ay], [bx, by], py.max(1, Math.floor(w / 3)));
            }
        }
        [hx, hy, hage] = py.unpack(py.get(self.pts, -1), 3);
        ha = py.int(190 * (1.0 - hage / TRAIL_LIFE));
        if (ha > 5) {
            pygame.draw.circle(layer, py.add(FX_CORE, [ha]), [py.int(hx), py.int(hy)], py.max(2, Math.floor(TRAIL_WIDTH / 2)));
        }
    }
}

class CursorFX extends PyObject {
    // Owns the ripples and the drag trail. Always drawn last.
    __init__() {
        const self = this;
        self.layer = new pygame.Surface([SCREEN_W, SCREEN_H], pygame.SRCALPHA);
        self.ripples = [];
        self.trail = new Trail();
        self.down = false;
    }

    feed(e) {
        const self = this;
        if (py.eq(e.type, pygame.MOUSEBUTTONDOWN) && e.button === 1) {
            self.down = true;
            self.trail.clear();
            self.trail.add(e.pos);
            self.ripples.append(new Ripple(e.pos));
            if (py.len(self.ripples) > 14) {
                self.ripples.pop(0);
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            self.down = false;
        } else if (py.eq(e.type, pygame.MOUSEMOTION) && py.bool(self.down)) {
            self.trail.add(e.pos);
        }
    }

    update(dt) {
        const self = this;
        self.ripples = (() => { const __r = []; for (const r of py.iter(self.ripples)) if (py.bool(r.update(dt))) __r.push(r); return __r; })();
        self.trail.update(dt);
    }

    draw(screen) {
        const self = this;
        let r;
        if (!py.bool(self.ripples) && py.len(self.trail.pts) < 2) {
            return;
        }
        self.layer.fill([0, 0, 0, 0]);
        for (r of py.iter(self.ripples)) {
            r.draw(self.layer);
        }
        self.trail.draw(self.layer);
        screen.blit(self.layer, [0, 0]);
    }
}

class Parallax extends PyObject {
    // Smoothed normalised mouse offset. Purely visual.
    __init__(ease = PARALLAX_EASE) {
        const self = this;
        self.x = 0.0;
        self.y = 0.0;
        self.ease = ease;
    }

    update(dt) {
        const self = this;
        let k, mx, my, tx, ty;
        [mx, my] = py.unpack(pygame.mouse.get_pos(), 2);
        tx = (mx / py.float(SCREEN_W) - 0.5) * 2.0;
        ty = (my / py.float(SCREEN_H) - 0.5) * 2.0;
        k = py.min(1.0, py.mul(dt, self.ease));
        self.x += (tx - self.x) * k;
        self.y += (ty - self.y) * k;
    }

    at(depth = 1.0, vertical = 0.62) {
        const self = this;
        return [-self.x * depth * PARALLAX_PX, -self.y * depth * PARALLAX_PX * vertical];
    }

    i(depth = 1.0, vertical = 0.62) {
        const self = this;
        let ox, oy;
        [ox, oy] = py.unpack(self.at(depth, vertical), 2);
        return [py.int(py.round(ox)), py.int(py.round(oy))];
    }
}
});
