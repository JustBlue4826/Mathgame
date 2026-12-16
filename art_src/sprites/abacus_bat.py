"""Abacus Bat  -  180 x 150  (ref: abacus_bat_ref.PNG)"""
from spritekit import *

ID = 'abacus_bat'
SIZE = (180, 150)


# ---------------------------------------------------------------- faithful
def faithful(c):
    INK = '#24170f'
    FUR, FUR_D = '#8f6c57', '#6b4c3b'
    MEM, MEM_D = '#efe2c9', '#d9c6a4'
    WOOD = '#5c3a22'

    # --- left wing (narrow, pointing left)
    lw = smooth([(55, 70.5), (40, 74), (24, 79), (7, 86.5), (21, 91.5), (37, 92.5), (54, 94)], t=0.5)
    body(c, lw, MEM, shade=MEM_D, sd=(3, -3), line=None, grad=False)
    with c.clip(lw):
        for spine in ([(54, 82), (32, 85), (12, 88)],):
            c.stroke(curve(*spine), WOOD, 1.2)
        for x0, x1 in ((20, 24), (32, 36), (42, 46), (51, 53)):
            c.stroke(curve((x0, 70), (x0 + 1.5, 82), (x1, 96)), WOOD, 1.2)
    c.stroke(lw, INK, 1.7)
    c.stroke(curve((53, 72.5), (35, 77), (10, 87)), INK, 1.0)          # doubled leading edge
    for tip in ((42, 66.5), (47, 63.5), (44, 64)):
        c.stroke(line((50.5, 70.5), tip), INK, 1.4)                       # claw

    # --- right wing (broad, angled up-right)
    rw = smooth([(99, 87), (112, 78), (128, 67.5), (146, 70.5), (160, 74.5), (172.5, 81),
                 (166, 91), (160, 100), (146, 97), (130, 95), (112, 92)], t=0.45)
    body(c, rw, MEM, shade=MEM_D, sd=(3, -3), grad=False)
    with c.clip(rw):
        c.stroke(curve((112, 79), (140, 76), (171, 83)), WOOD, 1.2)
        c.stroke(curve((114, 87), (140, 85), (166, 91)), WOOD, 1.2)
        for x in (133, 147, 159):
            c.stroke(curve((x, 66), (x - 0.5, 82), (x - 3, 101)), WOOD, 1.2)
    c.stroke(rw, INK, 1.7)
    c.stroke(curve((101, 84.5), (115, 75), (128, 66.5), (150, 71), (171, 80)), INK, 1.0)
    for tip in ((126.5, 59.5), (134.5, 61.5), (130.5, 60)):
        c.stroke(line((128, 66), tip), INK, 1.4)

    # --- body (loaf under the right side of the head)
    bd = smooth([(57, 92), (61, 103.5), (70, 107), (86, 106.5), (103, 102.5), (117, 97.5),
                 (122, 93), (116, 88.5), (104, 86.5), (90, 88)], t=0.8)
    body(c, bd, FUR, shade=FUR_D, line=INK, lw=1.8, sd=(-3, -3), grad=False)

    # --- head with the two long ears
    hd = smooth([(56.5, 88), (55.5, 70), (56, 52), (59, 44.5), (64, 41.5), (69.5, 43.5), (72.5, 51),
                 (74.5, 62), (76, 73.5), (78.3, 74.8), (80.6, 73), (83, 60), (86, 47.5),
                 (89.5, 42.8), (94, 43.2), (98, 49), (99.6, 60), (99.2, 75), (97, 86),
                 (91, 94), (80, 98.6), (68, 97.2), (60, 93)], t=0.75)
    body(c, hd, FUR, shade=FUR_D, line=None, sd=(-3.5, -3), grad=False)
    for ear in ([(61, 48), (64.5, 44.5), (68, 47), (71, 62), (68, 70), (63, 66), (60.5, 56)],
                [(86.5, 61), (89, 47.5), (92.5, 46), (95.5, 51), (96, 63), (92, 70), (88, 69)]):
        c.fill(smooth(ear, t=0.8), '#d9a19a', a=0.85)
    c.stroke(hd, INK, 1.8)
    for (x, y, r) in ((67.6, 82, 3.1), (85, 81.6, 3.4)):
        c.fill(circle(x, y, r), '#ffffff')
        c.stroke(circle(x, y, r), INK, 1.3)
    c.stroke(line((73.6, 92.6), (76.6, 89), (79.6, 92.2)), INK, 1.3, join='miter')


