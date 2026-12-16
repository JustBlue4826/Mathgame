# ============================================================
# transitions.py  --  scene transition effects  (v4.7)
#   cross-fade · dip to black · fade-in on launch
#   slide forward / back · zoom in / out
#   battle encounter: shutters close, title card, shutters open
# ============================================================
import pygame
from settings import *
from ui import draw_text, fit_text


def _clamp(p):
    return max(0.0, min(1.0, p))


def smoothstep(p):
    p = _clamp(p)
    return p * p * (3 - 2 * p)


def ease_out(p):
    return 1 - (1 - _clamp(p)) ** 3


def ease_in(p):
    return _clamp(p) ** 3


def _mix(a, b, t):
    return tuple(int(x + (y - x) * t) for x, y in zip(a, b))


# kind -> (default seconds, input opens at, new scene starts updating at)
#   both thresholds are fractions of the duration
SPEC = {
    "fade":       (0.28, 0.5, 0.0),
    "fade_black": (0.36, 0.5, 0.0),
    "fade_in":    (0.50, 0.0, 0.0),
    "slide":      (0.36, 0.5, 0.0),
    "slide_back": (0.36, 0.5, 0.0),
    "zoom":       (0.30, 0.5, 0.0),
    "zoom_out":   (0.30, 0.5, 0.0),
    "battle":     (1.30, 0.80, 0.58),
}


