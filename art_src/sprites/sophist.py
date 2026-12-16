"""The Sophist  -  195 x 215  (ref: sophist_ref.PNG)"""
from spritekit import *

ID = 'sophist'
SIZE = (195, 215)


def _figure(c, P_, edited=False):
    INK, SKIN, SKIN_D = P_['ink'], P_['skin'], P_['skin_d']
    HC, HD, HL = P_['hair'], P_['hair_d'], P_['hair_l']
    GW, GD, GL = P_['gown'], P_['gown_d'], P_['gown_l']

    # big wavy hair mass, streaming to the right
    back = smooth([(95, 4), (113, 7), (124, 17), (126.5, 33), (133, 48), (130.5, 64), (138, 80),
                   (135.5, 98), (142, 116), (137, 133), (127, 142), (125, 128), (127.5, 110),
                   (120.5, 92), (122, 75), (114, 60), (84, 59), (76, 67), (69, 80), (61, 90),
                   (63.5, 73), (66, 56), (64.5, 40), (69, 21), (80, 9)], t=0.8)
    body(c, back, HC, shade=HD, light=HL, sd=(-4, -4), ld=(2, 2), light_a=0.5, line=INK, lw=1.5)
    with c.clip(back):
        for st in ([(116, 22), (124, 46), (124, 70), (131, 96), (132, 128)],
                   [(110, 30), (117, 56), (116, 80), (124, 108)],
                   [(76, 24), (70, 46), (68, 66)], [(82, 30), (77, 52), (72, 74)]):
            c.stroke(curve(*st), HD, 1.0, a=0.85)
        c.stroke(curve((120, 30), (127, 50), (126, 70)), HL, 1.2, a=0.6)

    # the staff, held upright in the raised hand
    staff = taper([(126, 90), (134, 52), (150.5, 2.5)], 2.6, 2.2)
    body(c, staff, P_['staff'], shade=darken(P_['staff'], .3), line=INK, lw=1.1, sd=(-1, 0), grad=False)

    # gown: fitted bodice, S-curve skirt flaring to the hem
    gown = smooth([(84, 47), (81, 60), (84.5, 76), (87, 89), (80, 112), (70, 138), (60, 162),
                   (52, 184), (47.5, 199), (56, 205), (80, 207), (102, 205), (119.5, 199.5),
                   (115, 178), (110.5, 150), (106, 118), (106.5, 92), (110.5, 74), (112.5, 56), (110, 46.5)], t=0.72)
    body(c, gown, Lin(70, 40, 120, 210, (0, GL), (0.4, GW), (1, GD)), shade=GD, light=GL,
         sd=(-7, -5), ld=(3, 3), light_a=0.55)
    with c.clip(gown):
        for fold in ([(96, 96), (88, 140), (74, 196)], [(102, 100), (100, 150), (106, 200)],
                     [(90, 94), (74, 144), (60, 194)], [(98, 104), (93, 150), (90, 204)]):
            c.stroke(curve(*fold), GD, 1.1, a=0.85)
        sash = curve((84, 87), (96, 91), (108, 87))
        c.stroke(sash, P_.get('trim', GD), 3.0)
        c.stroke(sash.move(0, 1.6), INK, 0.6, a=0.5)
        if edited:
            c.stroke(curve((84, 48), (88, 64), (97, 72), (108, 66), (111, 50)), P_['trim'], 2.2)
            c.stroke(curve((50, 197), (80, 202), (118, 196)), P_['trim'], 2.0)
    c.stroke(gown, INK, 1.7)
    # feet at the hem
    for (x, y, r) in ((66, 203, -20), (79, 205, -5)):
        ft = ellipse(x, y, 5.5, 2.6, r)
        body(c, ft, SKIN, shade=SKIN_D, line=INK, lw=1.0, grad=False)

    if edited:     # the deep blue mantle across the shoulders, streaming behind
        mantle = smooth([(110, 46), (122, 52), (132, 70), (138, 100), (142, 130), (136, 160),
                         (128, 150), (124, 120), (118, 92), (112, 70), (100, 62), (86, 60),
                         (80, 52), (90, 46)], t=0.75)
        body(c, mantle, P_['mantle'], shade=P_['mantle_d'], light=P_['mantle_l'],
             sd=(-4, -4), ld=(2, 2), light_a=0.5, line=INK, lw=1.5)
        with c.clip(mantle):
            c.stroke(curve((114, 60), (126, 96), (132, 140)), P_['mantle_d'], 1.0)
            c.stroke(curve((118, 52), (132, 74), (138, 104), (140, 128)), P_['trim'], 1.6)

    # arm 1: raised with the open hand by the shoulder
    a1 = limb([(85, 52), (75, 62), (66.5, 74), (68, 62), (71.5, 52)], [8, 7, 6.2, 5.6, 5.2])
    body(c, a1, GW if not edited else P_['sleeve'], shade=GD, line=INK, lw=1.4, sd=(-2, -2), grad=False)
    h1 = smooth([(70, 53), (67.5, 45), (69, 40), (72, 41), (73, 37), (76, 38), (77, 44), (79, 47), (76, 53)], t=0.75)
    body(c, h1, SKIN, shade=SKIN_D, line=INK, lw=1.1, sd=(-1, -1), grad=False)
    # arm 2: elbow down, forearm up to the staff
    a2 = limb([(109, 52), (117, 68), (122, 82), (127.5, 69), (132, 58)], [8, 7.5, 6.6, 6, 5.6])
    body(c, a2, GW if not edited else P_['sleeve'], shade=GD, line=INK, lw=1.4, sd=(-2, -2), grad=False)
    h2 = smooth([(129, 61), (130, 53), (134.5, 49), (138.5, 52), (138, 59), (134, 62)], t=0.8)
    body(c, h2, SKIN, shade=SKIN_D, line=INK, lw=1.1, sd=(-1, -1), grad=False)

    # neck + face
    nk = rrect(92, 38, 9, 12, 3)
    body(c, nk, SKIN, shade=SKIN_D, line=INK, lw=1.2, sd=(-2, -2), grad=False)
    face = smooth([(96, 16), (104.5, 19.5), (106.5, 28), (105, 36), (99.5, 42.5), (93.5, 41),
                   (88.5, 35), (87, 27), (89.5, 19.5)], t=0.9)
    body(c, face, SKIN, shade=SKIN_D, sd=(-2.5, -2), line=INK, lw=1.3, grad=False)
    E = P_['eye']
    if edited:   # half-lidded, one brow up: charming and smug
        for (x, y, lid) in ((91.5, 28.5, 0.5), (102, 28, 0.35)):
            c.fill(ellipse(x, y, 2.6, 2.0), '#ffffff')
            c.fill(circle(x - 0.4, y + 0.2, 1.5), E)
            c.fill(circle(x - 0.9, y - 0.4, 0.5), '#ffffff')
            c.fill(rect(x - 3, y - 2.4, 6, 2.2 * lid + 0.6), SKIN)
            c.stroke(curve((x - 3, y - 2 + lid * 2), (x, y - 2.6 + lid * 2), (x + 3, y - 1.8 + lid * 2)), INK, 1.1)
        c.stroke(curve((88.5, 24.5), (91.5, 23.5), (94.5, 24.3)), HD, 1.0)
        c.stroke(curve((99, 22.5), (102, 21.2), (105, 22.4)), HD, 1.0)
        c.stroke(curve((94.5, 37.5), (97.5, 38.6), (101, 36.6)), '#b2525a', 1.1)
    else:
        for (x, y) in ((91.5, 28.5), (102, 28)):
            c.fill(ellipse(x, y, 2.4, 2.1), '#ffffff')
            c.fill(circle(x - 0.3, y + 0.2, 1.4), E)
            c.stroke(curve((x - 2.8, y - 1.6), (x, y - 2.6), (x + 2.8, y - 1.6)), INK, 1.0)
        c.stroke(curve((95.5, 38), (97.5, 38.6), (99.5, 38)), '#b2525a', 1.0)
    c.fill(circle(97.2, 33.5, 0.55), SKIN_D)
    for bx in (90.5, 103.5):
        c.fill(ellipse(bx, 33.5, 2.4, 1.2), '#ff9a9a', a=0.35)
    # front hair: soft bangs + locks
    bangs = smooth([(87, 30), (86.5, 19), (92, 11), (101, 10), (107.5, 16), (107.5, 28), (103, 18.5), (96.5, 16), (91.5, 19)], t=0.75)
    body(c, bangs, HC, shade=HD, light=HL, sd=(-1.5, -1.5), ld=(1, 1), light_a=0.6, line=INK, lw=1.2, grad=False)
    for lock in ([(87, 26), (82, 40), (80, 56), (76, 70)], [(107, 25), (111, 40), (113, 54)]):
        t_ = taper(lock, 5, 1.2)
        body(c, t_, HC, shade=HD, line=INK, lw=1.0, grad=False)


