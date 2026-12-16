"""Mirage Fox  -  215 x 180  (ref: mirage_fox_ref.PNG)"""
from spritekit import *

ID = 'mirage_fox'
SIZE = (215, 180)

# nine tails: spines from the rump fanning up and to the right
TAILS = [
    [(126, 110), (112, 76), (96, 46), (82, 24), (75, 25)],
    [(128, 108), (122, 70), (110, 36), (102, 13), (96, 15)],
    [(130, 106), (133, 66), (126, 32), (121, 11), (115, 13)],
    [(133, 106), (143, 70), (151, 40), (149, 15), (143, 15)],
    [(135, 108), (156, 80), (172, 54), (177, 31), (172, 28)],
    [(136, 110), (165, 92), (187, 76), (195, 57), (190, 53)],
    [(137, 114), (170, 108), (194, 101), (205, 89), (201, 85)],
    [(136, 118), (168, 122), (192, 117), (204, 105), (199, 101)],
    [(134, 124), (160, 135), (186, 130), (199, 118), (195, 113)],
]


def _tail(spine, w=21):
    import math as _m
    return taper(spine, w, 0.8, n=60,
                 wfun=lambda u: w * (_m.sin(_m.pi * (0.18 + 0.72 * u)) ** 0.55) * (1 - u ** 5) + 0.8 * u ** 5)


def _fox(c, P_, dx=0.0, dy=0.0, ghost=False):
    INK, F, FD, FL, CR = P_['ink'], P_['fur'], P_['fur_d'], P_['fur_l'], P_['cream']
    T = lambda pts: [(x + dx, y + dy) for x, y in pts]
    lw = 0 if ghost else 1

    # tails (back to front so the lower ones overlap)
    for i, sp in enumerate(TAILS):
        t = _tail(T(sp))
        if ghost:
            c.fill(t, F)
            continue
        body(c, t, Lin(*t.bbox(), (0, FL), (1, F)), shade=FD, sd=(-3, -3), line=None)
        with c.clip(t):                   # cream tip
            x, y = T([sp[-1]])[0]
            c.fill(ellipse(x, y, 13, 13), CR)
            crescent_fill(c, t, FD, -3, -3, a=0.6)
        c.stroke(t, INK, 1.4)

    # far legs
    for sp in ([(62, 128), (64, 148), (63, 168)], [(120, 132), (124, 150), (126, 166)]):
        lg = limb(T(sp), [11, 8, 7])
        c.fill(lg, FD if not ghost else F)
        if not ghost:
            c.stroke(lg, INK, 1.3)
    # body
    bd = smooth(T([(44, 98), (60, 96), (84, 106), (110, 106), (130, 106), (137, 114), (136, 130),
                   (126, 141), (100, 142), (80, 141), (60, 138), (48, 126)]), t=0.8)
    if ghost:
        c.fill(bd, F)
    else:
        body(c, bd, F, shade=FD, light=FL, sd=(-5, -5), ld=(3, 3), light_a=0.6)
        with c.clip(bd):
            c.fill(ellipse(50 + dx, 116 + dy, 14, 18), CR)          # cream chest
        c.stroke(bd, INK, 1.6)
    # near legs
    for sp in ([(48, 112), (48, 144), (46, 170)], [(106, 134), (107, 152), (106, 170)]):
        lg = limb(T(sp), [12, 8.5, 7.5])
        if ghost:
            c.fill(lg, F)
        else:
            body(c, lg, F, shade=FD, sd=(-2, -1), line=INK, lw=1.3, grad=False)
            x, y = T([sp[-1]])[0]
            c.fill(ellipse(x - 1, y + 1, 5.5, 3), P_['paw'])
            c.stroke(ellipse(x - 1, y + 1, 5.5, 3), INK, 1.1)

    # head: round skull + long pointed snout
    far_ear = poly(T([(36, 64), (24, 38), (46, 52)]))
    head = smooth(T([(60, 45), (75, 50), (81, 63), (77, 77), (64, 85), (44, 92), (17, 99.5),
                     (16, 96.5), (40, 70), (45, 54)]), t=0.75)
    ears = [poly(T([(46, 55), (52, 13), (62, 49)])), poly(T([(70, 50), (82, 15), (81, 58)]))]
    if ghost:
        for p in [far_ear, head] + ears:
            c.fill(p, F)
        return
    body(c, far_ear, FD, line=INK, lw=1.3, grad=False)
    body(c, head, F, shade=FD, light=FL, sd=(-3, -3), ld=(2, 2), light_a=0.6)
    with c.clip(head):
        c.fill(smooth(T([(16, 98), (40, 88), (62, 86), (64, 92), (40, 96)]), t=0.7), CR)
    c.stroke(head, INK, 1.6)
    for e in ears:
        body(c, e, F, shade=FD, line=INK, lw=1.4, sd=(-1.5, -1.5), grad=False)
        x0, y0, x1, y1 = e.bbox()
        inner = e.scale(0.55, 0.62, (x0 + x1) / 2, y1 - 4)
        c.fill(inner, P_['ear'])
    c.fill(circle(16.5 + dx, 98 + dy, 2.2), INK)                      # nose
    c.stroke(line(T([(68, 60)])[0], T([(61.5, 63)])[0], T([(67.5, 64.5)])[0]), INK, 1.5)   # smug closed eye
    c.stroke(curve(*T([(36, 91), (45, 88.5), (54, 88)])), INK, 1.0)
    c.stroke(line(T([(50, 80)])[0], T([(57, 80.6)])[0]), INK, 0.8)


def faithful(c):
    _fox(c, dict(ink='#2b1a10', fur='#f2a65a', fur_d='#d07f3c', fur_l='#ffc98a', cream='#fff3df',
                 paw='#7a4a2a', ear='#7a4a2a'))


def edited(c):
    P_ = dict(ink='#3a1d12', fur='#f6b46a', fur_d='#d58546', fur_l='#ffd9a0', cream='#fff6e8',
              paw='#8a5a3a', ear='#9c5a4a')
    # a faint duplicate a step behind
    with c.layer(a=0.42):
        _fox(c, dict(P_, fur='#b9a6ff'), dx=6, dy=-6, ghost=True)
    # shimmering, displaced outline (chromatic offsets)
    with c.layer(a=0.35):
        _fox(c, dict(P_, fur='#7fe8ff'), dx=-2.2, dy=0.5, ghost=True)
    with c.layer(a=0.3):
        _fox(c, dict(P_, fur='#ff8fd0'), dx=2.0, dy=-0.5, ghost=True)
    _fox(c, P_)
    # heat-haze glints
    for (x, y, r) in ((30, 40, 3.6), (196, 40, 3.0), (180, 150, 2.6), (12, 140, 2.4), (150, 160, 2.0)):
        sparkle(c, x, y, r, '#fff4d8', a=0.9)
    for (x0, y0) in ((20, 160), (150, 172)):
        c.stroke(curve((x0, y0), (x0 + 6, y0 - 2), (x0 + 12, y0), (x0 + 18, y0 - 2)), '#ffd9a0', 1.0, a=0.6)