class Transition:
    """
    Snapshot of the old frame, blended into the new scene as it draws.
    info (battle only): {"title", "sub", "col"} for the title card.
    """

    def __init__(self, kind, old_surf, dur=None, info=None):
        self.kind = kind if kind in SPEC else "fade"
        base, self.open_at, self.run_at = SPEC[self.kind]
        self.dur = base if dur is None else dur
        self.old = old_surf
        self.info = info or {}
        self.t = 0.0
        self._veil = pygame.Surface((SCREEN_W, SCREEN_H))

    def done(self):
        return self.t >= self.dur

    def update(self, dt):
        self.t += dt

    def accepts_input(self):
        """Clicks and keys reach the new scene only after this point."""
        return self.t >= self.dur * self.open_at

    def scene_runs(self):
        """The new scene's update() is held until this point, so nothing
        (a battle clock, an enemy entrance) starts behind the effect."""
        return self.t >= self.dur * self.run_at

    def draw(self, screen, new):
        p = _clamp(self.t / self.dur) if self.dur > 0 else 1.0
        getattr(self, "_" + self.kind)(screen, new, p)

    # ---- helpers -------------------------------------------------
    def _shade(self, screen, col, alpha):
        if alpha <= 0:
            return
        self._veil.fill(col)
        self._veil.set_alpha(int(max(0, min(255, alpha))))
        screen.blit(self._veil, (0, 0))

    # ---- effects -------------------------------------------------
    def _fade(self, screen, new, p):
        screen.blit(new, (0, 0))
        old = self.old.copy()
        old.set_alpha(int(255 * (1 - smoothstep(p))))
        screen.blit(old, (0, 0))

    def _fade_black(self, screen, new, p):
        e = smoothstep(p)
        if e < 0.5:
            screen.blit(self.old, (0, 0))
            self._shade(screen, (0, 0, 0), 255 * e / 0.5)
        else:
            screen.blit(new, (0, 0))
            self._shade(screen, (0, 0, 0), 255 * (1 - (e - 0.5) / 0.5))

    def _fade_in(self, screen, new, p):
        screen.blit(new, (0, 0))
        self._shade(screen, (0, 0, 0), 255 * (1 - smoothstep(p)))

    def _slide_dir(self, screen, new, p, d):
        e = smoothstep(p)
        screen.blit(self.old, (int(-d * SCREEN_W * e * 0.35), 0))
        self._shade(screen, (0, 0, 0), 150 * e)
        screen.blit(new, (int(d * SCREEN_W * (1 - e)), 0))

    def _slide(self, screen, new, p):
        self._slide_dir(screen, new, p, 1)

    def _slide_back(self, screen, new, p):
        self._slide_dir(screen, new, p, -1)

    def _scaled(self, surf, s, alpha):
        w, h = int(SCREEN_W * s), int(SCREEN_H * s)
        img = pygame.transform.smoothscale(surf, (w, h))
        img.set_alpha(int(alpha))
        return img, ((SCREEN_W - w) // 2, (SCREEN_H - h) // 2)

    def _zoom(self, screen, new, p):
        e = ease_out(p)
        screen.blit(self.old, (0, 0))
        self._shade(screen, (0, 0, 0), 130 * e)
        img, pos = self._scaled(new, 0.94 + 0.06 * e, 255 * smoothstep(p * 1.4))
        screen.blit(img, pos)

    def _zoom_out(self, screen, new, p):
        e = ease_out(p)
        screen.blit(new, (0, 0))
        self._shade(screen, (0, 0, 0), 130 * (1 - e))
        img, pos = self._scaled(self.old, 1.0 - 0.06 * e,
                                255 * (1 - smoothstep(p * 1.4)))
        screen.blit(img, pos)

    # ---- battle encounter ----------------------------------------
    BANDS = 8
    SLANT = 140
    CLOSE_END = 0.36           # bands fully closed by here
    OPEN_START = 0.62          # and start opening here

    def _band_x(self, i, p):
        """Left x of band i: closes in from alternate sides, then carries
        on through and leaves by the opposite side."""
        S, L = self.SLANT, SCREEN_W + 2 * self.SLANT
        from_left = i % 2 == 0
        off_l, cover, off_r = -S - L, -S, SCREEN_W + 2 * S
        stagger = i * 0.018
        if p < self.OPEN_START:
            c = ease_out((p - stagger) / (self.CLOSE_END - 0.13))
            start = off_l if from_left else off_r
            return start + (cover - start) * c
        # the last band (largest stagger) is gone exactly at p = 1
        o = ease_in((p - self.OPEN_START - stagger)
                     / (1.0 - self.OPEN_START - 0.018 * (self.BANDS - 1)))
        end = off_r if from_left else off_l
        return cover + (end - cover) * o

    def _battle(self, screen, new, p):
        screen.blit(self.old if p < 0.5 else new, (0, 0))
        if p < 0.07:                                  # the "encounter" flash
            self._shade(screen, (255, 255, 255), 150 * (1 - p / 0.07))
        S, L = self.SLANT, SCREEN_W + 2 * self.SLANT
        h = SCREEN_H // self.BANDS + 2
        for i in range(self.BANDS):
            x = self._band_x(i, p)
            y0, y1 = i * (SCREEN_H // self.BANDS) - 1, i * (SCREEN_H // self.BANDS) + h
            poly = [(x, y0), (x + L, y0), (x + L - S, y1), (x - S, y1)]
            fill = (22, 24, 36) if i % 2 == 0 else (28, 30, 46)
            pygame.draw.polygon(screen, fill, poly)
            edge = ACCENT if i % 2 == 0 else ACCENT2
            moving_right = (i % 2 == 0) == (p < self.OPEN_START)
            if moving_right:
                pygame.draw.line(screen, edge, (x + L, y0), (x + L - S, y1), 3)
            else:
                pygame.draw.line(screen, edge, (x, y0), (x - S, y1), 3)
        self._title_card(screen, p)

    def _title_card(self, screen, p):
        if not (0.30 < p < 0.68) or not self.info:
            return
        a = min(smoothstep((p - 0.30) / 0.08), smoothstep((0.68 - p) / 0.08))
        cx, cy = SCREEN_W // 2, SCREEN_H // 2
        col = self.info.get("col", ACCENT)
        bg = (25, 27, 41)
        w = int(520 * ease_out((p - 0.30) / 0.20))
        if w > 4:
            pygame.draw.line(screen, _mix(bg, col, a), (cx - w // 2, cy - 44),
                             (cx + w // 2, cy - 44), 2)
            pygame.draw.line(screen, _mix(bg, col, a), (cx - w // 2, cy + 44),
                             (cx + w // 2, cy + 44), 2)
        draw_text(screen, self.info.get("kicker", "BATTLE START"), cx, cy - 62,
                  14, _mix(bg, GREY, a), center=True)
        fit_text(screen, self.info.get("title", ""), cx, cy - 8, SCREEN_W - 160,
                 38, _mix(bg, WHITE, a), bold=True, center=True)
        draw_text(screen, self.info.get("sub", ""), cx, cy + 26, 18,
                  _mix(bg, col, a), center=True)
