"""Golem X  -  210 x 210  (ref: golem_x_ref.PNG)"""
from spritekit import *
import glyphs as G

ID = 'golem_x'
SIZE = (210, 210)

TORSO = [(60, 42), (88, 31), (124, 27), (152, 38), (143, 66), (143.5, 100), (142, 129),
         (110, 134.5), (75, 137.5), (64, 110), (61, 74)]
LARM = [(58, 40), (44, 58), (36, 80), (35, 100), (38, 112), (48, 126), (60, 136), (70, 138.5),
        (78, 132), (77, 120), (69, 110), (62, 104), (60, 80), (63, 62)]
RARM = [(150, 36), (165, 48), (173, 66), (175, 90), (173, 106), (166, 122), (157, 133),
        (148, 134.5), (142, 128), (142, 118), (148, 106), (150, 90), (146, 72), (140, 58)]


def faithful(c):
    INK = '#17181f'
    ST, ST_D, ST_L = '#a3a8b6', '#727786', '#c9cdd8'
    STRAP, STRAP_D = '#80522f', '#5a3820'

    # legs + boots
    ll = poly([(75, 135), (109.5, 134), (110, 203.5), (74.5, 204)])
    rl = poly([(110, 133), (150, 131), (152.5, 203.5), (115, 203.5), (124, 172), (113, 140)])
    for lg in (ll, rl):
        body(c, lg, ST, shade=ST_D, sd=(-4, -2), grad=False)
        with c.clip(lg):
            c.fill(rect(60, 173, 100, 40), ST_D, a=0.55)
        c.stroke(lg, INK, 1.7)
    c.stroke(line((74.5, 173.5), (110, 173)), INK, 1.4)
    c.stroke(line((124, 172.5), (152, 171.5)), INK, 1.4)

    torso = smooth(TORSO, t=0.6)
    body(c, torso, ST, shade=ST_D, light=ST_L, sd=(-6, -5), ld=(3, 3), light_a=0.5)
    c.stroke(torso, INK, 1.8)
    c.stroke(curve((75, 137.5), (110, 134.5), (142, 129.5)), INK, 1.4)

    # harness straps + the chest plate
    for strap in (poly([(58, 41.5), (66, 36.5), (98.5, 72.5), (97, 82)]),
                  poly([(131, 25.5), (140, 28.5), (118, 75), (110, 73)]),
                  poly([(98, 84), (99, 92), (72.5, 114.5), (68, 104)]),
                  poly([(117, 82), (143, 90.5), (144, 104), (117, 90.5)])):
        body(c, strap, STRAP, shade=STRAP_D, sd=(-1.5, -1.5), line=INK, lw=1.4, grad=False)
    plate = poly([(97.5, 72.5), (116.5, 71.5), (117, 89.5), (98.5, 90.5)])
    body(c, plate, '#c9cdd8', shade='#8f94a3', sd=(-2, -2), line=INK, lw=1.5, grad=False)
    G.draw(c, 'x', 107, 81.2, 9, INK, 1.3)

    for arm in (smooth(LARM, t=0.7), smooth(RARM, t=0.7)):
        body(c, arm, ST, shade=ST_D, light=ST_L, sd=(-5, -4), ld=(2.5, 2.5), light_a=0.45)
        c.stroke(arm, INK, 1.8)

    head = ellipse(106, 28.5, 15.5, 22)
    body(c, head, ST, shade=ST_D, light=ST_L, sd=(-3.5, -3), ld=(2, 2), light_a=0.5)
    c.stroke(head, INK, 1.7)
    c.stroke(line((98.5, 12), (112, 49.5)), INK, 1.4)
    c.stroke(line((114, 8.5), (99, 49)), INK, 1.4)


