// ============================================================
// transitions.js -- ported from transitions.py
// ============================================================
defineModule("transitions", function (__M) {
"use strict";
let draw_text, fit_text, SPEC, ACCENT, ACCENT2, GREY, SCREEN_H, SCREEN_W, WHITE;
py.exports(__M, {
    draw_text: [() => draw_text, (v) => { draw_text = v; }],
    fit_text: [() => fit_text, (v) => { fit_text = v; }],
    _clamp: [() => _clamp, null],
    smoothstep: [() => smoothstep, null],
    ease_out: [() => ease_out, null],
    ease_in: [() => ease_in, null],
    _mix: [() => _mix, null],
    SPEC: [() => SPEC, (v) => { SPEC = v; }],
    Transition: [() => Transition, null],
    ACCENT: [() => ACCENT, (v) => { ACCENT = v; }],
    ACCENT2: [() => ACCENT2, (v) => { ACCENT2 = v; }],
    GREY: [() => GREY, (v) => { GREY = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    WHITE: [() => WHITE, (v) => { WHITE = v; }],
});

// ============================================================
// transitions.py  --  scene transition effects  (v4.7)
//   cross-fade · dip to black · fade-in on launch
//   slide forward / back · zoom in / out
//   battle encounter: shutters close, title card, shutters open
// ============================================================
({ ACCENT, ACCENT2, GREY, SCREEN_H, SCREEN_W, WHITE } = requireModule("settings"));
({ draw_text, fit_text } = requireModule("ui"));

function _clamp(p) {
    return py.max(0.0, py.min(1.0, p));
}

function smoothstep(p) {
    p = _clamp(p);
    return py.mul(p, p) * (3 - 2 * p);
}

function ease_out(p) {
    return 1 - (1 - _clamp(p)) ** 3;
}

function ease_in(p) {
    return _clamp(p) ** 3;
}

function _mix(a, b, t) {
    return py.tuple(Array.from(py.zip(a, b), ([x, y]) => py.int(x + (y - x) * t)));
}

// kind -> (default seconds, input opens at, new scene starts updating at)
//   both thresholds are fractions of the duration
SPEC = py.dict({fade: [0.28, 0.5, 0.0], fade_black: [0.36, 0.5, 0.0], fade_in: [0.5, 0.0, 0.0], slide: [0.36, 0.5, 0.0], slide_back: [0.36, 0.5, 0.0], zoom: [0.3, 0.5, 0.0], zoom_out: [0.3, 0.5, 0.0], battle: [1.3, 0.8, 0.58]});

class Transition extends PyObject {
    /*
     * Snapshot of the old frame, blended into the new scene as it draws.
     * info (battle only): {"title", "sub", "col"} for the title card.
     *
     */
    __init__(kind, old_surf, dur = null, info = null) {
        const self = this;
        let base;
        self.kind = py.contains(SPEC, kind) ? kind : "fade";
        [base, self.open_at, self.run_at] = py.unpack(py.get(SPEC, self.kind), 3);
        self.dur = dur == null ? base : dur;
        self.old = old_surf;
        self.info = py.or(info, () => py.dict());
        self.t = 0.0;
        self._veil = new pygame.Surface([SCREEN_W, SCREEN_H]);
    }

    done() {
        const self = this;
        return py.ge(self.t, self.dur);
    }

    update(dt) {
        const self = this;
        self.t = py.iadd(self.t, dt);
    }

    accepts_input() {
        // Clicks and keys reach the new scene only after this point.
        const self = this;
        return py.ge(self.t, py.mul(self.dur, self.open_at));
    }

    scene_runs() {
        /*
         * The new scene's update() is held until this point, so nothing
         * (a battle clock, an enemy entrance) starts behind the effect.
         */
        const self = this;
        return py.ge(self.t, py.mul(self.dur, self.run_at));
    }

    draw(screen, new_) {
        const self = this;
        let p;
        p = self.dur > 0 ? _clamp(self.t / self.dur) : 1.0;
        py.getattr(self, "_" + self.kind)(screen, new_, p);
    }

    // ---- helpers -------------------------------------------------
    _shade(screen, col, alpha) {
        const self = this;
        if (alpha <= 0) {
            return;
        }
        self._veil.fill(col);
        self._veil.set_alpha(py.int(py.max(0, py.min(255, alpha))));
        screen.blit(self._veil, [0, 0]);
    }

    // ---- effects -------------------------------------------------
    _fade(screen, new_, p) {
        const self = this;
        let old;
        screen.blit(new_, [0, 0]);
        old = self.old.copy();
        old.set_alpha(py.int(255 * (1 - smoothstep(p))));
        screen.blit(old, [0, 0]);
    }

    _fade_black(screen, new_, p) {
        const self = this;
        let e;
        e = smoothstep(p);
        if (e < 0.5) {
            screen.blit(self.old, [0, 0]);
            self._shade(screen, [0, 0, 0], 255 * e / 0.5);
        } else {
            screen.blit(new_, [0, 0]);
            self._shade(screen, [0, 0, 0], 255 * (1 - (e - 0.5) / 0.5));
        }
    }

    _fade_in(screen, new_, p) {
        const self = this;
        screen.blit(new_, [0, 0]);
        self._shade(screen, [0, 0, 0], 255 * (1 - smoothstep(p)));
    }

    _slide_dir(screen, new_, p, d) {
        const self = this;
        let e;
        e = smoothstep(p);
        screen.blit(self.old, [py.int(py.mul(py.mul(-d, SCREEN_W), e) * 0.35), 0]);
        self._shade(screen, [0, 0, 0], 150 * e);
        screen.blit(new_, [py.int(py.mul(d, SCREEN_W) * (1 - e)), 0]);
    }

    _slide(screen, new_, p) {
        const self = this;
        self._slide_dir(screen, new_, p, 1);
    }

    _slide_back(screen, new_, p) {
        const self = this;
        self._slide_dir(screen, new_, p, -1);
    }

    _scaled(surf, s, alpha) {
        const self = this;
        let h, img, w;
        [w, h] = [py.int(py.mul(SCREEN_W, s)), py.int(py.mul(SCREEN_H, s))];
        img = pygame.transform.smoothscale(surf, [w, h]);
        img.set_alpha(py.int(alpha));
        return [img, [Math.floor((SCREEN_W - w) / 2), Math.floor((SCREEN_H - h) / 2)]];
    }

    _zoom(screen, new_, p) {
        const self = this;
        let e, img, pos;
        e = ease_out(p);
        screen.blit(self.old, [0, 0]);
        self._shade(screen, [0, 0, 0], 130 * e);
        [img, pos] = py.unpack(self._scaled(new_, 0.94 + 0.06 * e, 255 * smoothstep(p * 1.4)), 2);
        screen.blit(img, pos);
    }

    _zoom_out(screen, new_, p) {
        const self = this;
        let e, img, pos;
        e = ease_out(p);
        screen.blit(new_, [0, 0]);
        self._shade(screen, [0, 0, 0], 130 * (1 - e));
        [img, pos] = py.unpack(self._scaled(self.old, 1.0 - 0.06 * e, 255 * (1 - smoothstep(p * 1.4))), 2);
        screen.blit(img, pos);
    }

    // ---- battle encounter ----------------------------------------
    // bands fully closed by here
    // and start opening here
    _band_x(i, p) {
        /*
         * Left x of band i: closes in from alternate sides, then carries
         * on through and leaves by the opposite side.
         */
        const self = this;
        let L, S, c, cover, end, from_left, o, off_l, off_r, stagger, start;
        [S, L] = [self.SLANT, SCREEN_W + 2 * self.SLANT];
        from_left = py.mod(i, 2) === 0;
        [off_l, cover, off_r] = [-S - L, -S, SCREEN_W + 2 * S];
        stagger = i * 0.018;
        if (py.lt(p, self.OPEN_START)) {
            c = ease_out((p - stagger) / (self.CLOSE_END - 0.13));
            start = py.bool(from_left) ? off_l : off_r;
            return start + (cover - start) * c;
        }
        // the last band (largest stagger) is gone exactly at p = 1
        o = ease_in((p - self.OPEN_START - stagger) / (1.0 - self.OPEN_START - 0.018 * (self.BANDS - 1)));
        end = py.bool(from_left) ? off_r : off_l;
        return cover + (end - cover) * o;
    }

    _battle(screen, new_, p) {
        const self = this;
        let L, S, edge, fill, h, i, moving_right, poly, x, y0, y1;
        screen.blit(p < 0.5 ? self.old : new_, [0, 0]);
        if (p < 0.07) {
            // the "encounter" flash
            self._shade(screen, [255, 255, 255], 150 * (1 - p / 0.07));
        }
        [S, L] = [self.SLANT, SCREEN_W + 2 * self.SLANT];
        h = Math.floor(SCREEN_H / self.BANDS) + 2;
        for (i of py.range(self.BANDS)) {
            x = self._band_x(i, p);
            [y0, y1] = [i * Math.floor(SCREEN_H / self.BANDS) - 1, i * Math.floor(SCREEN_H / self.BANDS) + h];
            poly = [[x, y0], [py.add(x, L), y0], [py.add(x, L) - S, y1], [x - S, y1]];
            fill = py.mod(i, 2) === 0 ? [22, 24, 36] : [28, 30, 46];
            pygame.draw.polygon(screen, fill, poly);
            edge = py.mod(i, 2) === 0 ? ACCENT : ACCENT2;
            moving_right = py.eq((py.mod(i, 2) === 0), py.lt(p, self.OPEN_START));
            if (py.bool(moving_right)) {
                pygame.draw.line(screen, edge, [py.add(x, L), y0], [py.add(x, L) - S, y1], 3);
            } else {
                pygame.draw.line(screen, edge, [x, y0], [x - S, y1], 3);
            }
        }
        self._title_card(screen, p);
    }

    _title_card(screen, p) {
        const self = this;
        let a, bg, col, cx, cy, w;
        if (!(0.3 < p && p < 0.68) || !py.bool(self.info)) {
            return;
        }
        a = py.min(smoothstep((p - 0.3) / 0.08), smoothstep((0.68 - p) / 0.08));
        [cx, cy] = [Math.floor(SCREEN_W / 2), Math.floor(SCREEN_H / 2)];
        col = self.info.get("col", ACCENT);
        bg = [25, 27, 41];
        w = py.int(520 * ease_out((p - 0.3) / 0.2));
        if (w > 4) {
            pygame.draw.line(screen, _mix(bg, col, a), [cx - Math.floor(w / 2), cy - 44], [cx + Math.floor(w / 2), cy - 44], 2);
            pygame.draw.line(screen, _mix(bg, col, a), [cx - Math.floor(w / 2), cy + 44], [cx + Math.floor(w / 2), cy + 44], 2);
        }
        draw_text(screen, self.info.get("kicker", "BATTLE START"), cx, cy - 62, 14, _mix(bg, GREY, a), true);
        fit_text(screen, self.info.get("title", ""), cx, cy - 8, SCREEN_W - 160, 38, _mix(bg, WHITE, a), undefined, true, true);
        draw_text(screen, self.info.get("sub", ""), cx, cy + 26, 18, _mix(bg, col, a), true);
    }
}
py.classattr(Transition, "BANDS", 8);
py.classattr(Transition, "SLANT", 140);
py.classattr(Transition, "CLOSE_END", 0.36);
py.classattr(Transition, "OPEN_START", 0.62);
});
