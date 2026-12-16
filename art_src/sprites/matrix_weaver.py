"""Matrix Weaver  -  225 x 215  (ref: matrix_weaver_ref.PNG)
The master enemy reference.  A serene weaver seated against a tree."""
from spritekit import *

ID = 'matrix_weaver'
SIZE = (225, 215)


# ---------------------------------------------------------------- shared parts
def _tree(c, INK, BARK, BARK_D, BARK_L, LEAF=None, LEAF_D=None, glow=None):
    # the long branch sweeping left across the top (drawn first, trunk covers its root)
    br = taper([(196, 30), (172, 31), (150, 27), (128, 30), (106, 34), (86, 35), (66, 30),
                (46, 27), (26, 33), (6, 47)], 12, 2.2)
    body(c, br, BARK, shade=BARK_D, light=BARK_L, sd=(-2, -2), ld=(1, 1), light_a=0.5, line=INK, lw=1.5, grad=False)
    br2 = taper([(182, 44), (156, 37), (128, 36), (100, 39), (74, 38), (48, 34), (18, 41)], 4.4, 1.2)
    body(c, br2, BARK_L, shade=BARK, sd=(-1, -1), line=INK, lw=1.0, grad=False)
    if LEAF:
        import random
        rng = random.Random(7)
        for x in range(10, 184, 7):
            if rng.random() < 0.25:
                continue
            u = (x - 6) / 190.0
            y = 34 + 5 * u - 3 * (1 - u)
            side = rng.choice((-1, 1, 1))
            rot = 30 * side + rng.uniform(-25, 25)
            s_ = rng.uniform(0.75, 1.15)
            lf = ellipse(x + rng.uniform(-2, 2), y + side * 3.5 + 3, 2.3 * s_, 4.8 * s_, rot)
            body(c, lf, LEAF if side > 0 else lighten(LEAF, .12), shade=LEAF_D, sd=(-1, -1), line=INK, lw=0.7, grad=False)
    trunk = smooth([(181, 26), (190, 16), (204, 12), (219.5, 16), (214, 50), (211, 90), (213, 128),
                    (215.5, 158), (219, 176), (221.5, 186), (208, 187), (192, 186), (183, 185),
                    (186, 176), (183, 158), (179, 118), (176.5, 76), (177.5, 42)], t=0.7)
    body(c, trunk, BARK, shade=BARK_D, light=BARK_L, sd=(-5, -4), ld=(2.5, 2.5), light_a=0.4)
    texture(c, trunk, BARK_D, a=0.35, cell=1.8, seed=11, op='soft')
    with c.clip(trunk):
        for x0 in (186, 193, 200, 207, 214):
            c.stroke(curve((x0, 14), (x0 - 3, 60), (x0, 110), (x0 + 4, 150), (x0 + 6, 188)), BARK_D, 0.9, a=0.75)
        knot = ellipse(204, 104, 3.4, 6)
        c.fill(knot, darken(BARK_D, .3))
        c.stroke(ellipse(204, 104, 5.5, 8.5), BARK_D, 1.0)
        if glow:
            with c.glow(2.4, a=0.9, tint=glow):
                c.stroke(curve((197, 22), (193, 70), (197, 120), (203, 186)), lighten(glow, .6), 0.9)
                c.stroke(curve((211, 40), (207, 90), (210, 140)), lighten(glow, .6), 0.7)
    c.stroke(trunk, INK, 1.7)


