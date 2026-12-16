"""Paradox  -  225 x 225  (ref: paradox_ref.PNG)"""
from spritekit import *

ID = 'paradox'
SIZE = (225, 225)

OUTER = [(25, 22), (40, 13.5), (62, 8), (85, 10), (105, 18), (125, 35), (145, 60), (165, 90),
         (182, 120), (195, 150), (200.5, 175), (196.5, 198), (186, 212), (172, 217.5), (150, 210),
         (125, 196), (100, 178), (80, 160), (62, 138), (45, 110), (32, 80), (25, 50)]
DIVIDE = [(62, 8), (68, 30), (80, 55), (95, 80), (110, 105), (122, 125), (135, 145),
          (152, 165), (172, 178), (197, 185)]
CROSS = [[(32, 78), (45, 66), (60, 60), (77, 57), (86, 64), (88, 80)],
         [(60, 132), (66, 150), (80, 162), (95, 163), (115, 152), (130, 142), (143, 142), (149, 160)],
         [(118, 90), (140, 87), (165, 88), (176, 93), (176.5, 115)],
         [(75, 38), (85, 22), (98, 12)]]
DOTS = [(48, 35, 9), (75, 22, 7.5), (113, 51, 11), (65, 82, 13), (143, 95, 12.5), (95, 129, 13),
        (172, 139, 12), (128, 171, 11), (175, 191, 12), (190, 184, 8)]
SLIT = [(105, 87), (114, 95), (124, 110), (132, 133), (122, 125.5), (112, 111)]


def faithful(c):
    INK = '#22183a'
    A, A_D = '#eee8fb', '#c9bfe6'
    outer = smooth(OUTER, t=0.85)
    body(c, outer, A, shade=A_D, sd=(-7, -7), grad=False)
    # the right-hand band slightly darker so the loop reads
    with c.clip(outer):
        right = smooth(DIVIDE + [(200, 130), (170, 60), (110, 5)], t=0.6)
        c.fill(right, '#ddd4f4', a=0.8)
        for cr in CROSS:
            c.stroke(curve(*cr), INK, 1.5)
        c.stroke(curve(*DIVIDE), INK, 1.6)
    c.stroke(outer, INK, 1.9)
    for (x, y, r) in DOTS:
        c.fill(circle(x, y, r), '#b6a6e8')
        c.stroke(circle(x, y, r), INK, 1.4)
        c.stroke(P().arc(x - r * 0.15, y - r * 0.1, r * 0.55, r * 0.6, 200, 330, connect=False), INK, 1.1)
        c.stroke(curve((x - r * 0.05, y - r * 0.55), (x + r * 0.05, y), (x - r * 0.25, y + r * 0.7)), INK, 1.0)
    slit = smooth(SLIT, t=0.8)
    c.fill(slit, '#ffffff')
    c.stroke(slit, INK, 1.5)
    pupil = ellipse(120.5, 112, 5.6, 10.5, -28)
    c.fill(pupil, '#2a1f45')
    with c.clip(pupil):
        for k in range(-12, 14, 3):
            c.stroke(line((112 + k, 126), (124 + k, 98)), '#6a5a98', 0.7)


def edited(c):
    INK = '#1b1236'
    IV, IV_D, IV_L = '#f3eeff', '#c5b8ee', '#ffffff'
    VI, VI_D, VI_L = '#5b3fa8', '#2e1d63', '#8a6ad6'
    GL, GL_HI = '#c79bff', '#fbf3ff'

    outer = smooth(OUTER, t=0.85)
    with c.glow(6, a=0.35, tint='#a07cff'):
        c.fill(outer, IV)
    with c.clip(outer):
        # near band (light) and far band (dark) of a loop seen almost edge-on
        c.fill(outer, Lin(25, 10, 200, 215, (0, IV_L), (0.5, IV), (1, IV_D)))
        right = smooth(DIVIDE + [(204, 130), (172, 58), (112, 2)], t=0.6)
        c.fill(right, Lin(110, 10, 200, 190, (0, VI_L), (0.55, VI), (1, VI_D)))
        # the half-twists: ribbons that change colour along their length
        for k, cr in enumerate(CROSS[:3]):
            band = taper(cr, 12, 12)
            pts = cr
            g = Lin(pts[0][0], pts[0][1], pts[-1][0], pts[-1][1],
                    (0, IV_L if k != 1 else VI_L), (0.5, '#b8a4ee'), (1, VI if k != 1 else IV))
            c.fill(band, g)
            crescent_fill(c, band, VI_D, -2, -2, a=0.5)
            c.stroke(band, INK, 1.3)
        crescent_fill(c, outer, '#1d1240', -8, -8, a=0.4, soft=3)
        c.stroke(curve(*DIVIDE), INK, 1.6)
        c.stroke(curve(*DIVIDE).move(-2.2, 1.2), '#ffffff', 1.0, a=0.7)
    c.stroke(outer, INK, 2.0)

    # sockets: little glowing wells
    for i, (x, y, r) in enumerate(DOTS):
        well = circle(x, y, r)
        c.fill(well, Rad(x + r * 0.2, y + r * 0.25, r, (0, '#120a2a'), (0.75, '#2e1d63'), (1, '#6b4fc0')))
        with c.glow(2.0, a=0.8, tint=GL):
            c.stroke(circle(x, y, r - 0.8), GL_HI, 0.9)
        c.stroke(well, INK, 1.3)
        c.stroke(P().arc(x - r * 0.1, y - r * 0.1, r * 0.55, r * 0.55, 200, 320, connect=False), GL, 1.0, a=0.8)

    # the face: the loop's hole, a slit of glowing negative space
    slit = smooth(SLIT, t=0.8).scale(1.25, 1.25, 118, 110)
    with c.clip(outer):
        with c.blurred(6, a=0.75):
            c.fill(slit.scale(1.5, 1.35, 118, 110), VI_D)
    c.fill(slit, INK)
    inner = slit.scale(0.72, 0.8, 118, 110)
    with c.glow(7, a=1.0, tint='#e2ccff', gain=1.3):
        c.fill(inner, Rad(119, 111, 16, (0, '#ffffff'), (0.55, '#ffffff'), (1, '#d7bfff')))
    sparkle(c, 119, 111, 9, '#ffffff')
    c.stroke(slit, INK, 1.4)
    for (x, y, r) in ((22, 140, 2.6), (205, 60, 3.0), (40, 190, 2.0), (190, 28, 2.2)):
        sparkle(c, x, y, r * 1.6, '#e9dcff', a=0.9)
