"""Illusory Goat  -  200 x 185  (ref: illusory_goat_ref.PNG)"""
import math
from spritekit import *

ID = 'illusory_goat'
SIZE = (200, 185)

BODY = [(58, 52), (66, 50), (76, 60), (84, 70), (100, 72), (130, 65), (166, 64), (168.5, 85),
        (168, 106), (130, 109), (96, 116), (76, 110), (52, 118), (49, 100), (50, 78), (52, 60)]
HEAD = [(20, 37), (30, 25), (50, 22), (58, 30), (59, 44), (55, 55), (46, 61), (35, 68), (22, 73),
        (16, 69), (14.5, 61), (15, 52)]
# legs: (hip, knee, foot) in canvas coords, plus the block hoof
LEGS_FAR = [((86, 112), (88, 140), (96, 168)), ((128, 106), (124, 136), (114, 170))]
LEGS_NEAR = [((54, 116), (50, 141), (58, 168)), ((150, 104), (146, 136), (142, 172))]


def _leg(c, hip, knee, foot, fill, shade, ink, w=8.5):
    lg = limb([hip, knee, foot], [w + 2, w * 0.8, w * 0.7])
    body(c, lg, fill, shade=shade, sd=(-2, -1), line=ink, lw=1.3, grad=False)


def _hoof_block(c, x, y, fill, ink, w=19, h=6, ghost=False):
    """The sketch's flat boxy hooves (a little 3-D slab)."""
    top = poly([(x - 6, y - 3), (x + w - 6, y - 3), (x + w - 3, y - 6), (x - 3, y - 6)])
    front = rect(x - 6, y - 3, w, h)
    side = poly([(x + w - 6, y - 3), (x + w - 3, y - 6), (x + w - 3, y), (x + w - 6, y + h - 3)])
    if ghost:
        for p, a in ((top, 0.5), (front, 0.35), (side, 0.25)):
            c.fill(p, fill, a=a)
            c.stroke(p, ink, 1.0, a=0.9)
    else:
        c.fill(front, fill)
        c.fill(top, lighten(fill, .25))
        c.fill(side, darken(fill, .25))
        for p in (front, top, side):
            c.stroke(p, ink, 1.1)


def faithful(c):
    INK = '#2a2420'
    FUR, FUR_D, FUR_L = '#f1ece2', '#cbc3b4', '#ffffff'
    HORN = '#cdb38a'

    for (h, k, f) in LEGS_FAR:
        _leg(c, h, k, f, darken(FUR, .12), FUR_D, INK)
        _hoof_block(c, f[0], f[1] + 1, '#6d6a74', INK)
    tail = smooth([(165, 66), (182, 49), (190, 45), (191, 52), (172, 75)], t=0.8)
    body(c, tail, FUR, shade=FUR_D, line=INK, lw=1.4, grad=False)
    bd = smooth(BODY, t=0.65)
    body(c, bd, FUR, shade=FUR_D, light=FUR_L, sd=(-6, -5), ld=(3, 3), light_a=0.6)
    c.stroke(bd, INK, 1.7)
    for (h, k, f) in LEGS_NEAR:
        _leg(c, h, k, f, FUR, FUR_D, INK)
        _hoof_block(c, f[0], f[1] + 1, '#6d6a74', INK)
    # ears, horns, head
    far_ear = smooth([(32, 31), (16, 26), (7, 28), (14, 33), (28, 37)], t=0.8)
    body(c, far_ear, FUR_D, line=INK, lw=1.3, grad=False)
    for (b0, b1, tip) in (((38, 27), (45, 26), (49.5, 7)), ((46, 25), (53, 27), (57.5, 5))):
        hn = poly([b0, tip, b1])
        body(c, hn, HORN, shade=darken(HORN, .25), sd=(-1, -1), line=INK, lw=1.3, grad=False)
    hd = smooth(HEAD, t=0.75)
    body(c, hd, FUR, shade=FUR_D, light=FUR_L, sd=(-3, -3), ld=(2, 2), light_a=0.6)
    c.stroke(hd, INK, 1.6)
    near_ear = smooth([(52, 33), (66, 25), (78, 25), (72, 31), (59, 38)], t=0.8)
    body(c, near_ear, FUR, shade=FUR_D, line=INK, lw=1.3, grad=False)
    c.fill(ellipse(66, 29, 6, 2, -10), '#e8b8b0')
    # eye with a slit pupil, nose, mouth, beard tuft
    c.fill(ellipse(43, 40, 4.4, 3.2, -15), '#f6e7a8')
    c.stroke(ellipse(43, 40, 4.4, 3.2, -15), INK, 1.0)
    c.fill(rrect(41.7, 37.4, 2.6, 5.4, 1.2), INK)
    c.fill(ellipse(16.5, 56, 2.2, 1.4), INK)
    c.stroke(curve((15, 63), (21, 63.5), (26, 62)), INK, 1.0)
    beard = poly([(18, 70), (24, 72), (19, 79)])
    body(c, beard, FUR_D, line=INK, lw=1.0, grad=False)


