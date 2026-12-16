"""Glyph Hound  -  190 x 160  (ref: glyph_hound_ref.PNG)"""
from spritekit import *

ID = 'glyph_hound'
SIZE = (190, 160)


def _paw(c, x, y, s, fill, ink, lw=1.3, claw='#e8ecff'):
    p = smooth([(x - 6.2 * s, y + 1.6 * s), (x - 5 * s, y - 2.6 * s), (x + 0.5 * s, y - 3.4 * s),
                (x + 4.6 * s, y - 1.8 * s), (x + 5 * s, y + 2 * s), (x - 0.5 * s, y + 2.7 * s)], t=0.9)
    body(c, p, fill, line=ink, lw=lw, grad=False)
    for k in (-2.6, 0.2):
        c.stroke(line((x + k * s, y - 0.8 * s), (x + k * s - 0.3 * s, y + 2.2 * s)), ink, 0.8)
    if claw:
        for k in (-5.6, -3.0, -0.4):
            c.stroke(line((x + k * s, y + 2.0 * s), (x + k * s - 1.8 * s, y + 3.6 * s)), claw, 1.0)


# ---------------------------------------------------------------- faithful
def faithful(c):
    INK = '#0d1128'
    COAT, COAT_D, COAT_L = '#2f3a6c', '#1d2448', '#4b5aa0'
    FAR = darken(COAT, 0.28)
    BR = '#86ecff'

    # far legs (behind)
    fl = limb([(62, 84), (67, 99), (77, 112), (85, 123)], [10, 7.5, 6, 5.2])
    body(c, fl, FAR, line=INK, lw=1.4, grad=False)
    _paw(c, 88, 126.5, 1.0, FAR, INK)
    fh = limb([(108, 70), (114, 86), (117, 101), (110, 118), (104, 128)], [13, 9.5, 7, 6, 5.2])
    body(c, fh, FAR, line=INK, lw=1.4, grad=False)
    _paw(c, 101, 131, 1.0, FAR, INK)

    # tail
    tail = taper([(147, 59), (162, 70), (171, 88), (176, 108), (181, 125)], 9, 1.4)
    body(c, tail, COAT, shade=COAT_D, line=INK, lw=1.5, sd=(-2, -2), grad=False)

    # body: neck down to a deep chest, tucked waist, haunch
    bd = smooth([(37, 47), (37.5, 60), (41, 72), (48, 82), (57, 88), (66, 80), (82, 71.5),
                 (100, 68.5), (118, 69.5), (124, 72), (130, 84), (142, 88.5), (151, 78),
                 (152.5, 66), (148, 57.5), (125, 53), (100, 57.5), (86, 56), (72, 49),
                 (58, 39), (46, 29), (40, 26)], t=0.75)
    body(c, bd, COAT, shade=COAT_D, light=COAT_L, sd=(-5, -5), ld=(3, 3), light_a=0.5)
    c.stroke(bd, INK, 1.8)

    # near legs
    nl = limb([(50, 82), (50, 100), (49.5, 118), (47, 132)], [12, 8.5, 6.8, 6])
    body(c, nl, COAT, shade=COAT_D, line=INK, lw=1.5, sd=(-2.5, -1), grad=False)
    _paw(c, 43, 135, 1.05, COAT, INK)
    nh = limb([(133, 80), (139, 98), (136, 113), (132, 127)], [13, 9, 6.5, 5.6])
    body(c, nh, COAT, shade=COAT_D, line=INK, lw=1.5, sd=(-2.5, -1), grad=False)
    _paw(c, 129, 130, 1.0, COAT, INK)

    # head
    hd = smooth([(36, 22.5), (24, 27), (14, 35), (6.5, 43), (4.5, 47.5), (7, 51.5), (16, 56),
                 (28, 53), (38, 47), (42.5, 36), (41, 26)], t=0.7)
    body(c, hd, COAT, shade=COAT_D, light=COAT_L, sd=(-3, -3), ld=(2, 2), light_a=0.5)
    c.stroke(hd, INK, 1.8)
    c.fill(circle(5.5, 47, 1.8), INK)
    c.stroke(curve((7, 51.5), (14, 52.5), (21, 51)), INK, 1.0)
    c.fill(ellipse(23.5, 36.5, 2.6, 1.6, -15), '#c9f6ff')
    c.fill(circle(23, 36.6, 1.0), INK)

    # the long flowing line from the head along the neck to the back (mane)
    mane = taper([(30, 23), (44, 24), (58, 32), (72, 44), (88, 53), (100, 56)], 6.5, 1.0)
    body(c, mane, COAT_L, shade=COAT, line=INK, lw=1.2, sd=(-1.5, -1.5), grad=False)

    for (x, y, r) in ((50.5, 103, 4.0), (66, 97.5, 4.3), (127, 84, 4.6)):
        c.stroke(circle(x, y, r), BR, 1.5)


# ---------------------------------------------------------------- edited
def _brand(c, x, y, r, kind, rot=0):
    BR, BRH = '#5fe6ff', '#e8fdff'
    with c.glow(2.6, a=0.95, tint=BR):
        c.stroke(circle(x, y, r), BRH, 1.1)
        if kind == 'tri':
            c.stroke(regular(x, y, r * 0.78, 3, rot - 90), BRH, 0.9, join='miter')
        elif kind == 'sq':
            c.stroke(regular(x, y, r * 0.8, 4, rot + 45), BRH, 0.9, join='miter')
        elif kind == 'hex':
            c.stroke(regular(x, y, r * 0.78, 6, rot), BRH, 0.9, join='miter')
        elif kind == 'dia':
            c.stroke(regular(x, y, r * 0.8, 4, rot), BRH, 0.9, join='miter')
        c.fill(circle(x, y, 0.9), BRH)


