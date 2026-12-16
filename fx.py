# ============================================================
# fx.py  --  FULL REPLACEMENT  (v4.2)
#   smaller, shorter-lived, near-circular ripple with a
#   non-uniform neon-blue crest
# ============================================================
import math
import random
import pygame
from settings import *

TAU = math.pi * 2.0


class Ripple:
    """
    Near-circular expanding wave. The rim ("crest") is deliberately
    uneven: a smooth random profile around the ring decides where the
    crest is bright, where it is faint, and where it is absent.
    """

    def __init__(self, pos):
        self.pos = (float(pos[0]), float(pos[1]))
        self.t = 0.0
        self.life = RIPPLE_LIFE * random.uniform(0.86, 1.0)
        self.r0 = random.uniform(RIPPLE_MIN_R, RIPPLE_MIN_R + 4)
        self.r1 = random.uniform(RIPPLE_MAX_R * 0.74, RIPPLE_MAX_R)
        self.n = random.randint(RIPPLE_VERTS[0], RIPPLE_VERTS[1])
        self.rot = random.uniform(0.0, TAU)
        self.spin = random.uniform(-0.55, 0.55)
        self.wob = random.uniform(1.3, 2.8)
        # undulation: low-amplitude smooth radial harmonics (kept)
        self.harm = [(random.uniform(0.012, 0.034),
                      random.randint(2, 5),
                      random.uniform(0.0, TAU)) for _ in range(3)]
        # crest profile: decides brightness of the rim per angle
        self.cprof = [(random.uniform(0.45, 1.0),
                       random.randint(1, 4),
                       random.uniform(0.0, TAU)) for _ in range(3)]
        self.cbias = random.uniform(-0.34, 0.26)
        self.cgain = random.uniform(1.05, 1.75)
        self.tint = random.uniform(0.0, 1.0)
        self.echo = random.uniform(0.20, 0.36)

    def alive(self):
        return self.t < self.life

    def update(self, dt):
        self.t += dt
        return self.alive()

    def _radius_at(self, a, rad):
        w = 1.0
        for amp, k, ph in self.harm:
            w += amp * math.sin(k * a + ph + self.t * self.wob * 5.0)
        return rad * w

    def _crest_at(self, a):
        v = self.cbias
        tot = 0.0
        for amp, k, ph in self.cprof:
            v += amp * math.sin(k * a + ph)
            tot += amp
        v = v / max(0.001, tot)
        v = (v + 1.0) * 0.5 * self.cgain
        return max(0.0, min(1.0, v))

    def _pt(self, a, rad, cx, cy, squash):
        r = self._radius_at(a, rad)
        return (cx + r * math.cos(a), cy + r * math.sin(a) * squash)

    def draw(self, layer):
        p = max(0.0, min(1.0, self.t / self.life))
        ease = 1.0 - (1.0 - p) ** 3
        rad = self.r0 + (self.r1 - self.r0) * ease
        cx, cy = self.pos
        squash = 0.97
        base = self.rot + self.spin * self.t
        step = TAU / self.n

        # --- soft interior ---
        inner_a = int(66 * (1.0 - p) ** 2.2)
        if inner_a > 2:
            pts = [self._pt(base + i * step, rad * 0.93, cx, cy, squash)
                   for i in range(self.n)]
            pygame.draw.polygon(layer, FX_MID + (inner_a,), pts)

        # --- crest, segment by segment, non-uniform ---
        fade = (1.0 - p) ** 1.25
        if fade > 0.02:
            prev = self._pt(base, rad, cx, cy, squash)
            for i in range(1, self.n + 1):
                a = base + i * step
                cur = self._pt(a, rad, cx, cy, squash)
                c = self._crest_at(a - self.spin * self.t - step * 0.5)
                al = int(250 * fade * (c ** 1.6))
                if al > 6:
                    mix = min(1.0, c * (0.55 + 0.45 * self.tint))
                    col = (int(FX_CREST[0] + (FX_CREST_HI[0] - FX_CREST[0]) * mix),
                           int(FX_CREST[1] + (FX_CREST_HI[1] - FX_CREST[1]) * mix),
                           int(FX_CREST[2] + (FX_CREST_HI[2] - FX_CREST[2]) * mix))
                    w = 1 + int(2.4 * c * (1.0 - p * 0.6))
                    pygame.draw.line(layer, col + (al,), prev, cur, w)
                prev = cur

        # --- faint trailing echo ---
        p2 = p - self.echo
        if p2 > 0:
            e2 = 1.0 - (1.0 - p2) ** 3
            r2 = self.r0 + (self.r1 - self.r0) * e2 * 0.80
            a2 = int(92 * (1.0 - p) ** 2.2)
            if a2 > 3:
                pts = [self._pt(base + i * step, r2, cx, cy, squash)
                       for i in range(self.n)]
                pygame.draw.polygon(layer, FX_DEEP + (a2,), pts, 1)

        # --- hot core at the click point ---
        core_a = int(205 * (1.0 - p) ** 3.0)
        if core_a > 4:
            cr = max(2, int(6 * (1.0 - p)))
            pygame.draw.circle(layer, FX_CORE + (core_a,),
                               (int(cx), int(cy)), cr)