def _woman(c, P_):
    INK, SKIN, SKIN_D = P_['ink'], P_['skin'], P_['skin_d']
    HC, HD, HL = P_['hair'], P_['hair_d'], P_['hair_l']
    RB, RD, RL, IN, SASH = P_['robe'], P_['robe_d'], P_['robe_l'], P_['inner'], P_['sash']

    # back hair (behind everything of hers)
    HD_Y = 2.5          # head group nudged down to shorten the neck
    back = smooth([(151, 46), (165, 49), (173.5, 58), (176, 74), (177, 96), (180, 118), (182.5, 133),
                   (172, 135), (160, 121), (142, 121), (130, 135), (119.5, 137), (123, 118),
                   (126, 96), (127, 74), (129.5, 58), (137, 49)], t=0.8).move(0, HD_Y)
    body(c, back, HC, shade=HD, sd=(-3, -3), line=INK, lw=1.5, grad=False)

    # robe skirt over the crossed legs
    lap = smooth([(128, 150), (121, 161), (119.5, 174), (126, 183.5), (150, 186.5), (180, 185.5),
                  (200, 180.5), (208.5, 170), (204, 159), (190, 151.5), (165, 148)], t=0.75)
    body(c, lap, RB, shade=RD, light=RL, sd=(-5, -4), ld=(2, 2), light_a=0.7)
    with c.clip(lap):
        for fold in ([(160, 152), (150, 166), (134, 178)], [(166, 154), (176, 168), (196, 176)],
                     [(148, 184), (160, 176), (172, 184)]):
            c.stroke(curve(*fold), RD, 1.0, a=0.9)
    c.stroke(lap, INK, 1.6)
    foot = smooth([(135, 162.5), (140, 159), (147.5, 159.2), (150.5, 162), (146, 164.6), (138.5, 165)], t=0.85)
    body(c, foot, SKIN, shade=SKIN_D, sd=(-1.5, -1.5), line=INK, lw=1.1, grad=False)
    for tx in (147.5, 145.3, 143.2):
        c.fill(circle(tx + 1.5, 160.6 + (147.5 - tx) * 0.25, 1.05), SKIN)
        c.stroke(circle(tx + 1.5, 160.6 + (147.5 - tx) * 0.25, 1.05), INK, 0.5)

    # torso with crossed collar and sash
    torso = smooth([(146, 96), (138.5, 99), (131.5, 104), (128.5, 114), (128.5, 128), (131, 145),
                    (171, 145), (174.5, 128), (174.5, 114), (171, 104), (163, 99), (156.5, 96)], t=0.6)
    body(c, torso, RB, shade=RD, light=RL, sd=(-5, -3), ld=(2, 2), light_a=0.7)
    with c.clip(torso):
        c.fill(poly([(146, 95), (157, 95), (152, 107)]), IN)                      # inner collar
        c.stroke(line((145.5, 96), (157, 122)), INK, 1.2)
        c.stroke(line((157, 96), (149, 113)), INK, 1.0)
        c.stroke(line((146.5, 95.5), (157.5, 119)), IN, 1.6, a=0.9)
        sash = poly([(127, 128), (176, 126.5), (176, 135), (127, 136.5)])
        body(c, sash, SASH, shade=darken(SASH, .3), sd=(-1, -1.5), line=INK, lw=1.1, grad=False)
    c.stroke(torso, INK, 1.6)
    c.fill(ellipse(162, 131.5, 3.6, 2.6), lighten(SASH, .15))
    c.stroke(ellipse(162, 131.5, 3.6, 2.6), INK, 0.9)
    for tail in ([(162, 133), (160, 141), (157, 148)], [(163, 133), (166, 141), (167, 148)]):
        t_ = taper(tail, 3.2, 1.8)
        body(c, t_, SASH, line=INK, lw=0.8, grad=False)

    # neck + face (head group drawn shifted down by HD_Y)
    nk = rrect(146.5, 86, 9.5, 12, 3)
    body(c, nk, SKIN, shade=SKIN_D, sd=(-2, -2), line=INK, lw=1.2, grad=False)
    c.ctx.save()
    c.ctx.translate(0, HD_Y)
    face = smooth([(151, 58), (159.5, 62), (162, 70.5), (161.3, 78), (158, 84.5), (151.6, 88.6),
                   (145, 84.5), (141.6, 78), (140.8, 70.5), (143, 62)], t=0.9)
    body(c, face, SKIN, shade=SKIN_D, sd=(-2.5, -2), line=INK, lw=1.3, grad=False)
    # closed eyes with lashes, blush, nose, lips
    for x0, s in ((142.8, -1), (154.6, 1)):
        c.stroke(curve((x0, 74), (x0 + 3, 75.9), (x0 + 6.2, 74.2)), INK, 1.2)
        c.stroke(line((x0 + (0 if s < 0 else 6.2), 74.1), (x0 + (-1.2 if s < 0 else 7.4), 73.1)), INK, 0.8)
    for bx in (144.5, 158.5):
        c.fill(ellipse(bx, 80, 2.8, 1.4), '#ff9a9a', a=0.45)
    c.fill(circle(151.8, 80.5, 0.6), SKIN_D)
    c.stroke(curve((149.3, 84.3), (151.6, 85.1), (153.9, 84.3)), '#b25d5a', 1.0)

    # bangs: centre part, swept to both sides; side locks over the shoulders
    bangs = smooth([(140.2, 72), (140, 60), (145, 52.5), (151, 50.5), (157.5, 52.5), (162.6, 60),
                    (162.6, 71), (159.5, 62), (154, 57.5), (151.3, 55.5), (148, 57.6), (143, 62)], t=0.75)
    body(c, bangs, HC, shade=HD, light=HL, sd=(-1.5, -1.5), ld=(1, 1), light_a=0.7, line=INK, lw=1.2, grad=False)
    for lock in ([(141, 66), (138, 84), (136, 102), (134, 120)], [(161.6, 66), (165, 84), (167.5, 102), (169, 114)]):
        t_ = taper(lock, 6, 1.4)
        body(c, t_, HC, shade=HD, sd=(-1, -1), line=INK, lw=1.0, grad=False)
    c.stroke(curve((145, 53.5), (151, 51.8), (157, 53.5)), HL, 1.4, a=0.8)          # gloss
    c.ctx.restore()

    # sleeves: one hand raised before the chest, one resting in the lap
    sl = smooth([(131.5, 103), (124.5, 116), (121, 132), (123.5, 146), (136, 148.5), (146, 141),
                 (152.5, 131), (151, 123.5), (141, 125), (134.5, 119)], t=0.7)
    body(c, sl, RB, shade=RD, light=RL, sd=(-3, -3), ld=(1.5, 1.5), light_a=0.7, line=INK, lw=1.4)
    c.stroke(curve((125, 134), (132, 141), (141, 140)), RD, 0.9)
    sr = smooth([(171.5, 103), (179.5, 116), (183, 134), (181.5, 146.5), (170, 151), (158, 151.5),
                 (159.5, 143), (170, 138), (174, 126)], t=0.7)
    body(c, sr, RB, shade=RD, light=RL, sd=(-3, -3), ld=(1.5, 1.5), light_a=0.7, line=INK, lw=1.4)
    c.stroke(curve((180, 133), (175, 142), (166, 146)), RD, 0.9)
    hand_up = smooth([(152, 129), (151.5, 119), (154.5, 111), (157.6, 110.2), (158.6, 117),
                      (160.8, 112.2), (163.4, 113.5), (163.2, 121), (161, 125.5), (158, 129)], t=0.7)
    body(c, hand_up, SKIN, shade=SKIN_D, sd=(-1.2, -1.2), line=INK, lw=1.1, grad=False)
    c.stroke(circle(158.4, 121.5, 1.7), INK, 0.8)                                  # mudra ring
    hand_lap = smooth([(158, 145.5), (151, 143), (145.5, 145), (146.5, 150), (153, 151.5), (158.5, 149.5)], t=0.8)
    body(c, hand_lap, SKIN, shade=SKIN_D, sd=(-1.2, -1.2), line=INK, lw=1.1, grad=False)
    c.stroke(circle(149.5, 146.6, 1.6), INK, 0.8)


