"""Twin Root  -  230 x 190  (ref: twin_root_ref.PNG)"""
from spritekit import *

ID = 'twin_root'
SIZE = (230, 190)

OUTER = [(21, 171), (22, 140), (25, 110), (32, 80), (45, 55), (65, 33), (90, 15.5), (115, 7),
         (137, 8.5), (160, 20), (180, 40), (195, 70), (202, 100), (204, 131), (203.5, 171)]
INNER = [(173.5, 178), (170, 140), (165, 105), (155, 80), (140, 62), (125, 55), (110, 54),
         (92, 59), (78, 70), (65, 90), (56, 115), (51, 145), (50.5, 171)]


def _arch():
    return smooth(OUTER + INNER, t=0.7)


def _puddle(c, cx, cy, rx, ry, ink, water='#7cc8f2'):
    p = ellipse(cx, cy, rx, ry)
    c.fill(p, Lin(cx, cy - ry, cx, cy + ry, (0, lighten(water, 0.25)), (1, darken(water, 0.15))))
    c.stroke(ellipse(cx - rx * 0.25, cy - ry * 0.15, rx * 0.45, ry * 0.32), '#ffffff', 1.0, a=0.7)
    c.stroke(p, ink, 1.5)


def _flower(c, x, y, r, petal, centre='#ffd84a', ink='#2a1a10', n=5):
    for k in range(n):
        px, py = polar(x, y, r * 0.9, k * 360 / n - 90)
        c.fill(ellipse(px, py, r * 0.62, r * 0.62), petal)
        c.stroke(ellipse(px, py, r * 0.62, r * 0.62), ink, 0.7)
    c.fill(circle(x, y, r * 0.45), centre)
    c.stroke(circle(x, y, r * 0.45), ink, 0.7)


def faithful(c):
    INK = '#2b1a0f'
    BARK, BARK_D, BARK_L = '#8f6040', '#6a4229', '#b07d58'
    LEAF = '#5fbf5a'

    _puddle(c, 35, 175.5, 28, 9, INK)
    _puddle(c, 190, 177.5, 33, 10, INK)

    arch = _arch()
    body(c, arch, BARK, shade=BARK_D, light=BARK_L, sd=(-6, -6), ld=(3, 3), light_a=0.45)
    c.stroke(arch, INK, 1.9)
    for ln in ([(108, 10), (125, 13), (140, 18.5), (158, 20)],
               [(42, 75), (52, 62), (64, 45), (77, 29)],
               [(60, 86), (55, 100), (47, 116), (45, 142)],
               [(172, 46), (176, 60), (182, 75), (190, 89)],
               [(167, 89), (170, 105), (177, 125), (174, 140)],
               [(193, 127), (194.5, 145)]):
        c.stroke(curve(*ln), INK, 1.2)

    # face
    c.fill(ellipse(98, 30.5, 4, 4.6), INK)
    c.fill(ellipse(124, 28, 4.6, 4), INK)
    c.fill(ellipse(110, 44, 4.6, 7), INK)

    # sprouts and flowers at the roots
    for st in ([(10, 171), (9, 164), (7, 160)], [(57, 166), (60, 160), (62, 154)],
               [(160, 179), (160, 168), (158, 161)], [(165, 179), (166, 168), (164, 161)],
               [(213, 168), (215, 158), (213, 149)]):
        c.stroke(curve(*st), '#3f8f3a', 1.4)
    c.fill(ellipse(62, 155, 3, 2, -40), LEAF)
    c.fill(ellipse(214, 150, 2.4, 3.6, 20), LEAF)
    c.stroke(curve((214, 160), (220, 158), (222, 153)), '#3f8f3a', 1.2)
    _flower(c, 7, 159, 2.4, '#ff9ec7', ink=INK)
    _flower(c, 157, 160, 3.4, '#ffffff', ink=INK)
    c.fill(ellipse(166, 160, 2.2, 3.4), '#ffd84a')
    c.stroke(ellipse(166, 160, 2.2, 3.4), INK, 0.7)


