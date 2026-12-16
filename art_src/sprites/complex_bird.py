"""Complex Bird  -  215 x 180  (ref: complex_bird_ref.PNG)"""
from spritekit import *

ID = 'complex_bird'
SIZE = (215, 180)

BODY = [(96, 32), (110, 34), (117, 47), (119, 64), (128, 78), (148, 96), (172, 115), (190, 130),
        (198, 145), (184, 140), (160, 128), (130, 117), (104, 104), (88, 90), (80, 74), (79.5, 52), (84, 38)]
WING_R = [(127, 78), (150, 70), (178, 65), (200, 68), (207, 74), (196, 80), (180, 92), (162, 106), (148, 96)]
WING_L = [(100, 93), (85, 87), (68, 86), (52, 89), (48, 98), (70, 104), (100, 112), (126, 118), (140, 120), (120, 106)]
TAIL = [[(150, 121), (176, 128), (196, 140)], [(140, 124), (168, 133), (194, 147)], [(112, 118), (146, 125)]]


def faithful(c):
    INK = '#14232a'
    B, B_D, B_L = '#3fb9a6', '#2a8a7d', '#7fe0cf'
    WG, WG_D = '#2f7f9a', '#215d73'
    for spine in TAIL:
        c.stroke(curve(*spine), INK, 1.4)
    wl = smooth(WING_L, t=0.6)
    body(c, wl, WG, shade=WG_D, sd=(-2, -2), line=INK, lw=1.5, grad=False)
    bd = smooth(BODY, t=0.75)
    body(c, bd, B, shade=B_D, light=B_L, sd=(-4, -4), ld=(2, 2), light_a=0.6)
    c.stroke(bd, INK, 1.7)
    c.stroke(curve((117, 47), (114, 62), (115, 74), (138, 98), (160, 115)), INK, 1.2)
    wr = smooth(WING_R, t=0.6)
    body(c, wr, WG, shade=WG_D, sd=(-2, -2), line=INK, lw=1.5, grad=False)
    # the long thin beak
    c.stroke(line((98, 57), (8, 102)), INK, 2.0)
    c.stroke(line((98, 57), (8, 102)), '#4a4a4a', 0.8)
    c.fill(circle(92, 52, 2.2), INK)
    c.fill(circle(91.4, 51.4, 0.7), '#ffffff')


def edited(c):
    INK = '#121a33'
    B, B_D, B_L = '#2fc2a8', '#147a72', '#9df5e2'
    THROAT = '#b45cff'
    WG, WG_D, WG_L = '#2a86b8', '#1a4f7c', '#7fd0ff'
    IM, IM_HI = '#b9a2ff', '#efe8ff'

    # the imaginary shadow: the same wing, rotated a quarter turn onto the wrong axis
    shadow = smooth(WING_R, t=0.6).rotate(-90, 127, 78).move(-8, 4)
    with c.glow(3, a=0.6, tint=IM):
        c.fill(shadow, alpha(IM, 0.38))
    with c.clip(shadow):
        for k in range(4):
            c.stroke(line((100 + k * 9, 0), (140 + k * 9, 90)), IM_HI, 0.8, a=0.45)
    c.stroke(shadow, IM, 1.2, a=0.85, dash=[3, 2])
    # faint real / imaginary axes through the body
    c.stroke(line((127, 6), (127, 176)), IM, 0.7, a=0.35, dash=[2, 3])
    c.stroke(line((40, 78), (212, 78)), '#9fe6ff', 0.7, a=0.35, dash=[2, 3])

    for k, spine in enumerate(TAIL):
        f = taper(spine, 7 - k, 1.2)
        body(c, f, WG, shade=WG_D, line=INK, lw=1.1, grad=False)
    wl = smooth(WING_L, t=0.6)
    body(c, wl, WG, shade=WG_D, light=WG_L, sd=(-2, -2), ld=(1, 1), light_a=0.5, line=INK, lw=1.5)
    with c.clip(wl):
        for x in (62, 76, 90, 104, 118):
            c.stroke(line((x, 84), (x + 10, 120)), WG_D, 0.9)
    bd = smooth(BODY, t=0.75)
    body(c, bd, Lin(80, 30, 190, 140, (0, B_L), (0.35, B), (1, B_D)), shade=B_D, light='#ffffff',
         sd=(-4, -4), ld=(2, 2), light_a=0.45)
    with c.clip(bd):
        # iridescent throat patch + scale shimmer
        c.fill(ellipse(88, 70, 11, 15, 15), THROAT, a=0.75)
        c.fill(ellipse(86, 66, 6, 7, 15), '#ff8ff0', a=0.5)
        for (x, y) in ((104, 60), (112, 74), (124, 88), (138, 98), (152, 108)):
            c.stroke(P().arc(x, y, 4, 3, 200, 340, connect=False), '#d6fff6', 0.8, a=0.6)
    c.stroke(bd, INK, 1.7)
    wr = smooth(WING_R, t=0.6)
    body(c, wr, WG, shade=WG_D, light=WG_L, sd=(-2.5, -2.5), ld=(1.2, 1.2), light_a=0.5, line=INK, lw=1.5)
    with c.clip(wr):
        for x in (150, 164, 178, 192):
            c.stroke(line((x - 6, 66), (x - 18, 104)), WG_D, 0.9)
    # beak: long, fine, slightly two-toned
    beak = poly([(97, 54.5), (99.5, 59.5), (9, 102.5), (7, 101.5)])
    body(c, beak, '#3a3a48', shade='#1c1c26', sd=(0, -1), line=INK, lw=0.9, grad=False)
    c.stroke(line((96, 56.5), (10, 101)), '#9a9ab0', 0.5, a=0.8)
    # eye
    c.fill(circle(92, 51.5, 2.6), INK)
    c.fill(circle(91.2, 50.6, 0.9), '#ffffff')
    c.stroke(P().arc(92, 51.5, 3.6, 3.6, 190, 300, connect=False), '#ffffff', 0.8, a=0.8)
