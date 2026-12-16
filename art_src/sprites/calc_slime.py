"""Calculation Slime  -  150 x 140  (ref: calculation_slime_ref.PNG)"""
import math
from spritekit import *
import glyphs as G

ID = 'calc_slime'
SIZE = (150, 140)

DOME = [(78, 19.5), (97, 23.5), (112, 33), (124, 46), (132, 61), (137.5, 77), (140.5, 92),
        (141, 97.5), (131, 103), (114, 109), (96, 114), (76, 117.5), (55, 119.5), (33, 119.5),
        (17, 118), (9.5, 114.5), (9, 100), (11.5, 84), (16, 66), (25, 48), (39, 33), (58, 23)]


def faithful(c):
    INK = '#14161c'
    dome = smooth(DOME, t=0.85)
    body(c, dome, '#93E8BE', shade='#5fc79a', sd=(-6, -6), grad=False, shade_a=0.8)
    c.stroke(dome, INK, 1.9)
    # divide sign
    c.stroke(line((63, 32.2), (79, 30.6)), INK, 1.7)
    c.fill(circle(70.6, 27, 1.5), INK)
    c.fill(circle(71, 35.4, 1.5), INK)
    # minus-plus eyes
    for (bx0, bx1, by), (vx, vy0, vy1), (hx0, hx1, hy) in (
            ((46.5, 63.5, 45), (54.5, 51, 70), (45, 64.5, 61)),
            ((83.5, 103.5, 40.5), (93.7, 48, 72), (80, 106, 58))):
        c.stroke(line((bx0, by), (bx1, by - 0.4)), INK, 1.7)
        c.stroke(line((vx, vy0), (vx + 0.2, vy1)), INK, 1.7)
        c.stroke(line((hx0, hy), (hx1, hy - 0.8)), INK, 1.7)
    # times mouth
    c.stroke(line((70.5, 88), (83.5, 96.5)), INK, 1.7)
    c.stroke(line((83.5, 83.5), (72.5, 100)), INK, 1.7)


# ---------------------------------------------------------------- edited
LINE = '#0d3b30'
LIGHT, MID, DARK = '#c8ffe3', '#45d09a', '#178a6a'
PULSE = '#fff6b8'


def edited(c):
    # crouched, leaning left - ready to dart
    pts = [(92, 26), (108, 30), (121, 40), (131, 55), (138, 74), (142, 94), (141, 108),
           (128, 115), (106, 120), (80, 123), (52, 123), (28, 121), (12, 116), (7, 106),
           (12, 92), (24, 74), (40, 56), (58, 40), (74, 30)]
    dome = smooth(pts, t=0.9)

    # speed streaks (behind, to the right)
    for (y, x0, x1) in ((60, 137, 146), (76, 140, 147.5), (92, 142, 147)):
        c.stroke(line((x0, y), (x1, y)), '#9ff7d0', 1.6, a=0.75)

    c.fill(dome, Lin(30, 30, 120, 120, (0, LIGHT), (0.45, MID), (1, DARK)))
    with c.clip(dome):
        # facets: shade each triangle by its centroid vs the upper-left light
        V = [(92, 26), (121, 40), (138, 74), (141, 108), (106, 120), (52, 123), (12, 116),
             (24, 74), (58, 40), (78, 58), (106, 62), (60, 88), (94, 96), (124, 88), (36, 102),
             (78, 112), (40, 70)]
        tris = [(0, 1, 10), (0, 9, 10), (0, 8, 9), (1, 2, 10), (2, 13, 10), (2, 3, 13),
                (3, 4, 13), (4, 12, 13), (10, 13, 12), (9, 10, 12), (9, 11, 12), (8, 16, 9),
                (16, 11, 9), (7, 16, 8), (7, 14, 16), (14, 11, 16), (6, 14, 7), (6, 5, 14),
                (5, 15, 14), (14, 15, 11), (15, 12, 11), (15, 4, 12), (5, 4, 15)]
        for (i, j, k) in tris:
            a, b, d = V[i], V[j], V[k]
            cx, cy = (a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3
            lit = -((cx - 75) * 0.7 + (cy - 75) * 0.7) / 70.0          # -1..1
            h = (math.sin(i * 12.9898 + j * 78.233 + k * 3.1) * 43758.5) % 1.0
            colr = lighten(MID, 0.35 * lit + 0.08 * h) if lit > 0 else darken(MID, -0.45 * lit + 0.06 * h)
            c.fill(poly([a, b, d]), colr, a=0.55)
            c.stroke(poly([a, b, d]), '#e9fff4', 0.6, a=0.22)
        # light pulses racing along facet edges
        for seg in (((24, 74), (58, 40), (92, 26)), ((36, 102), (60, 88), (94, 96), (124, 88)),
                    ((78, 58), (106, 62), (138, 74))):
            with c.glow(2.4, a=0.9, tint='#fff07a'):
                c.stroke(line(*seg), PULSE, 1.3)
        for (x, y) in ((58, 40), (94, 96), (106, 62)):
            with c.glow(3, a=1.0, tint='#fff07a'):
                sparkle(c, x, y, 4.2, '#fffbe0')
        crescent_fill(c, dome, '#0f6b52', -8, -7, a=0.55, soft=2)
        crescent_fill(c, dome, '#9dffe0', -2, -2, a=0.7)
    c.stroke(dome, LINE, 2.1)
    spec(c, 50, 54, 9, 3.6, rot=-45, a=0.9)
    spec(c, 40, 66, 2.2, 2.2, a=0.85)

    # glowing divide sign on the brow
    G.draw(c, 'div', 86, 42, 16, '#0d3b30', 3.6, rot=-8, a=0.5)
    with c.glow(2.8, a=1.0, tint='#bfffe6'):
        G.draw(c, 'div', 86, 42, 16, '#f8fffb', 2.4, rot=-8)
    # agitated eyes: minus bars tilt into brows, plus signs narrow
    INKG = '#08291f'
    c.stroke(line((44, 55), (62, 60)), INKG, 3.0)
    c.stroke(line((96, 56), (78, 60)), INKG, 3.0)
    for (x, y) in ((54, 70), (86, 70)):
        c.fill(ellipse(x, y, 8.5, 5.2), '#f6fff9')
        c.stroke(ellipse(x, y, 8.5, 5.2), INKG, 1.4)
        G.draw(c, 'plus', x - 1.5, y, 9, INKG, 2.4)
    # times mouth, clenched
    G.draw(c, 'times', 70, 92, 13, INKG, 2.8)
    # tiny anger spark
    for a0 in (0, 90, 180, 270):
        p0 = polar(118, 34, 3, a0 + 45)
        p1 = polar(118, 34, 7, a0 + 45)
        c.stroke(line(p0, p1), '#ffdf6b', 1.6)
