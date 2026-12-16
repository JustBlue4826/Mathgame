"""Archon of Proof  -  250 x 250  BOSS  (ref: archon_ref.PNG)"""
import math
from spritekit import *

ID = 'archon'
SIZE = (250, 250)
AX = 130          # body axis

# left-wing feathers: (root, tip, width).  The right wing mirrors these.
FEATHERS = [((62, 50), (8, 63), 14), ((66, 54), (12, 76), 14), ((72, 58), (22, 87), 14),
            ((80, 62), (38, 96), 14), ((90, 66), (58, 101), 13), ((100, 70), (80, 104), 12)]
COVERTS = [((106, 64), (86, 82), 12), ((98, 60), (73, 76), 12), ((90, 56), (63, 70), 12),
           ((82, 52), (53, 63), 11.5), ((74, 49), (45, 57), 11)]
WINGBASE = [(110, 62), (90, 52), (66, 46), (40, 50), (12, 60), (10, 70), (18, 82), (34, 94),
            (56, 101), (80, 104), (104, 96), (112, 80)]


def _feather(root, tip, w, bend=6.0):
    mx, my = (root[0] + tip[0]) / 2, (root[1] + tip[1]) / 2
    dx, dy = tip[0] - root[0], tip[1] - root[1]
    L = math.hypot(dx, dy) or 1
    nx, ny = -dy / L, dx / L
    mid = (mx + nx * bend, my + ny * bend)
    return taper([root, mid, tip], w, 1.2, wfun=lambda u: w * (0.55 + 0.6 * math.sin(math.pi * min(1, u * 1.15)) ** 0.7) * (1 - u ** 4) + 1.2 * u ** 4)


def _wing(c, side, fill, shade, ink, lw=1.2, glow=None, alpha_=1.0, dy=0.0):
    def M(p):
        x, y = p
        return (x, y + dy) if side < 0 else (2 * AX - x, y + dy - 8)
    base = smooth([M(p) for p in WINGBASE], t=0.7)
    if glow:
        with c.glow(3, a=0.5, tint=glow):
            c.fill(base, alpha(shade, alpha_ * 0.55))
    else:
        body(c, base, shade, line=ink, lw=lw, grad=False)
    for (r, t, w) in FEATHERS + COVERTS:
        f = _feather(M(r), M(t), w, bend=6 if side < 0 else -6)
        if glow:
            with c.glow(2.2, a=0.6, tint=glow):
                c.fill(f, Lin(*M(r), *M(t), (0, alpha(fill, alpha_)), (1, alpha(shade, alpha_ * 0.85))))
        else:
            body(c, f, fill, shade=shade, sd=(-1.5, -1.5), grad=False)
        c.stroke(f, ink, lw)
        c.stroke(line(M(r), M(t)), shade if not glow else '#ffffff', 0.6, a=0.7)


def _faithful(c):
    INK = '#1c1d2c'
    W, W_D = '#f6f6fb', '#c8cbe0'
    SK, SK_D = '#eef0f8', '#c9cde0'
    BLUE = '#3b5cc4'

    _wing(c, -1, W, W_D, INK)
    _wing(c, +1, W, W_D, INK)

    # legs + sword behind the tunic hem
    for (x0, x1) in ((113, 127.5), (131.5, 146)):
        lg = poly([(x0, 150), (x1, 150), (x1 - 2, 226), (x0 + 2.5, 226)])
        body(c, lg, SK, shade=SK_D, sd=(-3, 0), line=INK, lw=1.4, grad=False)
    blade = poly([(127.8, 138), (132.2, 138), (131.2, 196), (130, 202), (128.8, 196)])
    body(c, blade, '#dfe4f2', shade='#9aa3be', sd=(-1.5, 0), line=INK, lw=1.2, grad=False)

    # tunic + torso
    tunic = smooth([(106, 62), (130, 58), (154, 62), (156, 92), (155, 124), (152, 140), (154, 156),
                    (130, 158), (106, 156), (108, 140), (105, 124), (104.5, 92)], t=0.5)
    body(c, tunic, W, shade=W_D, sd=(-6, -4), line=INK, lw=1.7)
    with c.clip(tunic):
        sash = poly([(141, 63), (154, 70), (120, 118), (110, 110)])
        body(c, sash, BLUE, shade=darken(BLUE, .3), sd=(-1.5, -1.5), line=INK, lw=1.2, grad=False)
        c.stroke(line((106, 124), (154, 124)), INK, 1.2)
        c.stroke(line((130, 126), (130, 156)), INK, 1.0)
    # arms down the sides, forearms meeting at the hilt
    for side in (-1, 1):
        sx = AX + side * 22
        arm = limb([(sx, 64), (sx + side * 3, 92), (sx + side * 1, 118), (AX + side * 6, 134)], [10, 9, 9, 8])
        body(c, arm, W, shade=W_D, sd=(-2, -2), line=INK, lw=1.4, grad=False)
    hands = ellipse(AX, 136, 8, 5.5)
    body(c, hands, SK, shade=SK_D, line=INK, lw=1.2, grad=False)
    c.fill(rect(122, 131, 16, 2.5), '#d8b45a')                          # cross-guard
    c.stroke(rect(122, 131, 16, 2.5), INK, 0.9)
    # neck tie / collar + long neck + blank head
    nk = rect(125.5, 43, 9, 18)
    body(c, nk, SK, shade=SK_D, sd=(-2, 0), line=INK, lw=1.2, grad=False)
    c.fill(poly([(122, 60), (130, 66), (138, 60), (136, 70), (130, 74), (124, 70)]), W)
    c.stroke(poly([(122, 60), (130, 66), (138, 60), (136, 70), (130, 74), (124, 70)]), INK, 1.1)
    head = ellipse(130, 29.5, 11.5, 15)
    body(c, head, SK, shade=SK_D, sd=(-2.5, -2.5), line=INK, lw=1.5, grad=False)


