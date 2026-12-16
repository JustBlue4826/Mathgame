"""The Sequent  -  190 x 190  (ref: the_sequent_ref.PNG)"""
from spritekit import *

ID = 'sequent'
SIZE = (190, 190)


def faithful(c):
    INK = '#151628'
    COAT, COAT_D, COAT_L = '#34386e', '#22254d', '#4c529a'
    PANTS, BOOT = '#3d4258', '#3b2c25'
    SKIN = '#e9ecf6'

    # staff + crescent (behind the arm)
    staff = poly([(67.5, 52), (74, 52), (87.5, 181), (80.5, 181.5)])
    body(c, staff, '#9aa3ba', shade='#6c748c', sd=(-2, 0), line=INK, lw=1.5, grad=False)
    c.fill(rrect(79, 179, 11, 4.5, 2), '#6c748c')
    c.stroke(rrect(79, 179, 11, 4.5, 2), INK, 1.2)
    cres = crescent(70, 29, 23.5, 79.5, 29.5, 19)
    body(c, cres, '#f1d27a', shade='#c9a24b', sd=(-3, -3), line=INK, lw=1.6, grad=False)

    # legs & boots
    for x0, x1, bx in ((104, 116, 100), (119, 132, 121)):
        leg = poly([(x0, 96), (x1, 96), (x1 - 1, 156), (x0 + 1, 156)])
        body(c, leg, PANTS, shade=darken(PANTS, .3), sd=(-3, 0), line=INK, lw=1.4, grad=False)
    for bt in (smooth([(101, 154), (114, 154), (114, 172), (113.5, 183), (100, 183.5), (99, 176), (101, 168)], t=0.5),
               smooth([(121, 154), (135, 153), (137, 170), (142, 176), (141.5, 182.5), (126, 182.5), (124, 172)], t=0.5)):
        body(c, bt, BOOT, shade=darken(BOOT, .35), light=lighten(BOOT, .2), sd=(-3, -2), ld=(1.5, 1.5), line=INK, lw=1.5)

    # coat with the split tails
    coat = smooth([(104, 47), (118, 43), (131, 46), (136, 52), (137, 74), (134, 96), (138, 118),
                   (142.5, 147), (136, 140), (130, 126), (128, 106), (121, 97), (117.5, 95),
                   (110, 99), (105, 110), (101, 128), (89, 151), (95, 127), (99, 98),
                   (100, 72), (100, 52)], t=0.55)
    body(c, coat, COAT, shade=COAT_D, light=COAT_L, sd=(-5, -4), ld=(3, 2), light_a=0.45)
    c.stroke(coat, INK, 1.7)
    c.stroke(curve((117.5, 45), (117, 70), (116.5, 95)), INK, 1.1)

    # arm reaching to the staff
    arm = limb([(103, 50), (100, 66), (96, 75), (80, 78)], [10, 9, 8, 7])
    body(c, arm, COAT, shade=COAT_D, sd=(-2, -2.5), line=INK, lw=1.5, grad=False)
    hand = smooth([(80, 72.5), (75, 72), (72, 76), (73, 82), (79, 83.5), (83, 80)], t=0.8)
    body(c, hand, SKIN, line=INK, lw=1.3, grad=False)
    # hanging arm with the open hand
    arm2 = limb([(132, 50), (135, 66), (137, 82), (138, 92)], [10, 9, 8.5, 8])
    body(c, arm2, COAT, shade=COAT_D, sd=(-2.5, -2), line=INK, lw=1.5, grad=False)
    c.fill(rrect(131.5, 90, 13, 4, 1.5), COAT_D)
    hand2 = smooth([(133, 93), (142, 92.5), (142.5, 100), (139, 103.5), (134.5, 103), (132.5, 98)], t=0.7)
    body(c, hand2, SKIN, line=INK, lw=1.2, grad=False)
    for fx in (135.5, 137.8, 140.1):
        c.stroke(line((fx, 98), (fx, 103)), INK, 0.7)

    # hood and the blank face
    hood = smooth([(120, 11), (128, 13), (132.5, 22), (131, 34), (126, 41), (118, 44),
                   (110, 40.5), (108.5, 30), (110.5, 19)], t=0.85)
    body(c, hood, COAT, shade=COAT_D, light=COAT_L, sd=(-3, -3), ld=(2, 2), light_a=0.45)
    c.stroke(hood, INK, 1.6)
    face = ellipse(121.5, 29, 6.8, 8.2, 8)
    c.fill(face, SKIN)
    crescent_fill(c, face, '#c3c8dc', 2, 2, a=0.9)
    c.stroke(face, INK, 1.3)