def edited(c):
    INK = '#0b0f26'
    COAT, COAT_D, COAT_L = '#2d3a6e', '#161c3c', '#5a6cb8'
    FAR, FAR_D = '#1c2449', '#121733'
    RIM = '#8aa2ff'

    # ---- far legs (behind): far fore reaches back, far hind steps forward
    ff = limb([(66, 88), (70, 101), (76, 113), (79, 125)], [11, 7.5, 5.6, 5.0])
    body(c, ff, FAR, shade=FAR_D, line=INK, lw=1.3, sd=(-2, 0), grad=False)
    _paw(c, 81, 128, 0.95, FAR, INK, claw='#b9c4ee')
    fh = limb([(118, 74), (112, 92), (120, 108), (114, 122), (110, 129)], [16, 9, 6.5, 5.6, 5])
    body(c, fh, FAR, shade=FAR_D, line=INK, lw=1.3, sd=(-2, 0), grad=False)
    _paw(c, 107, 131, 0.95, FAR, INK, claw='#b9c4ee')

    # ---- tail, long and low, glowing tip
    tail = taper([(150, 63), (163, 70), (172, 85), (176, 102), (183, 119)], 10, 1.2,
                 wfun=lambda u: 10.5 * (1 - u) ** 0.85 + 1.2)
    body(c, tail, COAT, shade=COAT_D, rim=RIM, rim_w=1.1, rim_a=0.5, line=INK, lw=1.5, sd=(-2.5, -2.5), grad=False)
    with c.glow(3, a=0.9, tint='#5fe6ff'):
        c.fill(ellipse(182.5, 118.5, 2.0, 3.0, -22), '#dffbff')

    # ---- body
    bd = smooth([(41, 66), (44, 77), (48, 87), (53, 94), (63, 97.5), (76, 92), (92, 82.5),
                 (106, 78.5), (118, 79.5), (126, 84), (136, 93), (147, 95), (155, 84),
                 (155.5, 70), (150, 62), (132, 58), (110, 60.5), (92, 58.5), (78, 54),
                 (64, 46.5), (52, 42.5)], t=0.78)
    body(c, bd, COAT, shade=COAT_D, light=COAT_L, rim=RIM, rim_w=1.4, rim_a=0.5,
         sd=(-6, -6), ld=(3, 3), light_a=0.45)
    with c.clip(bd):
        for (x, y) in ((46, 83), (51, 90), (57, 95)):           # chest ruff
            c.fill(poly([(x - 3.5, y - 4), (x + 3, y - 1.5), (x - 1, y + 4)]), COAT_D, a=0.55)
        c.stroke(curve((128, 66), (141, 70), (147, 84), (143, 94)), COAT_D, 1.2, a=0.6)  # haunch line
        c.stroke(curve((62, 70), (70, 74), (72, 86)), COAT_D, 1.0, a=0.45)              # shoulder line
    c.stroke(bd, INK, 1.9)

    # ---- near legs: near fore forward, near hind back with a clear hock
    nf = limb([(56, 84), (57, 99), (53, 116), (49, 128)], [13, 8.5, 6.2, 5.6])
    body(c, nf, COAT, shade=COAT_D, light=COAT_L, line=INK, lw=1.5, sd=(-3, -1), ld=(1.5, 0.5), light_a=0.4, grad=False)
    _paw(c, 45, 132, 1.05, COAT, INK)
    nh = limb([(142, 78), (134, 99), (146, 114), (142, 125), (139, 129)], [18, 9.5, 6.5, 5.8, 5.2])
    body(c, nh, COAT, shade=COAT_D, light=COAT_L, line=INK, lw=1.5, sd=(-3, -1), ld=(1.5, 0.5), light_a=0.4, grad=False)
    _paw(c, 136, 132, 1.0, COAT, INK)

    # ---- head, lowered and tracking
    far_ear = taper([(47, 44), (58, 39), (70, 38)], 6.5, 0.6)
    body(c, far_ear, FAR, line=INK, lw=1.1, grad=False)
    hd = smooth([(50, 42), (42, 40), (33, 42.5), (27, 47), (19, 50), (10, 54), (6.5, 58),
                 (8, 62.5), (16, 65.5), (27, 66), (37, 66), (44, 61), (50, 52)], t=0.8)
    body(c, hd, COAT, shade=COAT_D, light=COAT_L, rim=RIM, rim_w=1.1, rim_a=0.5,
         sd=(-3.5, -3.5), ld=(2, 2), light_a=0.5)
    with c.clip(hd):
        c.stroke(curve((27, 47.5), (25, 52), (27, 57)), COAT_D, 0.9, a=0.6)     # stop
    c.stroke(hd, INK, 1.8)
    c.fill(ellipse(8, 58, 2.5, 2.1), INK)
    spec(c, 7.5, 57, 0.9, 0.6, a=0.7)
    c.stroke(curve((8, 62.5), (16, 63.3), (25, 61.5)), INK, 1.0)
    with c.glow(2.4, a=1.0, tint='#5fe6ff'):                                   # glowing eye
        c.fill(poly([(25, 51), (33, 49.5), (30.5, 53.2)]), '#e8fdff')
    near_ear = taper([(44, 43), (56, 37), (72, 34)], 7.5, 0.6)
    body(c, near_ear, COAT_L, shade=COAT, line=INK, lw=1.2, sd=(-1.5, -1.5), grad=False)

    # ---- glyph brands
    _brand(c, 36, 53, 2.6, 'dia')            # brow
    _brand(c, 67, 72, 6.4, 'tri')            # shoulder
    _brand(c, 140, 76, 6.6, 'hex', rot=8)    # haunch
    _brand(c, 103, 69, 3.3, 'sq')            # ribs