class Trail:
    """Cyan drag ribbon. Only exists while the button is held down."""

    def __init__(self):
        self.pts = []

    def clear(self):
        self.pts = []

    def add(self, pos):
        if self.pts:
            lx, ly, _ = self.pts[-1]
            if abs(lx - pos[0]) + abs(ly - pos[1]) < 1.5:
                return
        self.pts.append([float(pos[0]), float(pos[1]), 0.0])
        if len(self.pts) > 72:
            self.pts.pop(0)

    def update(self, dt):
        for p in self.pts:
            p[2] += dt
        self.pts = [p for p in self.pts if p[2] < TRAIL_LIFE]

    def draw(self, layer):
        n = len(self.pts)
        if n < 2:
            return
        for i in range(1, n):
            ax, ay, _ = self.pts[i - 1]
            bx, by, bage = self.pts[i]
            a = 1.0 - (bage / TRAIL_LIFE)
            head = i / float(n)
            w = max(1, int(TRAIL_WIDTH * a * (0.35 + 0.65 * head)))
            al = int(215 * a * a)
            if al < 4:
                continue
            pygame.draw.line(layer, FX_MID + (al,), (ax, ay), (bx, by), w)
            if w > 3:
                pygame.draw.line(layer, FX_CORE + (int(al * 0.8),),
                                 (ax, ay), (bx, by), max(1, w // 3))
        hx, hy, hage = self.pts[-1]
        ha = int(190 * (1.0 - hage / TRAIL_LIFE))
        if ha > 5:
            pygame.draw.circle(layer, FX_CORE + (ha,), (int(hx), int(hy)),
                               max(2, TRAIL_WIDTH // 2))


class CursorFX:
    """Owns the ripples and the drag trail. Always drawn last."""

    def __init__(self):
        self.layer = pygame.Surface((SCREEN_W, SCREEN_H), pygame.SRCALPHA)
        self.ripples = []
        self.trail = Trail()
        self.down = False

    def feed(self, e):
        if e.type == pygame.MOUSEBUTTONDOWN and e.button == 1:
            self.down = True
            self.trail.clear()
            self.trail.add(e.pos)
            self.ripples.append(Ripple(e.pos))
            if len(self.ripples) > 14:
                self.ripples.pop(0)
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            self.down = False
        elif e.type == pygame.MOUSEMOTION and self.down:
            self.trail.add(e.pos)

    def update(self, dt):
        self.ripples = [r for r in self.ripples if r.update(dt)]
        self.trail.update(dt)

    def draw(self, screen):
        if not self.ripples and len(self.trail.pts) < 2:
            return
        self.layer.fill((0, 0, 0, 0))
        for r in self.ripples:
            r.draw(self.layer)
        self.trail.draw(self.layer)
        screen.blit(self.layer, (0, 0))


class Parallax:
    """Smoothed normalised mouse offset. Purely visual."""

    def __init__(self, ease=PARALLAX_EASE):
        self.x = 0.0
        self.y = 0.0
        self.ease = ease

    def update(self, dt):
        mx, my = pygame.mouse.get_pos()
        tx = (mx / float(SCREEN_W) - 0.5) * 2.0
        ty = (my / float(SCREEN_H) - 0.5) * 2.0
        k = min(1.0, dt * self.ease)
        self.x += (tx - self.x) * k
        self.y += (ty - self.y) * k

    def at(self, depth=1.0, vertical=0.62):
        return (-self.x * depth * PARALLAX_PX,
                -self.y * depth * PARALLAX_PX * vertical)

    def i(self, depth=1.0, vertical=0.62):
        ox, oy = self.at(depth, vertical)
        return int(round(ox)), int(round(oy))