def edited(c):
    INK = '#262338'
    FUR, FUR_D, FUR_L = '#f4f1ea', '#c9c2d6', '#ffffff'
    HORN, HORN_D = '#e2cc9f', '#a8895a'
    GL = '#a9d8ff'

    # translucent false geometry under the hooves
    def slab(x, y, w, h, d=7):
        top = poly([(x, y), (x + w, y), (x + w + d, y - d * 0.6), (x + d, y - d * 0.6)])
        front = rect(x, y, w, h)
        side = poly([(x + w, y), (x + w + d, y - d * 0.6), (x + w + d, y + h - d * 0.6), (x + w, y + h)])
        with c.glow(2.4, a=0.6, tint=GL):
            c.fill(top, alpha('#e8f6ff', 0.55))
            c.fill(front, alpha('#a9d0ff', 0.28))
            c.fill(side, alpha('#7fa8ff', 0.22))
        for p in (top, front, side):
            c.stroke(p, '#d6efff', 1.0, a=0.85)
        c.stroke(line((x, y + h), (x + w, y + h)), '#d6efff', 0.6, a=0.4, dash=[2, 2])
    slab(28, 168, 62, 9)
    slab(98, 171, 66, 9)

    # far legs, fading where they meet the false ground
    for (h, k, f) in LEGS_FAR:
        with c.layer():
            _leg(c, h, k, f, darken(FUR, .14), FUR_D, INK)
            c.fill(rect(f[0] - 12, f[1] - 14, 24, 24), Lin(0, f[1] - 14, 0, f[1] + 4, (0, (0, 0, 0, 0)), (1, (0, 0, 0, 1))), op='erase')
    tail = smooth([(165, 67), (179, 52), (188, 44), (192, 49), (174, 74)], t=0.8)
    body(c, tail, FUR, shade=FUR_D, line=INK, lw=1.4, grad=False)
    bd = smooth(BODY, t=0.65)
    body(c, bd, FUR, shade=FUR_D, light=FUR_L, rim='#d6efff', rim_w=1.4, rim_a=0.8,
         sd=(-6, -5), ld=(3, 3), light_a=0.6)
    with c.clip(bd):                                 # shaggy fringe under the belly
        for x in range(56, 166, 7):
            c.fill(poly([(x, 104), (x + 4, 104), (x + 2, 112)]), FUR_D, a=0.7)
    c.stroke(bd, INK, 1.7)
    for (h, k, f) in LEGS_NEAR:
        with c.layer():
            _leg(c, h, k, f, FUR, FUR_D, INK)
            c.fill(rect(f[0] - 12, f[1] - 14, 24, 24), Lin(0, f[1] - 14, 0, f[1] + 4, (0, (0, 0, 0, 0)), (1, (0, 0, 0, 1))), op='erase')
    for (h, k, f) in LEGS_FAR + LEGS_NEAR:              # ghost hooves on the slabs
        _hoof_block(c, f[0], f[1] + 1, '#bfe3ff', '#d6efff', ghost=True)

    # spiral-twisted horns (markhor-like), ears, head
    far_ear = smooth([(32, 31), (16, 26), (7, 28), (14, 33), (28, 37)], t=0.8)
    body(c, far_ear, FUR_D, line=INK, lw=1.3, grad=False)
    for k, (base, tip, lean) in enumerate((((41, 27), (52, 4), -1), ((49, 26), (62, 3), 1))):
        hn = taper([base, ((base[0] + tip[0]) / 2 + lean * 2, (base[1] + tip[1]) / 2), tip], 7.5, 1.0)
        body(c, hn, HORN, shade=HORN_D, light='#fff3d6', sd=(-1.5, -1.5), ld=(1, 1), line=INK, lw=1.2, grad=False)
        with c.clip(hn):
            for j in range(6):                          # the twist ridges
                u = (j + 0.5) / 6
                x = lerp(base[0], tip[0], u)
                y = lerp(base[1], tip[1], u)
                c.stroke(line((x - 4, y + 2.5), (x + 4, y - 1)), HORN_D, 1.0)
    hd = smooth(HEAD, t=0.75)
    body(c, hd, FUR, shade=FUR_D, light=FUR_L, sd=(-3, -3), ld=(2, 2), light_a=0.6)
    c.stroke(hd, INK, 1.6)
    near_ear = smooth([(52, 33), (66, 25), (78, 25), (72, 31), (59, 38)], t=0.8)
    body(c, near_ear, FUR, shade=FUR_D, line=INK, lw=1.3, grad=False)
    c.fill(ellipse(66, 29, 6, 2, -10), '#f0b8c0')
    c.fill(ellipse(43, 40, 4.6, 3.4, -15), '#ffe08a')
    c.stroke(ellipse(43, 40, 4.6, 3.4, -15), INK, 1.0)
    c.fill(rrect(41.6, 37.2, 2.8, 5.8, 1.3), INK)
    c.fill(circle(44.6, 38.6, 0.8), '#ffffff')
    c.fill(ellipse(16.5, 56, 2.2, 1.4), INK)
    c.stroke(curve((15, 63), (21, 63.5), (26, 62)), INK, 1.0)
    beard = poly([(18, 70), (25, 72), (21, 82)])
    body(c, beard, FUR_D, line=INK, lw=1.0, grad=False)
    for (x, y, r) in ((20, 150, 2.6), (184, 140, 2.2), (100, 160, 1.8)):
        sparkle(c, x, y, r * 1.5, '#e3f4ff', a=0.9)