def faithful(c):
    _figure(c, dict(ink='#1d1a26', skin='#f6dccb', skin_d='#dbb39f', hair='#6b3a2a', hair_d='#4a2519',
                    hair_l='#9a5c45', gown='#2e4592', gown_d='#1e2f68', gown_l='#4562b8',
                    staff='#c3c9d9', eye='#3a6aa8', trim='#5b77c9'))


def edited(c):
    INK = '#161830'
    P_ = dict(ink=INK, skin='#f7dfcf', skin_d='#d9b19e', hair='#7a3e2c', hair_d='#52261a',
              hair_l='#b8704f', gown='#e9ecfa', gown_d='#b8c0dd', gown_l='#ffffff',
              mantle='#253a8f', mantle_d='#16245e', mantle_l='#3c58c0', sleeve='#e9ecfa',
              trim='#f2c86a', staff='#e7d2a0', eye='#2b5fb0')

    # floating shapes - two of them subtly mismatched
    shapes = [('tri', 30, 70, 11, 0), ('tri', 30, 98, 11, 6), ('sq', 156, 92, 8, 0),
              ('circ', 160, 128, 7.5, 0), ('sq', 40, 132, 8, 4)]
    for kind, x, y, r, tw in shapes:
        if kind == 'tri':
            p = regular(x, y, r, 3, -90 + tw)
        elif kind == 'sq':
            p = regular(x, y, r, 4, 45 + tw)
        else:
            p = circle(x, y, r)
        with c.glow(2.4, a=0.8, tint='#9fd8ff'):
            c.fill(p, Lin(x - r, y - r, x + r, y + r, (0, alpha('#e9f6ff', 0.85)), (1, alpha('#8fc6ff', 0.7))))
        c.stroke(p, '#2b4c9a', 1.3)
    c.stroke(regular(30, 98, 11, 3, -90), '#ff9ccf', 0.9, a=0.7, dash=[2, 2])   # the tell: it doesn't line up

    _figure(c, P_, edited=True)
    with c.glow(3.2, a=1.0, tint='#ffe08a'):                 # the point of the argument
        c.fill(star(150, 6.5, 4.5, 1.6, 4), '#fff6d8')
