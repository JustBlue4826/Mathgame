"""Sand Eagle of Energy  -  235 x 195  (ref: sand_eagle_ref.jpe - a photo of a perched eagle)"""
import random
from spritekit import *

ID = 'sand_eagle'
SIZE = (235, 195)

LOG = [(5, 170), (40, 165.5), (90, 167.5), (140, 164.5), (190, 166.5), (227, 168.5), (229.5, 177),
       (200, 182.5), (150, 186), (100, 184.5), (50, 186.5), (7, 182)]
TAIL = [(150, 122), (170, 127), (198, 143), (223, 161), (213, 166.5), (186, 159), (158, 146), (145, 138)]
BODY = [(80, 75), (77, 95), (84, 120), (100, 140), (120, 148), (140, 141), (160, 128), (175, 110),
        (173, 85), (152, 66), (116, 62), (95, 65)]
WING = [(104, 70), (140, 65.5), (166, 76), (186, 100), (200, 129), (206, 153), (186, 146),
        (160, 133), (135, 119), (112, 101), (99, 84)]
HEAD = [(48, 52), (57, 38.5), (75, 32), (92, 35.5), (100.5, 48), (101, 62), (93, 76), (81, 80),
        (70, 72.5), (60, 66.5), (52, 62)]
BEAK_UP = [(57, 47.5), (46, 49.5), (38.5, 56), (36, 63.5), (40.5, 61), (47, 58.5), (57, 59)]
BEAK_LO = [(46, 59), (50, 63), (57, 63.5), (57, 59)]


def _feathers(c, path, rows, col, a=0.8, w=0.9):
    with c.clip(path):
        for (y0, x0, x1, step, r) in rows:
            x = x0
            while x < x1:
                c.stroke(P().arc(x, y0 + (x - x0) * 0.35, r, r * 0.8, 20, 160, connect=False), col, w, a=a)
                x += step


def _legs(c, ink, leg, talon, thigh, thigh_d):
    for (x0, y0, x1, y1) in ((108, 138, 101, 165), (126, 144, 128, 166)):
        lg = limb([(x0, y0), ((x0 + x1) / 2, (y0 + y1) / 2), (x1, y1)], [7, 5.5, 5])
        body(c, lg, leg, shade=darken(leg, .25), line=ink, lw=1.2, grad=False)
        for k in (-6, -1.5, 3):
            cl = curve((x1 + k * 0.6, y1 - 1), (x1 + k - 1.5, y1 + 2.5), (x1 + k - 2.6, y1 + 5.5))
            c.stroke(cl, talon, 2.0)
    # feathered thighs ("trousers") with a ragged hem
    for (x, y) in ((110, 133), (128, 138)):
        th = smooth([(x - 9, y - 8), (x + 6, y - 9), (x + 9, y), (x + 6, y + 7), (x + 3, y + 5),
                     (x, y + 9), (x - 3, y + 5), (x - 6, y + 8), (x - 9, y + 2)], t=0.6)
        body(c, th, thigh, shade=thigh_d, line=ink, lw=1.1, sd=(-2, -2), grad=False)


def faithful(c):
    INK = '#1c140f'
    BR, BR_D, BR_L = '#4a3426', '#2c1e16', '#6f5442'
    WH, WH_D = '#f7f5ef', '#cfcac0'
    YE = '#f0a830'

    log = smooth(LOG, t=0.6)
    body(c, log, '#d9d4cb', shade='#a8a196', light='#f2efe9', sd=(-3, -4), ld=(1.5, 1.5), line=INK, lw=1.5)
    with c.clip(log):
        for seg in ([(20, 175), (45, 173), (70, 176)], [(110, 177), (135, 173), (160, 176)], [(175, 179), (200, 175), (222, 177)]):
            c.stroke(curve(*seg), '#a8a196', 1.0)
    tail = smooth(TAIL, t=0.5)
    body(c, tail, WH, shade=WH_D, sd=(-2, -3), line=INK, lw=1.4, grad=False)
    with c.clip(tail):
        for k in range(5):
            c.stroke(line((150 + k * 4, 126 + k * 3), (212 - k * 3, 160 + k * 1.2)), WH_D, 0.8)
    bd = smooth(BODY, t=0.7)
    body(c, bd, BR, shade=BR_D, light=BR_L, sd=(-5, -5), ld=(2.5, 2.5), light_a=0.5)
    c.stroke(bd, INK, 1.6)
    _legs(c, INK, YE, '#1a1410', BR, BR_D)
    wing = smooth(WING, t=0.6)
    body(c, wing, BR, shade=BR_D, light=BR_L, sd=(-4, -4), ld=(2, 2), light_a=0.55)
    _feathers(c, wing, [(80, 112, 160, 9, 5), (92, 120, 175, 10, 5.5), (106, 132, 190, 11, 6)], BR_L)
    with c.clip(wing):
        for k in range(4):
            c.stroke(line((150 + k * 9, 112 + k * 5), (204 - k * 3, 151 - k * 1)), BR_D, 1.0)
    c.stroke(wing, INK, 1.5)
    # head, with the ragged white-to-brown neck edge
    hd = smooth(HEAD, t=0.75)
    body(c, hd, WH, shade=WH_D, sd=(-3, -3), line=INK, lw=1.5)
    for (x, y) in ((86, 77), (93, 74), (99, 66), (79, 79)):
        c.fill(poly([(x - 3, y - 2), (x + 3, y - 2), (x, y + 5)]), WH)
    c.fill(smooth(BEAK_UP, t=0.6), YE)
    c.stroke(smooth(BEAK_UP, t=0.6), INK, 1.2)
    c.fill(poly(BEAK_LO), darken(YE, .15))
    c.stroke(poly(BEAK_LO), INK, 1.0)
    c.fill(circle(66, 47, 3.2), '#f2c43a')
    c.fill(circle(65.5, 47.2, 1.5), INK)
    c.stroke(curve((60, 43), (66, 41), (72, 43.5)), INK, 1.6)                 # heavy brow


