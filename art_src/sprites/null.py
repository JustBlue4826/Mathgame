"""Null  -  270 x 270  BOSS  (ref: null_ref.PNG)"""
import random
from spritekit import *

ID = 'null'
SIZE = (270, 270)

FIG = [(125, 26), (140, 30), (150, 44), (151, 66), (147, 84), (139, 92), (140, 100),
       (152, 110), (160, 128), (164, 156), (165.5, 200), (168, 238), (170, 258), (163, 263.5),
       (122, 263.5), (114.5, 258), (111, 238), (108, 200), (106, 160), (106, 128), (109, 108),
       (117, 100), (116, 92), (107, 84), (102, 66), (103, 44), (110, 32)]
HOLE = (134, 135.5, 14)
SHARDS = [
    [(73, 63), (56, 104), (60, 110), (79, 74), (66, 108), (72, 110), (80, 92)],
    [(74, 141), (43, 182), (48, 189), (82, 150), (52, 190), (57, 192), (71, 175)],
    [(72, 224), (70, 258), (78, 260), (93, 249), (76, 254), (77, 226)],
    [(176, 49), (180, 47), (200, 108), (204, 112), (196, 110), (176, 64)],
    [(189, 172), (199, 131), (203, 132), (211, 173), (207, 174), (201, 140), (193, 173)],
    [(198, 241), (205, 245), (210, 252), (207, 253), (201, 247)],
]
HALOS = [(80, 20, 31, 9, -14), (172, 13, 30, 6.5, -4)]


def faithful(c):
    INK = '#16161e'
    ROBE, ROBE_D = '#eceef4', '#c3c7d6'
    fig = smooth(FIG, t=0.7)
    hole = circle(*HOLE)
    # echo outlines hugging the figure (the sketch's doubled edges)
    for d in (5.5,):
        c.stroke(fig.scale(1.06, 1.015, 136, 150), INK, 1.0, a=0.8, dash=[14, 6])
    with c.layer():
        body(c, fig, ROBE, shade=ROBE_D, sd=(-7, -5), grad=False)
        c.fill(hole, (0, 0, 0, 1), op='erase')                       # a true hole
    with c.clip(hole):                                               # shaded inner wall on the left
        c.fill(P().arc(HOLE[0], HOLE[1], HOLE[2], HOLE[2], 100, 260, connect=False).Z(), '#7d8194', a=0.9)
        for k in range(-14, 6, 3):
            c.stroke(line((HOLE[0] + k, HOLE[1] - 14), (HOLE[0] + k - 4, HOLE[1] + 14)), INK, 0.7)
    c.stroke(hole, INK, 1.5)
    c.stroke(fig, INK, 1.8)
    # hood line around the face + the face oval
    c.stroke(curve((107, 84), (104, 60), (110, 36), (125, 28.5), (141, 33), (148, 52), (147, 80)), INK, 1.0, a=0.6)
    face = ellipse(125.5, 58, 14.5, 28)
    c.fill(face, '#f7f8fb')
    c.stroke(face, INK, 1.4)
    band = poly([(104, 59), (152, 44), (153.5, 52), (106, 68)])
    c.fill(band, '#1d1d26')
    with c.clip(band):
        for k in range(-50, 60, 3):
            c.stroke(line((100 + k, 75), (112 + k, 38)), '#4a4a58', 0.7)
    c.stroke(band, INK, 1.3)
    for s in SHARDS:
        p = poly(s)
        c.fill(p, '#3a3b48')
        c.stroke(p, INK, 1.2)
    for (x, y, rx, ry, rot) in HALOS:
        c.stroke(ellipse(x, y, rx, ry, rot), INK, 1.6)


def edited(c):
    VOID0, VOID1 = '#03040d', '#141a3c'
    EDGE = '#ffffff'
    fig = smooth(FIG, t=0.7)
    hole = circle(*HOLE)

    # the figure-shaped hole: deep void with a few distant lights
    with c.glow(6, a=0.5, tint='#9fb6ff', keep=False):
        c.stroke(fig, '#ffffff', 2.0)
    with c.layer():
        c.fill(fig, Rad(132, 120, 150, (0, VOID1), (0.6, '#0a0e26'), (1, VOID0)))
        with c.clip(fig):
            rng = random.Random(4)
            for _ in range(46):
                x, y = rng.uniform(100, 170), rng.uniform(28, 266)
                r = rng.choice((0.5, 0.6, 0.8, 1.0, 1.4))
                c.fill(circle(x, y, r), '#ffffff', a=rng.uniform(0.35, 0.95))
            for (x, y, r) in ((122, 200, 3.5), (150, 230, 2.6), (118, 112, 2.2)):
                sparkle(c, x, y, r * 1.8, '#dfe8ff', a=0.9)
            with c.blurred(12, a=0.55):
                c.fill(ellipse(140, 210, 24, 30), '#3b2a8a')
                c.fill(ellipse(118, 150, 16, 22), '#1f4a9a')
        c.fill(hole, (0, 0, 0, 1), op='erase')                    # a hole inside the hole
    # thin brilliant edges, flaking into fragments
    with c.glow(2.6, a=1.0, tint='#cfe0ff'):
        c.stroke(fig, EDGE, 1.3)
        c.stroke(hole, EDGE, 1.4)
    rng = random.Random(9)
    for i in range(26):
        t = rng.random()
        side = rng.choice((-1, 1))
        y = 60 + t * 200
        x = (106 if side < 0 else 162) + side * (4 + rng.random() * 22) + (y - 60) * 0.03 * side
        s = rng.uniform(1.5, 4.5)
        a0 = rng.uniform(0, 180)
        frag = poly([polar(x, y, s, a0), polar(x, y, s * 0.5, a0 + 120), polar(x, y, s * 0.8, a0 + 230)])
        with c.glow(1.6, a=0.8, tint='#cfe0ff'):
            c.fill(frag, EDGE, a=rng.uniform(0.55, 1.0))
    for s in SHARDS:
        p = poly(s)
        c.fill(p, VOID0)
        with c.glow(2.0, a=0.9, tint='#cfe0ff'):
            c.stroke(p, EDGE, 1.0)
    # the blindfold: a band of pure white across the faceless head
    band = poly([(104, 59), (152, 44), (153.5, 52), (106, 68)])
    with c.glow(3.5, a=1.0, tint='#dfe8ff'):
        c.fill(band, '#ffffff')
    # halos: two thin brilliant rings - lowered beside the head so the
    # battle nameplate (which covers the top ~30px of this sprite) doesn't hide them
    for (x, y, rx, ry, rot) in ((70, 40, 28, 8, -14), (182, 33, 27, 6, -4)):
        with c.glow(3, a=1.0, tint='#cfe0ff'):
            c.stroke(ellipse(x, y, rx, ry, rot), EDGE, 1.4)
