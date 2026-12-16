"""Getter  -  205 x 215  (ref: getter_ref.PNG)   [pair: setter]"""
from spritekit import *

ID = 'getter'
SIZE = (205, 215)

RAYS = [((5, 77), (18, 79)), ((37, 39), (48, 46)), ((60, 26), (68, 37)), ((111, 9), (112, 29)),
        ((149, 12), (145, 23)), ((169, 15), (160, 29)), ((199, 31), (188, 41))]
EYE = [(25, 90), (45, 74), (70, 61), (100, 53), (130, 46), (160, 43), (178, 46), (189.5, 55),
       (175, 62), (155, 76), (130, 86), (100, 92), (70, 94.5), (45, 92.5)]
IRIS = [(88, 52), (110, 47), (131, 45), (137.5, 58), (135, 74), (126, 87), (110, 92.5), (93, 95), (86, 75)]
ORBS = [(42, 114, 12.5), (96, 117, 12), (139, 112, 14), (180, 102, 13)]
STEMS = [([(44, 123), (36, 146), (28, 171)], 8.5, 7),
         ([(90, 125), (76, 150), (67, 176), (75, 183), (86, 172)], 7.5, 6.5),
         ([(147, 123), (156, 146), (153, 168), (144, 178)], 8.5, 7.5),
         ([(182, 114), (183.5, 140), (184, 160)], 7.5, 7)]
HANDS = [[(17, 174), (30, 168), (42, 172), (46, 185), (39, 200), (27, 203.5), (17, 196), (14.5, 183)],
         [(80, 147), (90, 140.5), (98.5, 148), (98.5, 165), (90, 172), (82, 165)],
         [(124, 149), (136, 136.5), (148.5, 142), (151, 160), (141, 175.5), (128, 172), (121.5, 160)]]
CLAW = [((184, 159), (174, 166), (171, 181)), ((184, 160), (184, 168), (183, 184)), ((184, 159), (193, 165), (197, 181))]


def _limbs(c, stone, stone_d, ink, orb_fill, glow=None):
    for (sp, w0, w1) in STEMS:
        st = taper(sp, w0, w1)
        body(c, st, stone, shade=stone_d, sd=(-2, -2), line=ink, lw=1.3, grad=False)
    for h in HANDS:
        hp = smooth(h, t=0.75)
        body(c, hp, stone, shade=stone_d, sd=(-2, -2), line=ink, lw=1.3, grad=False)
        x0, y0, x1, y1 = hp.bbox()
        for k in (0.35, 0.6):
            c.stroke(curve((lerp(x0, x1, k), y0 + 3), (lerp(x0, x1, k) + 2, (y0 + y1) / 2), (lerp(x0, x1, k), y1 - 3)), stone_d, 1.0)
    for (a, b, d) in CLAW:
        f = taper([a, b, d], 4.6, 1.6)
        body(c, f, stone, shade=stone_d, line=ink, lw=1.1, grad=False)
    for (x, y, r) in ORBS:
        if glow:
            with c.glow(3.4, a=0.95, tint=glow):
                c.fill(circle(x, y, r), orb_fill(x, y, r))
        else:
            c.fill(circle(x, y, r), orb_fill(x, y, r))
        c.stroke(circle(x, y, r), ink, 1.4)


def faithful(c):
    INK = '#1b2230'
    for (a, b) in RAYS:
        c.stroke(line(a, b), INK, 1.5)
    eye = smooth(EYE, t=0.55)
    c.fill(eye, '#ffffff')
    with c.clip(eye):
        iris = smooth(IRIS, t=0.8)
        c.fill(iris, '#3fc6e6')
        with c.clip(iris):
            for k in range(-60, 60, 6):
                c.stroke(line((80 + k, 100), (140 + k, 40)), '#14627a', 1.2)
        c.stroke(iris, INK, 1.2)
    c.stroke(eye, INK, 1.7)
    c.stroke(curve((30, 86), (60, 66), (100, 55.5), (140, 46), (180, 47)), INK, 1.0)
    _limbs(c, '#e2dccf', '#b9b1a1', INK, lambda x, y, r: '#c9f3ff')


def edited(c):
    INK = '#14223a'
    CY, CY_HI = '#3fe0ff', '#e8fdff'
    STONE, STONE_D, STONE_L = '#ece6da', '#b5ac9b', '#ffffff'

    for (a, b) in RAYS:
        with c.glow(2.2, a=0.9, tint=CY):
            c.stroke(line(a, b), CY_HI, 2.0)
    # the radiant eye: pale-stone lids, glowing cyan iris
    lid = smooth(EYE, t=0.55).scale(1.08, 1.25, 107, 70)
    body(c, lid, STONE, shade=STONE_D, light=STONE_L, sd=(-4, -4), ld=(2, 2), light_a=0.6, line=INK, lw=1.7)
    eye = smooth(EYE, t=0.55)
    c.fill(eye, '#0d1b2e')
    with c.clip(eye):
        iris = smooth(IRIS, t=0.8)
        with c.glow(4, a=1.0, tint=CY):
            c.fill(iris, Rad(110, 68, 32, (0, CY_HI), (0.4, CY), (1, '#0b7fb0')))
        c.fill(ellipse(111, 70, 6, 12, 8), '#062033')
        c.fill(circle(104, 61, 3.4), '#ffffff', a=0.9)
        for k in range(8):                                  # radial iris fibres
            p0, p1 = polar(111, 70, 7, k * 45 + 10), polar(111, 70, 20, k * 45 + 10)
            c.stroke(line(p0, p1), CY_HI, 0.7, a=0.6)
    c.stroke(eye, INK, 1.5)
    # light being drawn up toward it
    for (x, y, r) in ORBS:
        c.stroke(curve((x, y - r - 2), (x + (110 - x) * 0.3, y - r - 14), (x + (110 - x) * 0.55, 96)), CY_HI, 1.0, a=0.55, dash=[3, 3])

    def orb(x, y, r):
        return Rad(x - r * 0.3, y - r * 0.35, r, (0, CY_HI), (0.5, CY), (1, '#0f86c0'))
    _limbs(c, STONE, STONE_D, INK, orb, glow=CY)
    for (x, y, r) in ORBS:
        spec(c, x - r * 0.35, y - r * 0.4, r * 0.32, r * 0.16, a=0.9)
    # little motes cupped in the hands
    for (x, y) in ((31, 183), (90, 155), (137, 156)):
        with c.glow(2.4, a=1.0, tint=CY):
            c.fill(circle(x, y, 2.6), CY_HI)