# ---------------------------------------------------------------- edited
def edited(c):
    INK = '#11122a'
    ROBE, ROBE_D, ROBE_L = '#2f2f6a', '#1b1b45', '#4a4fa2'
    BAND, BAND_HI = '#7fe3ff', '#e9fdff'
    GOLD, GOLD_D = '#ffd479', '#c99a3e'

    # staff + crescent (glowing)
    staff = poly([(57.5, 50), (63.5, 50), (78, 182), (71, 182.5)])
    body(c, staff, '#c2c9de', shade='#7d859e', light='#ffffff', sd=(-2, 0), ld=(1, 0), line=INK, lw=1.4, grad=False)
    c.fill(rrect(69.5, 179.5, 11, 4.5, 2), GOLD_D)
    c.stroke(rrect(69.5, 179.5, 11, 4.5, 2), INK, 1.1)
    cres = crescent(60, 30, 24, 70, 30.5, 19.5)
    with c.glow(4, a=0.7, tint=GOLD):
        body(c, cres, Lin(38, 8, 80, 53, (0, '#fff4c8'), (0.5, GOLD), (1, GOLD_D)), shade=GOLD_D, sd=(-3, -3), grad=False)
    c.stroke(cres, INK, 1.5)
    sparkle(c, 44, 21, 3.4, '#fffbe8')

    # legs & boots (mostly hidden by the robe)
    for bt in (smooth([(94, 158), (107, 158), (107.5, 172), (107, 183), (93, 183.5), (92, 176), (94, 168)], t=0.5),
               smooth([(114, 157), (127, 156.5), (129.5, 171), (134.5, 176.5), (134, 182.5), (118, 182.5), (116.5, 172)], t=0.5)):
        body(c, bt, '#2b2236', shade='#171220', light='#4a3d5c', sd=(-3, -2), ld=(1.5, 1.5), line=INK, lw=1.5)

    # robe of stacked light-bands, stepping upward
    robe = smooth([(97, 46), (112, 41.5), (126, 45), (132, 52), (134, 76), (132, 98), (137, 122),
                   (144, 160), (130, 164), (112, 166), (96, 165), (83, 160), (92, 124),
                   (95, 98), (93, 72), (93, 52)], t=0.55)
    body(c, robe, ROBE, shade=ROBE_D, light=ROBE_L, sd=(-6, -4), ld=(3, 2), light_a=0.4)
    with c.clip(robe):
        # stacked light-bands: each one shorter and higher - a staircase
        for i, (x0, y0) in enumerate(((80, 154), (94, 143), (106, 132), (117, 121), (126, 110))):
            band = rect(x0, y0, 80, 4.2)
            with c.glow(2.2, a=0.85, tint=BAND):
                c.fill(band, Lin(x0, 0, x0 + 40, 0, (0, BAND_HI), (1, BAND)), a=0.9)
            c.fill(rect(x0, y0, 1.6, 4.2 + (154 - y0) + 8), BAND, a=0.35)      # riser
        c.stroke(curve((112.5, 44), (112, 80), (112, 120), (112, 166)), ROBE_D, 1.4, a=0.8)
    c.stroke(robe, INK, 1.8)

    # arm to the staff
    arm = limb([(96, 50), (92, 64), (86, 73), (68, 76)], [11, 9.5, 8.5, 7.5])
    body(c, arm, ROBE, shade=ROBE_D, sd=(-2, -2.5), line=INK, lw=1.5, grad=False)
    hand = smooth([(70, 70.5), (64.5, 70), (61.5, 74), (62.5, 80), (69, 81.5), (72.5, 78)], t=0.8)
    body(c, hand, '#d9def0', shade='#a9b0c8', line=INK, lw=1.2, sd=(-1, -1), grad=False)
    # the other arm raised out over the tokens, palm down
    arm2 = limb([(128, 50), (137, 62), (146, 72), (156, 78)], [11, 10, 9, 8.5])
    body(c, arm2, ROBE, shade=ROBE_D, sd=(-2.5, -2), line=INK, lw=1.5, grad=False)
    hand2 = smooth([(154, 74), (164, 74.5), (169, 79), (165, 83), (155, 83)], t=0.7)
    body(c, hand2, '#d9def0', shade='#a9b0c8', line=INK, lw=1.2, sd=(-1, -1), grad=False)
    # tokens: one, two, three dots ... and the blank one
    toks = [(136, 100), (150, 100), (164, 100), (178, 100)]
    for i, (x, y) in enumerate(toks):
        tk = rrect(x - 5.5, y - 5.5, 11, 11, 2.8)
        with c.glow(2.2, a=0.7, tint=BAND):
            c.fill(tk, Lin(x - 6, y - 6, x + 6, y + 6, (0, '#2d4290'), (1, '#18205a')))
        c.stroke(tk, BAND if i < 3 else BAND_HI, 1.1)
        for k in range(i + 1 if i < 3 else 0):
            c.fill(circle(x + (k - i / 2) * 3.2, y, 1.15), BAND_HI)
    with c.glow(3.2, a=1.0, tint=BAND):
        c.stroke(rrect(toks[3][0] - 5.5, toks[3][1] - 5.5, 11, 11, 2.8), BAND_HI, 1.2)
    for k, x in enumerate((150, 164, 178)):
        c.stroke(curve((x - 6, 92), (x - 7, 88), (x - 8, 92)), BAND, 0.8, a=0.5)

    # hood with a softly glowing void instead of a face
    hood = smooth([(112, 8), (122, 10.5), (127.5, 20), (126.5, 33), (121, 41), (112, 44.5),
                   (102.5, 40.5), (100.5, 29), (103, 16)], t=0.85)
    body(c, hood, ROBE, shade=ROBE_D, light=ROBE_L, sd=(-3, -3), ld=(2, 2), light_a=0.45)
    c.stroke(hood, INK, 1.6)
    face = ellipse(113, 27.5, 7, 8.6, 6)
    c.fill(face, Rad(113, 28, 9, (0, '#e8fbff'), (0.45, '#7fd6ff'), (1, '#1d2a6a')))
    with c.glow(3, a=0.6, tint=BAND):
        c.fill(ellipse(113, 27, 3.5, 4.5, 6), '#ffffff', a=0.7)
    c.stroke(face, INK, 1.2)