# ---------------------------------------------------------------- edited
def edited(c):
    INK = '#121624'
    ST, ST_D, ST_DD, ST_L = '#9aa1b3', '#6a7186', '#474d60', '#cfd4e2'
    BRZ, BRZ_D, BRZ_L = '#b07a3e', '#7a4f24', '#e3ad6a'
    CY, CY_HI = '#3fe0ff', '#e6fdff'

    def stone(path, sd=(-6, -5), seed=1):
        body(c, path, ST, shade=ST_D, light=ST_L, sd=sd, ld=(3, 3), light_a=0.5, shade_a=0.9)
        texture(c, path, '#2a2f40', a=0.35, cell=2.6, seed=seed, op='soft', speck=0.5)

    def seam(*pts, w=1.3):
        with c.glow(2.4, a=0.95, tint=CY):
            c.stroke(line(*pts), CY_HI, w)

    # ---- short, blocky legs
    for k, lg in enumerate((poly([(78, 134), (108, 133), (108.5, 196), (76, 197)]),
                            poly([(112, 133), (143, 131), (145, 196), (113, 196)]))):
        stone(lg, sd=(-5, -2), seed=10 + k)
        c.stroke(lg, INK, 1.8)
    for (x0, x1) in ((74, 111), (110, 148)):                        # stone boots
        bt = rrect(x0, 174, x1 - x0, 25, 4)
        body(c, bt, ST_D, shade=ST_DD, light=ST, sd=(-4, -3), ld=(2, 2), light_a=0.6)
        c.stroke(bt, INK, 1.7)
        seam((x0 + 3, 180), (x1 - 3, 180), w=1.0)
    seam((92, 140), (92, 170))
    seam((128, 140), (128, 170))

    # ---- torso block
    torso = smooth([(60, 44), (88, 33), (124, 29), (152, 40), (145, 68), (146, 100), (143, 130),
                    (110, 136), (76, 138), (65, 110), (62, 76)], t=0.55)
    stone(torso, seed=3)
    with c.clip(torso):
        seam((62, 112), (90, 116), (120, 114), (146, 108))
        seam((70, 60), (82, 66))
        seam((132, 58), (146, 54))
    c.stroke(torso, INK, 1.9)

    # chest cavity framing the floating slab
    cav = rrect(89, 60, 36, 40, 5)
    c.fill(cav, Rad(107, 80, 26, (0, '#123a5a'), (1, '#05101f')))
    with c.clip(cav):
        with c.blurred(6, a=0.9):
            c.fill(ellipse(107, 80, 14, 16), CY)
    c.stroke(cav, INK, 1.8)
    slab = poly([(97, 66), (116, 64.5), (117.5, 93), (98.5, 94.5)])
    body(c, slab, '#b9bfce', shade='#7d8498', light='#e3e7f0', sd=(-2.5, -2.5), ld=(1.5, 1.5), line=INK, lw=1.4)
    texture(c, slab, '#2a2f40', a=0.3, cell=2.0, seed=8, op='soft')
    G.draw(c, 'times', 107.3, 79.5, 14, '#0c2236', 4.6)
    with c.glow(2.8, a=1.0, tint=CY):
        G.draw(c, 'times', 107.3, 79.5, 14, CY_HI, 2.0)

    # bronze bands with rivets (the harness)
    for band in (poly([(60, 44), (69, 38.5), (91, 61), (88, 68)]),
                 poly([(131, 28.5), (141, 31), (126, 61), (119, 59)]),
                 poly([(89, 92), (91, 99), (73, 116), (68, 108)]),
                 poly([(125, 88), (145, 96), (146, 107), (125, 96)])):
        body(c, band, BRZ, shade=BRZ_D, light=BRZ_L, sd=(-1.5, -1.5), ld=(1, 1), line=INK, lw=1.4, grad=False)
    for (rx, ry) in ((66, 46), (80, 56), (135, 36), (129, 50), (84, 102), (75, 110), (131, 94), (141, 99)):
        c.fill(circle(rx, ry, 1.5), BRZ_L)
        c.stroke(circle(rx, ry, 1.5), INK, 0.7)

    # ---- huge arms with blocky fists
    for k, (arm, fist) in enumerate((
            (smooth([(58, 42), (44, 58), (37, 80), (37, 100), (44, 112), (62, 112), (66, 100), (61, 78), (64, 62)], t=0.6),
             rrect(36, 106, 42, 34, 8)),
            (smooth([(152, 38), (166, 50), (173, 68), (174, 92), (168, 108), (149, 108), (146, 96), (148, 78), (141, 60)], t=0.6),
             rrect(140, 102, 40, 34, 8)))):
        stone(arm, seed=20 + k)
        with c.clip(arm):
            seam((40, 84) if k == 0 else (148, 82), (60, 86) if k == 0 else (170, 80))
        c.stroke(arm, INK, 1.9)
        stone(fist, sd=(-5, -4), seed=30 + k)
        x0, y0, x1, y1 = fist.bbox()
        for t in (0.33, 0.66):                                     # knuckle grooves
            c.stroke(line((lerp(x0, x1, t), y0 + 3), (lerp(x0, x1, t), y0 + 12)), ST_DD, 1.2)
        c.stroke(fist, INK, 1.9)

    # ---- head: stone block with the glowing X visor
    head = rrect(91, 6, 31, 44, 9)
    stone(head, sd=(-4, -3), seed=5)
    c.stroke(head, INK, 1.8)
    vis = P().M(97, 14).L(116, 42).M(116, 14).L(97, 42)
    c.stroke(vis, '#0a1a2a', 6.0, cap='round')
    with c.glow(3.0, a=1.0, tint=CY):
        c.stroke(vis, CY_HI, 2.4, cap='round')