# ---------------------------------------------------------------- edited
def edited(c):
    INK = '#24150b'
    BARK, BARK_D, BARK_DD, BARK_L = '#8c5d3b', '#5e3b22', '#3f2614', '#c08a5e'
    SAP, SAP_HI = '#ffb03a', '#fff0b8'
    MOSS, MOSS_D, MOSS_L = '#5fae4e', '#3b7a35', '#a6e07a'

    _puddle(c, 35, 176, 30, 9.5, INK, water='#6cc2f0')
    _puddle(c, 190, 176.5, 34, 10, INK, water='#6cc2f0')
    for (cx, cy, rx) in ((35, 176, 30), (190, 176.5, 34)):        # ripples
        c.stroke(ellipse(cx + 8, cy + 1, rx * 0.55, 3.2), '#e8f8ff', 0.9, a=0.6)

    arch = _arch()
    body(c, arch, Lin(20, 10, 200, 180, (0, BARK_L), (0.35, BARK), (1, BARK_D)),
         shade=BARK_D, light='#d9a679', sd=(-7, -7), ld=(3, 3), light_a=0.4, shade_a=0.9)
    texture(c, arch, BARK_DD, a=0.3, cell=2.0, seed=4, op='soft')
    with c.clip(arch):
        # the two trunks twisting into one: a spiral seam running along the arch
        spine = smooth([(36, 171), (40, 120), (56, 70), (85, 38), (112, 30), (140, 34),
                        (168, 60), (184, 104), (188, 171)], closed=False)
        pts = spine.points(60)[0]
        twist = []
        n = len(pts)
        import math as _m
        for i in range(n):
            x, y = pts[i]
            a, b = pts[max(0, i - 1)], pts[min(n - 1, i + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            L = _m.hypot(dx, dy) or 1
            nx, ny = -dy / L, dx / L
            off = 12 * _m.sin(i / n * _m.pi * 7)
            twist.append((x + nx * off, y + ny * off))
        tw = poly(twist, closed=False)
        c.stroke(tw.move(1.2, 1.2), BARK_DD, 2.6, a=0.7)
        # glowing sap seam
        with c.glow(3.0, a=0.95, tint=SAP):
            c.stroke(tw, SAP_HI, 1.2)
        for ln in ([(42, 75), (52, 62), (64, 45)], [(60, 92), (55, 104), (48, 120)],
                   [(176, 52), (182, 70), (190, 88)], [(168, 96), (172, 112), (176, 128)],
                   [(30, 120), (28, 140), (29, 158)], [(196, 120), (197, 140), (196, 160)]):
            c.stroke(curve(*ln), BARK_DD, 1.0, a=0.7)
    c.stroke(arch, INK, 2.0)

    # moss + a little leafy crown on top
    moss = smooth([(70, 32), (88, 18), (112, 10), (136, 11), (158, 22), (170, 34), (160, 33),
                   (146, 25), (128, 20), (108, 21), (90, 27), (78, 36)], t=0.8)
    body(c, moss, MOSS, shade=MOSS_D, light=MOSS_L, sd=(-2, -2), ld=(1.5, 1.5), line=INK, lw=1.3)
    for (x, y, r, rot) in ((102, 11, 6, -30), (114, 8, 6.5, 10), (126, 9.5, 6, 35), (92, 16, 5, -50), (137, 14, 5, 55)):
        lf = ellipse(x, y, r * 0.6, r, rot)
        body(c, lf, MOSS, shade=MOSS_D, light=MOSS_L, sd=(-1, -1), ld=(1, 1), line=INK, lw=1.0, grad=False)
        c.stroke(line(polar(x, y, r * 0.8, rot + 90), polar(x, y, r * 0.8, rot - 90)), MOSS_D, 0.6)

    # face: surprised, but sweet
    for (x, y, rx, ry) in ((98, 32, 4.6, 5.4), (124, 30, 5.2, 4.8)):
        c.fill(ellipse(x, y, rx, ry), '#1b0f07')
        c.fill(circle(x - 1.4, y - 1.6, 1.4), '#ffffff')
    c.fill(ellipse(110.5, 46, 4.6, 6.6), '#1b0f07')
    c.fill(ellipse(110.5, 48.5, 2.6, 2.6), '#7a3a26')
    for bx in (88, 134):
        c.fill(ellipse(bx, 40, 5, 2.4), '#ff8a6a', a=0.4)

    # sprouts and flowers
    for st in ([(10, 172), (9, 164), (7, 158)], [(58, 168), (61, 160), (63, 153)],
               [(158, 181), (158, 169), (156, 161)], [(166, 181), (167, 169), (165, 161)],
               [(214, 170), (216, 158), (214, 149)]):
        c.stroke(curve(*st), '#3f8f3a', 1.5)
    for (x, y, r, rot) in ((62, 154, 3.4, -40), (215, 150, 3.6, 20), (11, 166, 2.6, 50), (168, 168, 2.6, -40)):
        body(c, ellipse(x, y, r * 0.6, r, rot), MOSS, shade=MOSS_D, line=INK, lw=0.8, grad=False)
    _flower(c, 7, 157, 2.8, '#ff9ec7', ink=INK)
    _flower(c, 156, 160, 3.6, '#ffffff', ink=INK)
    _flower(c, 166, 160, 2.6, '#ffd84a', centre='#ff9a3a', ink=INK)
    with c.glow(2.2, a=0.9, tint=SAP):                    # sap motes
        for (x, y) in ((76, 52), (152, 52), (100, 64), (132, 66)):
            c.fill(circle(x, y, 1.2), SAP_HI)
