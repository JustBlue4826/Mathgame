"""Synthetic Gymnoplant  -  215 x 220  (ref: synthetic_gymnoplant_ref.PNG)"""
import math
import random
from spritekit import *

ID = 'synth_gymno'
SIZE = (215, 220)


def _axis(y):
    """Centre of the (slightly leaning) crown at height y."""
    return 119 - (y - 4) * 0.095


def _blades(seed=5):
    """Drooping blade leaves: (root, tip, width), top tiers first."""
    rng = random.Random(seed)
    out = []
    y = 10
    while y < 150:
        spread = 16 + (y - 10) * 0.6            # crown widens toward the bottom
        for side in (-1, 1):
            L = spread * rng.uniform(0.95, 1.2) + 10
            ang = math.radians(rng.uniform(48, 66))
            x0 = _axis(y) + side * rng.uniform(0, 3)
            tip = (x0 + side * L * math.cos(ang), min(205.0, y + L * math.sin(ang) * 0.85))
            out.append(((x0, y), tip, rng.uniform(4.5, 6.5), side))
        if rng.random() < 0.55:                 # an occasional centre blade
            x0 = _axis(y)
            out.append(((x0, y), (x0 + rng.uniform(-8, 8), y + rng.uniform(22, 34)), 4.5, 0))
        y += rng.uniform(7, 10)
    return out


def _blade(root, tip, w, side):
    mx, my = (root[0] + tip[0]) / 2, (root[1] + tip[1]) / 2
    mid = (mx + side * 4, my - 6)                # arch up before drooping
    return taper([root, mid, tip], w, 0.6, wfun=lambda u: w * math.sin(math.pi * min(1, 0.1 + u)) ** 0.5 * (1 - u ** 3) + 0.6 * u ** 3)


def faithful(c):
    INK = '#14231c'
    N, N_D, N_L = '#3f8f6e', '#2a6a50', '#7cc9a0'
    TR, TR_D = '#8a7a6a', '#5f5246'
    # roots + trunk with graduation ticks
    for r in ([(97, 198), (85, 204), (72, 211)], [(101, 199), (94, 205), (88, 210)],
              [(111, 199), (123, 204), (135, 210)], [(106, 200), (108, 206), (110, 212)]):
        t_ = taper(r, 6, 1.5)
        body(c, t_, TR, shade=TR_D, line=INK, lw=1.1, grad=False)
    trunk = poly([(96, 95), (112, 95), (116, 201), (93, 201)])
    body(c, trunk, TR, shade=TR_D, sd=(-3, 0), line=INK, lw=1.5, grad=False)
    for (y, x0, x1) in ((132, 96, 104), (149, 102, 115), (166, 92, 116), (183, 99, 114), (193, 88, 103)):
        c.stroke(line((x0, y), (x1, y)), INK, 1.2)
        c.stroke(line((x0, y - 3), (x0, y)), INK, 0.9)
    # the weeping crown
    for (root, tip, w, side) in _blades():
        b = _blade(root, tip, w, side if side else 1)
        body(c, b, N, shade=N_D, light=N_L, sd=(-1.2, -1.2), ld=(0.8, 0.8), light_a=0.5, line=INK, lw=0.9, grad=False)
    tip = poly([(119, 3), (124, 16), (114, 16)])
    body(c, tip, N, shade=N_D, line=INK, lw=1.0, grad=False)


def edited(c):
    INK = '#0c2230'
    N, N_D, N_L = '#2fa58a', '#17675c', '#7fe6c6'
    CY, CY_HI = '#3fe0ff', '#e6fdff'
    FL, FL_HI = '#7dffb8', '#e9fff2'

    # glass dish of glowing fluid that the roots sit in
    dish = ellipse(104, 206, 40, 9)
    with c.glow(4, a=0.8, tint=FL):
        c.fill(ellipse(104, 206, 36, 6.5), alpha(FL, 0.75))
    for r in ([(97, 198), (85, 203), (74, 207)], [(111, 199), (123, 203), (134, 207)], [(104, 200), (104, 206)]):
        t_ = taper(r, 5, 1.2)
        body(c, t_, '#7a6a5e', line=INK, lw=1.0, grad=False)
    c.fill(dish, alpha('#dff6ff', 0.25))
    c.stroke(dish, '#bfe9ff', 1.3)
    c.stroke(P().arc(104, 206, 40, 9, 200, 340, connect=False), '#ffffff', 1.0, a=0.8)

    # trunk: a graduated glass cylinder full of glowing fluid
    tube = rrect(94, 92, 21, 110, 6)
    c.fill(tube, alpha('#d8f2ff', 0.35))
    fluid = rrect(96.5, 112, 16, 88, 5)
    with c.glow(3.5, a=0.8, tint=FL):
        c.fill(fluid, Lin(0, 112, 0, 200, (0, alpha(FL_HI, 0.9)), (1, alpha(FL, 0.9))))
    with c.clip(fluid):
        rng = random.Random(2)
        for _ in range(9):
            x, y = rng.uniform(99, 110), rng.uniform(118, 196)
            c.stroke(circle(x, y, rng.uniform(0.8, 1.8)), '#ffffff', 0.7, a=0.8)
        c.fill(rect(95, 112, 18, 2), '#ffffff', a=0.6)          # meniscus
    for k, y in enumerate(range(120, 200, 10)):                   # graduations
        x1 = 104 if k % 2 else 109
        c.stroke(line((96, y), (x1, y)), '#ffffff', 0.9 if k % 2 else 1.3, a=0.9)
    c.stroke(tube, '#9fd8f0', 1.4)
    c.stroke(line((97.5, 96), (97.5, 198)), '#ffffff', 1.0, a=0.8)       # glass glint
    c.stroke(tube, INK, 0.7, a=0.6)

    # cyan tubing threading up through the crown (back half)
    tub = curve((106, 112), (88, 100), (128, 84), (96, 66), (126, 48), (108, 28))
    c.stroke(tub, '#0e4a5a', 3.4)
    with c.glow(2, a=0.7, tint=CY):
        c.stroke(tub, CY, 2.0)

    # the weeping crown, synthetic sheen and glowing tips
    for (root, tip, w, side) in _blades(seed=5):
        b = _blade(root, tip, w, side if side else 1)
        body(c, b, Lin(*root, *tip, (0, N_L), (0.6, N), (1, N_D)), shade=N_D, light='#d9fff2',
             sd=(-1.2, -1.2), ld=(0.8, 0.8), light_a=0.45, line=INK, lw=0.9)
        with c.glow(1.6, a=0.8, tint=CY):
            c.fill(circle(tip[0], tip[1], 1.1), CY_HI)
    tip = poly([(119, 2), (124.5, 16), (113.5, 16)])
    body(c, tip, N, shade=N_D, line=INK, lw=1.0, grad=False)
    with c.glow(3, a=1.0, tint=CY):                       # growth light at the apex
        c.fill(circle(119, 4, 2.2), CY_HI)
    # tubing front loops over the leaves
    for seg in ((112, 104, 96, 96), (118, 62, 104, 54)):
        s_ = line((seg[0], seg[1]), (seg[2], seg[3]))
        c.stroke(s_, '#0e4a5a', 3.4)
        with c.glow(2, a=0.7, tint=CY):
            c.stroke(s_, CY, 2.0)
