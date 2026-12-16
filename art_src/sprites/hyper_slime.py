"""Hyperbolic Twin Slime  -  230 x 175  (ref: hyperbolic_slime_ref.PNG)"""
from spritekit import *

ID = 'hyper_slime'
SIZE = (230, 175)

TOP = [(62, 20), (75, 11.5), (110, 6), (140, 6), (160, 11.5), (170, 18), (167, 25), (160, 26),
       (158, 38), (150, 55), (135, 70), (117, 73.5), (100, 67), (90, 55), (79, 37), (76, 18)]
BOT = [(64, 152), (68, 135), (80, 118), (95, 105), (110, 98), (125, 96), (140, 102), (152, 118),
       (157, 140), (162, 156), (175, 157), (176, 162), (162, 166.5), (140, 169), (110, 168),
       (75, 165), (55, 160), (53, 152), (63, 145)]


def _face(c, x, y, flip, ink, eye='#ffffff', solid=False):
    s = -1 if flip else 1
    for ex in (x - 6.5, x + 6):
        if solid:
            c.fill(ellipse(ex, y, 2.6, 3.0), ink)
            c.fill(circle(ex - 0.8, y - s * 1.0, 0.9), '#ffffff')
        else:
            c.fill(ellipse(ex, y, 2.4, 2.6), eye)
            c.stroke(ellipse(ex, y, 2.4, 2.6), ink, 1.0)


def faithful(c):
    INK = '#2a1b2c'
    PK, PK_D, PK_L = '#f7a6c9', '#d27aa6', '#ffd6e8'
    for pts, sd in ((TOP, (-4, 4)), (BOT, (-4, -4))):
        p = smooth(pts, t=0.75)
        body(c, p, PK, shade=PK_D, sd=sd, grad=False)
        c.stroke(p, INK, 1.6)
    # top twin (hanging upside down)
    c.stroke(line((123, 22), (121, 50)), INK, 1.0)
    c.stroke(line((118.5, 43), (124, 43)), INK, 1.0)
    _face(c, 118.5, 57, True, INK)
    c.stroke(poly([(114.5, 63.5), (122, 63.5), (118, 70.5)]), INK, 1.0, join='miter')
    # bottom twin
    c.stroke(poly([(114, 106), (118, 98), (119, 106)]), INK, 1.0, join='miter')
    _face(c, 115.5, 114, False, INK)
    c.stroke(line((116, 120), (112, 163)), INK, 1.0)
    c.stroke(line((112.5, 132), (118, 132)), INK, 1.0)


def edited(c):
    INK = '#24152e'
    A, A_D, A_L = '#ff9ccf', '#d0609e', '#ffe0f0'      # the hanging twin
    B, B_D, B_L = '#a99bff', '#6c5ad6', '#e4dfff'      # the standing twin
    AS = '#9fe6ff'

    # the asymptotes: faint crossing diagonals between them, never touched
    cx, cy = 117, 85
    for d in (1, -1):
        with c.glow(1.8, a=0.8, tint=AS):
            c.stroke(line((cx - 70, cy - d * 52), (cx + 70, cy + d * 52)), '#e8fbff', 0.8, dash=[5, 3])
    c.fill(circle(cx, cy, 1.6), '#e8fbff')

    for pts, (C, CD, CL), flip in ((TOP, (A, A_D, A_L), True), (BOT, (B, B_D, B_L), False)):
        p = smooth(pts, t=0.75)
        x0, y0, x1, y1 = p.bbox()
        g = Lin(0, y0 if not flip else y1, 0, y1 if not flip else y0, (0, CL), (0.5, C), (1, CD))
        c.fill(p, g)
        with c.clip(p):
            crescent_fill(c, p, CD, -6, 5 if flip else -5, a=0.6, soft=2)
            crescent_fill(c, p, '#ffffff', 2, -2 if flip else 2, a=0.35, soft=1.5)
            with c.blurred(5, a=0.6):              # inner core near the vertex
                c.fill(circle(118, 60 if flip else 112, 7), '#ffffff')
        c.stroke(p, INK, 1.8)
    spec(c, 92, 18, 7, 2.2, rot=-10, a=0.8)
    spec(c, 84, 124, 7, 2.6, rot=-40, a=0.85)

    # faces: each one a mirror of the other
    _face(c, 118.5, 56, True, INK, solid=True)
    c.fill(poly([(115, 62.5), (122, 62.5), (118.5, 69)]), '#ffd38a')
    c.stroke(poly([(115, 62.5), (122, 62.5), (118.5, 69)]), INK, 1.0, join='miter')
    c.fill(poly([(113.5, 107), (117.5, 98.5), (120.5, 107)]), '#ffd38a')
    c.stroke(poly([(113.5, 107), (117.5, 98.5), (120.5, 107)]), INK, 1.0, join='miter')
    _face(c, 116, 115, False, INK, solid=True)
    for (bx, by) in ((107, 52), (129, 52), (106, 120), (126, 120)):
        c.fill(ellipse(bx, by, 3.2, 1.5), '#ffffff', a=0.35)
    # the axis seams with their little ticks
    for (p0, p1, t0, t1) in (((123, 22), (121, 46), (118.5, 40), (124.5, 40)),
                             ((116, 124), (113, 160), (111.5, 134), (117.5, 134))):
        c.stroke(line(p0, p1), '#ffffff', 1.0, a=0.6)
        c.stroke(line(t0, t1), '#ffffff', 1.0, a=0.6)