def _edited(c):
    INK = '#151a33'
    W, W_D, W_L = '#f8f9ff', '#c4cae4', '#ffffff'
    GOLD, GOLD_D, GOLD_HI = '#f0c060', '#b38532', '#fff1c4'
    BLUE, BLUE_D, BLUE_L = '#2f55c8', '#1a3180', '#5f84f0'
    LIGHT = '#bfefff'

    # halo of geometric constructions (behind)
    hx, hy = AX, 30
    with c.glow(3, a=0.8, tint=GOLD):
        c.stroke(circle(hx, hy, 27), GOLD_HI, 1.4)
        c.stroke(regular(hx, hy, 27, 3, -90), GOLD_HI, 1.0, join='miter')
        c.stroke(regular(hx, hy, 27, 3, 90), GOLD_HI, 0.7, a=0.7, join='miter')
        for a0 in (-90, 30, 150):                        # compass arcs through the vertices
            vx, vy = polar(hx, hy, 27, a0)
            c.stroke(P().arc(vx, vy, 27, 27, a0 + 150, a0 + 210, connect=False), GOLD_HI, 0.8, a=0.8)
        c.stroke(circle(hx, hy, 33), GOLD, 0.8, a=0.7)
        for k in range(12):
            p0, p1 = polar(hx, hy, 31, k * 30), polar(hx, hy, 35, k * 30)
            c.stroke(line(p0, p1), GOLD_HI, 0.9)

    # wings of light planes
    _wing(c, -1, '#ffffff', LIGHT, '#5a8fd8', lw=1.0, glow='#9fe6ff', alpha_=0.85)
    _wing(c, +1, '#ffffff', LIGHT, '#5a8fd8', lw=1.0, glow='#9fe6ff', alpha_=0.85)

    # greaves + sword
    for (x0, x1) in ((113, 127.5), (131.5, 146)):
        lg = poly([(x0, 150), (x1, 150), (x1 - 2, 226), (x0 + 2.5, 226)])
        body(c, lg, BLUE_D, shade='#0f1d50', sd=(-3, 0), line=INK, lw=1.4, grad=False)
        gr = poly([(x0 - 0.5, 182), (x1 + 0.5, 182), (x1 - 1.6, 226), (x0 + 2, 226)])
        body(c, gr, W, shade=W_D, light=W_L, sd=(-3, -2), ld=(1, 1), line=INK, lw=1.4)
        c.stroke(line((x0, 186), (x1, 186)), GOLD, 1.6)
    blade = poly([(127.6, 140), (132.4, 140), (131.4, 200), (130, 207), (128.6, 200)])
    with c.glow(2.4, a=0.7, tint='#9fe6ff'):
        body(c, blade, '#eef4ff', shade='#9fb0d8', sd=(-1.6, 0), grad=False)
    c.stroke(blade, INK, 1.1)

    # blue robe skirt panels
    robe = smooth([(108, 118), (130, 116), (152, 118), (157, 140), (159, 162), (130, 166),
                   (101, 162), (103, 140)], t=0.5)
    body(c, robe, BLUE, shade=BLUE_D, light=BLUE_L, sd=(-5, -3), ld=(2, 2), light_a=0.5, line=INK, lw=1.6)
    with c.clip(robe):
        for x in (116, 124, 136, 144):
            c.stroke(line((x, 118), (x + (x - 130) * 0.15, 166)), BLUE_D, 1.0)
        c.stroke(curve((101, 160), (130, 164), (159, 160)), GOLD, 1.6)
    # breastplate
    chest = smooth([(108, 62), (130, 58), (152, 62), (154, 90), (150, 118), (130, 124), (110, 118), (106, 90)], t=0.55)
    body(c, chest, W, shade=W_D, light=W_L, sd=(-6, -5), ld=(3, 3), light_a=0.7)
    with c.clip(chest):
        c.stroke(curve((112, 64), (130, 84), (148, 64)), GOLD, 2.0)
        c.stroke(line((130, 84), (130, 122)), W_D, 1.0)
        c.stroke(curve((108, 104), (130, 112), (152, 104)), GOLD, 1.6)
        with c.glow(2.2, a=0.9, tint=GOLD):              # the emblem: a single delta
            c.stroke(regular(130, 96, 6, 3, -90), GOLD_HI, 1.4, join='miter')
    c.stroke(chest, INK, 1.7)
    # pauldrons
    for side in (-1, 1):
        sx = AX + side * 25
        pd = ellipse(sx, 67, 12, 9, side * 12)
        body(c, pd, W, shade=W_D, light=W_L, sd=(-3, -3), ld=(1.5, 1.5), line=INK, lw=1.5)
        c.stroke(P().arc(sx, 67, 12, 9, 200 if side < 0 else -20, 340 if side < 0 else 160, connect=False), GOLD, 1.6)
    # arms: blue sleeves with white-gold vambraces, meeting at the hilt
    for side in (-1, 1):
        sx = AX + side * 24
        arm = limb([(sx, 70), (sx + side * 3, 94), (sx + side * 1, 118), (AX + side * 6, 134)], [10, 9.5, 9, 8])
        body(c, arm, BLUE, shade=BLUE_D, sd=(-2, -2), line=INK, lw=1.4, grad=False)
        vb = limb([(sx + side * 2.6, 106), (sx + side * 1.4, 119), (AX + side * 9, 131)], [10, 9.5, 8.5])
        body(c, vb, W, shade=W_D, sd=(-2, -2), line=INK, lw=1.3, grad=False)
    hands = ellipse(AX, 136.5, 8.5, 5.8)
    body(c, hands, W, shade=W_D, line=INK, lw=1.2, grad=False)
    guard = poly([(119, 131.5), (141, 131.5), (138, 134.5), (122, 134.5)])
    body(c, guard, GOLD, shade=GOLD_D, line=INK, lw=0.9, grad=False)

    # gorget + long neck + faceless helm with a luminous mask
    nk = rect(125.5, 43, 9, 18)
    body(c, nk, W_D, shade='#9aa2c4', sd=(-2, 0), line=INK, lw=1.2, grad=False)
    gor = poly([(120, 58), (130, 64), (140, 58), (138, 68), (130, 73), (122, 68)])
    body(c, gor, GOLD, shade=GOLD_D, light=GOLD_HI, sd=(-1.5, -1.5), ld=(1, 1), line=INK, lw=1.1, grad=False)
    head = ellipse(130, 29.5, 12, 15.5)
    body(c, head, W, shade=W_D, light=W_L, sd=(-3, -3), ld=(1.5, 1.5), line=INK, lw=1.5)
    with c.clip(head):
        c.stroke(line((117, 28), (143, 28)), GOLD, 2.0)
        with c.glow(2.4, a=0.9, tint='#9fe6ff'):
            c.fill(ellipse(130, 33, 6, 4.2), '#e8fbff', a=0.9)


# the wingspan + halo are a touch wider/taller than the canvas, so both
# versions are drawn at 96% and recentred (exact, vector scaling)
FIT = (0.96, 0, 0, 0.96, -1.7, 7.8)


def faithful(c):
    with c.transform(*FIT):
        _faithful(c)


def edited(c):
    with c.transform(*FIT):
        _edited(c)
