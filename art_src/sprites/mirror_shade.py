"""Mirror Shade  -  185 x 195  (ref: mirror_shade_ref.PNG)"""
from spritekit import *

ID = 'mirror_shade'
SIZE = (185, 195)


def _arm_end(spine, w):
    x, y = spine[-1]
    return circle(x, y, w * 0.62)


def faithful(c):
    INK = '#121428'
    DARK, DARK_L = '#262b4f', '#3a4170'
    LIGHT, LIGHT_D = '#eef1fa', '#c8cee3'

    ls = [(88, 48), (74, 53), (65.5, 63), (64, 76), (70, 88), (69, 98), (60, 108), (55, 116.5)]
    rs = [(100, 46), (113, 49), (121, 57), (124, 69), (117, 81), (115, 92), (122, 103), (129, 116), (126, 127), (119, 134)]
    larm, rarm = limb(ls, [8.5, 8, 8, 8, 8, 8, 8, 8.5]), limb(rs, [8, 7.5, 7.5, 7.2, 7, 7, 7, 7, 7, 7.5])
    lleg = limb([(92, 104), (86, 130), (80.5, 155), (76.5, 175), (74.5, 190)], [12, 11, 10, 9, 8.5])
    rleg = limb([(98, 104), (101, 130), (104, 155), (104.5, 172), (106, 189)], [11, 10.5, 9.5, 9, 8.5])
    torso = smooth([(87, 46), (101, 45.5), (102.5, 70), (101.5, 95), (99, 108), (93, 110), (87.5, 104), (87.5, 80), (86.5, 60)], t=0.8)
    head = ellipse(94, 22.5, 12.2, 18.5, -3)
    neck = rect(89.5, 38, 9, 12)

    def hatch(path):
        with c.clip(path):
            for k in range(-40, 80, 5):
                c.stroke(line((40 + k, 200), (140 + k, 0)), DARK_L, 0.7, a=0.6)

    # light half
    for p in (rarm, rleg):
        body(c, p, LIGHT, shade=LIGHT_D, sd=(-2, -1), grad=False)
        c.stroke(p, INK, 1.5)
    c.fill(_arm_end(rs, 7.5), LIGHT)
    c.stroke(_arm_end(rs, 7.5), INK, 1.4)
    with c.clip(rleg):   # the sketch hatches the bottom of the light leg too
        with c.clip(rect(90, 160, 30, 35)):
            hatch(rleg)
    # dark half
    for p in (larm, lleg):
        c.fill(p, DARK)
        hatch(p)
        c.stroke(p, INK, 1.5)
    c.fill(_arm_end(ls, 8.5), DARK)
    c.stroke(_arm_end(ls, 8.5), INK, 1.4)
    # head / neck / torso split down the middle
    for p in (neck, torso, head):
        c.fill(p, LIGHT)
        with c.clip(p):
            with c.clip(poly([(0, 0), (96, 0), (95.5, 40), (96, 112), (0, 112)])):
                c.fill(p, DARK)
                hatch(p)
            crescent_fill(c, p, LIGHT_D, -3, 0, a=0.5)
        c.stroke(p, INK, 1.6)
    c.stroke(line((96, 4.5), (95.6, 40), (96, 110)), INK, 1.2)


# ---------------------------------------------------------------- edited
def edited(c):
    INK = '#0e1024'
    AX = 92.5                     # mirror axis
    D0, D1, D2 = '#141834', '#2b3466', '#4e5ca8'
    L0, L1, L2 = '#ffffff', '#dfe6f7', '#9eabd2'

    ls = [(85, 52), (72, 57), (63, 67), (62, 80), (68, 92), (67, 103), (59, 113), (54, 122)]
    rs = [(2 * AX - x, y) for x, y in ls]
    wl = [9, 8.5, 8.2, 8, 8, 8, 8, 8.5]
    larm, rarm = limb(ls, wl), limb(rs, wl)
    lleg = limb([(89, 106), (84, 132), (80, 156), (78, 176), (77, 190)], [13, 11.5, 10, 9, 8.5])
    rleg = lleg.flipx(AX)
    torso = smooth([(84, 49), (101, 49), (103, 72), (101, 96), (98, 108), (AX, 111), (87, 108), (84, 96), (82, 72)], t=0.8)
    head = ellipse(AX, 26, 12.5, 18)
    neck = rect(AX - 4.5, 41, 9, 11)

    def dark(p, x0, y0, x1, y1):
        c.fill(p, Lin(x0, y0, x1, y1, (0, D2), (0.45, D1), (1, D0)))
        with c.clip(p):                     # glass streaks
            for (k, w) in ((0, 2.2), (9, 1.0), (40, 3.0), (52, 1.2)):
                c.stroke(line((30 + k, 200), (130 + k, 0)), '#a9b8ff', w, a=0.35)
            crescent_fill(c, p, '#0a0c1e', -3, -3, a=0.6)

    def light(p, x0, y0, x1, y1):
        c.fill(p, Lin(x0, y0, x1, y1, (0, L0), (0.55, L1), (1, L2)))
        with c.clip(p):
            for (k, w) in ((20, 2.4), (30, 1.0), (62, 2.8)):
                c.stroke(line((30 + k, 200), (130 + k, 0)), '#ffffff', w, a=0.8)
            crescent_fill(c, p, '#8d9ac2', -3, -3, a=0.55)

    # limbs
    for p, side in ((larm, 'd'), (lleg, 'd'), (rarm, 'l'), (rleg, 'l')):
        x0, y0, x1, y1 = p.bbox()
        (dark if side == 'd' else light)(p, x0, y0, x1, y1)
        c.stroke(p, INK, 1.6)
    for spine, side in ((ls, 'd'), (rs, 'l')):
        hand = _arm_end(spine, 9)
        (dark if side == 'd' else light)(hand, *hand.bbox())
        c.stroke(hand, INK, 1.4)

    # torso / neck / head split on the axis
    for p in (neck, torso, head):
        x0, y0, x1, y1 = p.bbox()
        with c.clip(p):
            with c.clip(rect(0, 0, AX, 200)):
                dark(p, x0, y0, x1, y1)
            with c.clip(rect(AX, 0, 100, 200)):
                light(p, x0, y0, x1, y1)
        c.stroke(p, INK, 1.7)
    # the bright mirror seam
    with c.glow(2.2, a=0.9, tint='#bfe9ff'):
        c.stroke(line((AX, 8.5), (AX, 110)), '#f4fbff', 0.9)

    # face: a polished mirror plane reflecting the opposite half
    face = ellipse(AX, 27, 8, 11.5)
    with c.clip(face):
        c.fill(rect(AX - 9, 15, 9, 24), Lin(AX - 9, 15, AX, 39, (0, L1), (1, L2)))
        c.fill(rect(AX, 15, 9, 24), Lin(AX, 15, AX + 9, 39, (0, D2), (1, D0)))
        c.stroke(line((AX - 9, 33), (AX + 9, 19)), '#ffffff', 2.4, a=0.8)
        c.stroke(line((AX - 9, 37), (AX + 9, 23)), '#ffffff', 0.9, a=0.6)
    c.stroke(face, INK, 1.3)
    sparkle(c, AX - 4, 20, 3.2, '#ffffff')