def faithful(c):
    INK = '#1e1a22'
    _tree(c, INK, '#7b6655', '#58483c', '#9d8673', LEAF='#5e9b63', LEAF_D='#3e6e45')
    for (x, y, rot) in ((12, 112, 60), (8, 123, 50), (6, 134, 70)):      # the little falling marks
        c.fill(ellipse(x, y, 1.6, 3.4, rot), '#5e9b63')
        c.stroke(ellipse(x, y, 1.6, 3.4, rot), INK, 0.7)
    _woman(c, dict(ink=INK, skin='#f6dcc8', skin_d='#dcb49d', hair='#2f2532', hair_d='#1d1720',
                   hair_l='#6a5a74', robe='#f3f5fb', robe_d='#c5cde3', robe_l='#ffffff',
                   inner='#b9cdf0', sash='#8fb1e3'))


def edited(c):
    INK = '#141432'
    TH, TH_HI = '#5fe6ff', '#effdff'

    # ---- the matrix: a taut grid of luminous thread on a light loom, half woven
    X0, Y0, X1, Y1 = 18, 58, 112, 156
    cols = [X0 + i * 15.67 for i in range(7)]
    rows = [Y0 + j * 16.33 for j in range(7)]
    c.fill(rect(X0, Y0, X1 - X0, Y1 - Y0), Lin(X0, Y0, X1, Y1, (0, alpha('#2b4bb0', 0.22)), (1, alpha('#2b4bb0', 0.05))))

    def done(i, j):
        return (i + j) < 9

    for j, y in enumerate(rows):
        xe = max([cols[i] for i in range(7) if done(i, j)] + [X0])
        with c.glow(1.8, a=0.85, tint=TH):
            c.stroke(line((X0, y), (xe, y)), TH_HI, 0.9)
        if xe < X1:                                       # dangling unwoven end
            c.stroke(curve((xe, y), (xe + 5, y + 3), (xe + 8, y + 9)), TH_HI, 0.7, a=0.7)
    for i, x in enumerate(cols):
        ye = max([rows[j] for j in range(7) if done(i, j)] + [Y0])
        with c.glow(1.8, a=0.85, tint=TH):
            c.stroke(line((x, Y0), (x, ye)), TH_HI, 0.9)
    for j, y in enumerate(rows):
        for i, x in enumerate(cols):
            if done(i, j):
                c.fill(circle(x, y, 1.25), TH_HI)
    for (x0, y0, x1, y1) in ((X0 - 5, Y0 - 7, X0 - 5, Y1 + 5), (X0 - 7, Y0 - 5, X1 + 5, Y0 - 5)):
        with c.glow(2.0, a=0.7, tint=TH):
            c.stroke(line((x0, y0), (x1, y1)), '#d8f6ff', 2.0)
    for (x, y) in ((X0 - 5, Y0 - 5), (X1 + 5, Y0 - 5), (X0 - 5, Y1 + 5)):
        c.fill(circle(x, y, 2.4), '#d8f6ff')
        c.stroke(circle(x, y, 2.4), INK, 0.8)

    _tree(c, INK, '#5b5a78', '#3c3b56', '#7f7ea3', glow=TH)
    # canopy threads spilling from the tree into the loom's top edge
    for k, (yy, w) in enumerate(((24, 1.3), (30, 1.0), (36, 0.8))):
        st = curve((198, 20 + k * 3), (160, yy), (120, yy + 6), (80, yy + 11), (40, yy + 14 + k * 3), (X0 - 5, Y0 - 5))
        with c.glow(2.0, a=0.8, tint=TH):
            c.stroke(st, TH_HI, w)
    # loose threads from the unfinished corner to her raised hand
    for k in range(5):
        st = curve((X1 - 18 - k * 9, Y1 - 52 + k * 13), (132, 116 + k * 2.5), (157.5, 112))
        with c.glow(1.8, a=0.75, tint=TH):
            c.stroke(st, TH_HI, 0.7)

    _woman(c, dict(ink=INK, skin='#f7dfcf', skin_d='#d9b2a0', hair='#1f2547', hair_d='#121633',
                   hair_l='#4f63b8', robe='#f6f8ff', robe_d='#bccbea', robe_l='#ffffff',
                   inner='#7fe3ff', sash='#3fbfe8'))
    with c.glow(3.0, a=0.9, tint=TH):                    # light at the fingertips
        c.fill(circle(157.6, 108.6, 2.0), TH_HI)