def edited(c):
    INK = '#2a170a'
    S, S_D, S_L = '#d9a656', '#9a6a2c', '#f6d590'
    HS, HS_D = '#f3dfae', '#c9a96a'
    AM, AM_HI = '#ffb347', '#fff1c4'

    # sandstone perch
    log = smooth(LOG, t=0.6)
    body(c, log, '#c99a62', shade='#8e6534', light='#e9c38e', sd=(-3, -4), ld=(1.5, 1.5), line=INK, lw=1.5)
    texture(c, log, '#5a3a1a', a=0.35, cell=1.6, seed=21, op='soft', speck=0.6)

    # grains streaming off the trailing edge (behind the bird)
    rng = random.Random(8)
    for i in range(140):
        t = rng.random()
        src = rng.choice(((206, 152), (222, 163), (196, 140), (176, 112), (170, 90)))
        x = src[0] + t * rng.uniform(10, 30)
        y = src[1] + rng.gauss(0, 3) - t * rng.uniform(0, 10)
        if x > 233:
            continue
        c.fill(circle(x, y, rng.uniform(0.5, 1.3) * (1 - t * 0.5)), rng.choice((S_L, S, AM)), a=0.95 - t * 0.7)
    for k in range(3):
        st = curve((200, 148 - k * 14), (214, 140 - k * 16), (232, 136 - k * 18))
        c.stroke(st, S_L, 1.0, a=0.4)

    tail = smooth(TAIL, t=0.5)
    body(c, tail, HS, shade=HS_D, sd=(-2, -3), line=INK, lw=1.4, grad=False)
    texture(c, tail, '#7a5422', a=0.3, cell=1.2, seed=22, op='soft', speck=0.6)
    bd = smooth(BODY, t=0.7)
    body(c, bd, S, shade=S_D, light=S_L, sd=(-5, -5), ld=(2.5, 2.5), light_a=0.55)
    texture(c, bd, '#5a3a14', a=0.4, cell=1.2, seed=23, op='soft', speck=0.8)
    c.stroke(bd, INK, 1.6)
    _legs(c, INK, '#e09a3a', '#3a2412', S, S_D)
    wing = smooth(WING, t=0.6)
    body(c, wing, S, shade=S_D, light=S_L, sd=(-4, -4), ld=(2, 2), light_a=0.55)
    texture(c, wing, '#5a3a14', a=0.4, cell=1.2, seed=24, op='soft', speck=0.8)
    with c.clip(wing):        # amber energy holding the sand together, along the feather lines
        for row in ([(112, 80), (130, 84), (150, 82), (166, 88)], [(120, 94), (142, 98), (162, 98), (180, 106)],
                    [(134, 110), (156, 116), (178, 120), (196, 132)]):
            with c.glow(2, a=0.9, tint=AM):
                c.stroke(curve(*row), AM_HI, 1.0)
        for k in range(4):
            c.stroke(line((150 + k * 9, 112 + k * 5), (204 - k * 3, 151 - k * 1)), S_D, 1.0)
    c.stroke(wing, INK, 1.5)
    with c.clip(bd):
        with c.glow(2, a=0.9, tint=AM):
            c.stroke(curve((84, 100), (92, 118), (106, 136)), AM_HI, 0.9)

    hd = smooth(HEAD, t=0.75)
    body(c, hd, HS, shade=HS_D, light='#fff6dc', sd=(-3, -3), ld=(1.5, 1.5), light_a=0.6, line=INK, lw=1.5)
    texture(c, hd, '#7a5422', a=0.3, cell=1.2, seed=25, op='soft', speck=0.6)
    with c.glow(2.2, a=0.9, tint=AM):
        c.stroke(curve((80, 79), (90, 74), (100, 64)), AM_HI, 1.0)
    bu = smooth(BEAK_UP, t=0.6)
    body(c, bu, '#ffb347', shade='#c47414', light='#ffe2a0', sd=(-1, -1), ld=(0.8, 0.8), line=INK, lw=1.2, grad=False)
    c.fill(poly(BEAK_LO), '#d98a2a')
    c.stroke(poly(BEAK_LO), INK, 1.0)
    with c.glow(2.4, a=1.0, tint=AM):
        c.fill(circle(66, 47, 3.3), AM_HI)
    c.fill(circle(65.4, 47.3, 1.3), '#5a2a08')
    c.stroke(curve((60, 43), (66, 41), (72, 43.5)), INK, 1.6)