# ---------------------------------------------------------------- edited
WOOD_L, WOOD, WOOD_D, WOOD_DD = '#d99a5b', '#a8642f', '#6e3a19', '#3f200c'
LINE = '#2a170c'
MEMB = '#3a2346'
BEAD, BEAD_HI = '#38e4ff', '#d9fbff'


def _wing(c, side):
    """side = -1 left, +1 right.  Drawn for the left and mirrored by path math
    (lighting stays upper-left)."""
    def X(x):            # mirror around the body axis x=90
        return x if side < 0 else 180 - x

    def pts(seq):
        return [(X(x), y) for x, y in seq]

    shoulder = (73, 90)
    wrist = (38, 58)
    tip = (6, 44)
    fingers = [(9, 78), (24, 96), (46, 104)]
    # membrane: scalloped trailing edge between finger tips
    mem = P().M(*pts([shoulder])[0]).L(*pts([wrist])[0]).L(*pts([tip])[0])
    prev = tip
    for f in fingers + [(66, 104)]:
        mx, my = (prev[0] + f[0]) / 2, (prev[1] + f[1]) / 2
        q = (X(mx + 5), my - 6)              # scallop bulges into the wing
        mem.Q(q[0], q[1], X(f[0]), f[1])
        prev = f
    mem.L(*pts([shoulder])[0]).Z()

    c.fill(mem, Lin(X(10), 45, X(70), 105, (0, alpha('#5b3b70', 0.92)), (1, alpha(MEMB, 0.95))))
    with c.clip(mem):
        crescent_fill(c, mem, '#24132e', 3 * (-side), -4, a=0.6, soft=2)
        # abacus rods (brass) arcing across the membrane, strung with beads
        rods = [
            [(64, 70), (42, 74), (22, 72)],
            [(66, 82), (44, 88), (20, 86)],
            [(68, 94), (48, 99), (30, 98)],
        ]
        for i, r in enumerate(rods):
            rp = curve(*pts(r))
            c.stroke(rp, '#7a5a2c', 1.6)
            c.stroke(rp, '#e8c071', 0.7)
            beads = dots_along(rp, 6.2)
            for j, (bx, by) in enumerate(beads[1:-1]):
                if (j + i) % 3 == 2:
                    continue          # gaps - beads slid to one side
                with c.glow(2.2, a=0.75, tint=BEAD):
                    c.fill(ellipse(bx, by, 2.5, 2.1), Rad(bx - 0.8, by - 0.8, 2.6, (0, BEAD_HI), (0.55, BEAD), (1, '#1394c7')))
    c.stroke(mem, LINE, 1.7)

    # wooden spars: arm + fingers
    arm = taper(pts([shoulder, (56, 72), wrist]), 6.5, 4.2)
    body(c, arm, WOOD, shade=WOOD_D, light=WOOD_L, line=LINE, lw=1.4, sd=(-1.5, -1.5), ld=(1, 1), grad=False)
    for f in [tip] + fingers:
        sp = taper(pts([wrist, ((wrist[0] + f[0]) / 2 + 2, (wrist[1] + f[1]) / 2 - 1), f]), 3.6, 1.6)
        body(c, sp, WOOD, shade=WOOD_D, line=LINE, lw=1.1, sd=(-1, -1), grad=False)
    # wrist knuckle + claw
    wx, wy = X(wrist[0]), wrist[1]
    body(c, circle(wx, wy, 3.6), WOOD_L, shade=WOOD_D, line=LINE, lw=1.2, sd=(-1, -1), grad=False)
    b1, k1, tp, k2, b2 = pts([(wrist[0] - 2.5, wrist[1] - 1.5), (wrist[0] - 3, wrist[1] - 8),
                               (wrist[0] - 7, wrist[1] - 12), (wrist[0] - 0.5, wrist[1] - 7),
                               (wrist[0] + 2, wrist[1] - 2.5)])
    claw = P().M(*b1).Q(k1[0], k1[1], *tp).Q(k2[0], k2[1], *b2).Z()
    c.fill(claw, '#f1e6d2')
    c.stroke(claw, LINE, 1.0)


def edited(c):
    _wing(c, -1)
    _wing(c, +1)

    # little body: a wooden abacus frame with a rod of beads
    bd = smooth([(76, 98), (90, 95), (104, 98), (106, 112), (98, 122), (82, 122), (74, 112)], t=0.9)
    body(c, bd, WOOD, shade=WOOD_D, light=WOOD_L, line=LINE, lw=1.6, sd=(-3, -3), ld=(2, 2))
    with c.clip(bd):
        c.stroke(line((74, 110), (106, 110)), '#e8c071', 0.9)
        for i, bx in enumerate((80, 85, 95)):
            with c.glow(1.8, a=0.7, tint=BEAD):
                c.fill(ellipse(bx, 110, 2.6, 2.2), Rad(bx - .8, 109.2, 2.6, (0, BEAD_HI), (0.6, BEAD), (1, '#1394c7')))
    for fx in (84, 96):                       # tiny feet
        c.stroke(line((fx, 121), (fx - 1.5, 126)), LINE, 1.6)
        c.stroke(line((fx, 121), (fx + 1.5, 126)), LINE, 1.6)

    # head: polished wooden block with two long ears
    hd = smooth([(65, 92), (62, 78), (63, 63), (66, 50), (68.5, 36), (73, 28), (79, 29.5),
                 (82, 39), (84, 52), (87, 57.5), (90, 58), (93, 57.5), (96, 52), (98, 39),
                 (101, 29.5), (107, 28), (111.5, 36), (114, 50), (117, 63), (118, 78),
                 (115, 92), (104, 99.5), (90, 101), (76, 99.5)], t=0.8)
    body(c, hd, Lin(60, 25, 120, 100, (0, WOOD_L), (0.5, WOOD), (1, WOOD_D)),
         shade=WOOD_D, light='#f6c48c', sd=(-5, -4), ld=(3, 3), shade_a=0.9, light_a=0.7)
    texture(c, hd, '#3b200e', a=0.35, cell=2.2, seed=3, op='soft')
    with c.clip(hd):                          # grain
        for k, (y0, amp) in enumerate(((62, 2.5), (67, 3), (84, 2.5), (90, 3.5), (96, 2))):
            c.stroke(curve((60, y0), (75, y0 - amp), (90, y0 + amp * .6), (106, y0 - amp), (120, y0)), WOOD_DD, 0.7, a=0.4)
        c.stroke(curve((66, 46), (70, 60), (69, 80)), WOOD_DD, 0.6, a=0.35)
        c.stroke(curve((114, 46), (110, 60), (111, 80)), WOOD_DD, 0.6, a=0.35)
        # carved ear recesses
        for e in ([(71, 38), (74.5, 32.5), (78.5, 36), (80.5, 50), (77.5, 56), (73, 53), (70.5, 45)],):
            for s in (-1, 1):
                ee = [(x if s < 0 else 180 - x, y) for x, y in e]
                ep = smooth(ee, t=0.85)
                c.fill(ep, Lin(70, 30, 80, 55, (0, '#6e3d1d'), (1, '#4a2611')))
                crescent_fill(c, ep, '#e8a066', -1.2, -1.2, a=0.6)
    c.stroke(hd, LINE, 2.0)
    spec(c, 70, 64, 4.5, 1.8, rot=-70, a=0.55)
    spec(c, 104, 35, 3, 1.2, rot=-60, a=0.4)

    # bead eyes (glowing), looking a touch left
    for ex in (78, 102):
        c.fill(circle(ex, 73, 8.2), '#2a170c')
        with c.glow(3.0, a=0.85, tint=BEAD):
            c.fill(circle(ex - 1, 73, 6.4), Rad(ex - 3, 70.5, 7, (0, '#f2feff'), (0.35, '#7ff0ff'), (0.8, BEAD), (1, '#0e86bd')))
        c.fill(circle(ex - 2.2, 72.3, 2.6), '#0b2e4a')
        c.fill(circle(ex - 3.6, 70.4, 1.5), '#ffffff')
    # mouth with a tiny fang
    c.stroke(line((85.5, 89), (89.5, 85.5), (93.5, 89)), LINE, 1.7)
    c.fill(poly([(88.2, 87.2), (90.4, 87.4), (89.2, 90.6)]), '#fff6e8')
    for bx in (70, 110):
        c.fill(ellipse(bx, 86, 5, 2.2), '#ff8a78', a=0.35)
