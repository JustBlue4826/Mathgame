"""Complex Ice Spirit  -  200 x 225  (ref: ice_spirit_ref.PNG)"""
import math
from spritekit import *

ID = 'ice_spirit'
SIZE = (200, 225)

DROP = [(106, 97), (115, 100), (118.5, 112), (117.5, 132), (114, 155), (111, 175), (108.5, 197),
        (104, 186), (96, 172), (90, 156), (86.5, 136), (86.5, 116), (91, 104), (98, 98.5)]
SHARD_T = [(110, 26), (115, 72), (104, 81), (96, 70)]
SHARD_L = [(6, 122), (58, 107), (72, 122), (59, 137)]
SHARD_R = [(193, 111), (142, 103), (130, 118), (141, 131)]
CORE = [(101, 101), (113, 114), (102, 131), (93, 117)]


def _crystal(c, pts, fill, dark, light, ink, lw=1.5, ridge=True):
    p = poly(pts)
    c.fill(p, fill)
    # facet: the half facing the light is brighter
    a, b, cc, d = pts
    c.fill(poly([a, b, cc]), light, a=0.55)
    c.fill(poly([a, cc, d]), dark, a=0.35)
    if ridge:
        c.stroke(line(a, cc), ink, 0.8, a=0.7)
        c.stroke(line(b, d), ink, 0.8, a=0.7)
    c.stroke(p, ink, lw, join='miter')


def faithful(c):
    INK = '#1b2a4a'
    ICE, ICE_D, ICE_L = '#dff2ff', '#a9cdec', '#ffffff'
    for (a, b) in (((42, 68), (69, 93)), ((129, 84), (160, 56))):
        c.stroke(line(a, b), INK, 1.4)
    for s in (SHARD_T, SHARD_L, SHARD_R):
        _crystal(c, s, ICE, ICE_D, ICE_L, INK)
    drop = smooth(DROP, t=0.85)
    body(c, drop, ICE, shade=ICE_D, sd=(-4, -4), grad=False)
    c.stroke(drop, INK, 1.7)
    _crystal(c, CORE, '#bfe6ff', '#7fb8e6', '#ffffff', INK, lw=1.4)


def edited(c):
    INK = '#14234d'
    ICE, ICE_D, ICE_L = '#d8f0ff', '#8fc3ee', '#ffffff'
    FROST = '#eaf8ff'

    # ring of frost-glyphs (tiny snowflakes) around the spirit
    cx, cy, rx, ry = 104, 120, 70, 24
    c.stroke(ellipse(cx, cy, rx, ry, -6), '#cfefff', 0.9, a=0.5)
    for k in range(10):
        x, y = cx + rx * math.cos(math.radians(k * 36)), cy + ry * math.sin(math.radians(k * 36))
        with c.glow(1.6, a=0.8, tint='#9fe6ff'):
            for a0 in (0, 60, 120):
                p0, p1 = polar(x, y, 3.2, a0), polar(x, y, 3.2, a0 + 180)
                c.stroke(line(p0, p1), FROST, 0.9)
    # glints instead of rays
    for (x, y, r) in ((50, 74, 6), (154, 62, 5)):
        sparkle(c, x, y, r, '#ffffff', a=0.95)

    # orbiting shards, sharper and faceted
    for s in (SHARD_T, SHARD_L, SHARD_R):
        with c.glow(3.0, a=0.55, tint='#9fe6ff'):
            _crystal(c, s, ICE, ICE_D, ICE_L, INK)

    # solid above, dissolving into frost below
    drop = smooth(DROP, t=0.85)
    with c.layer():
        body(c, drop, Lin(100, 96, 100, 200, (0, ICE_L), (0.45, ICE), (1, ICE_D)),
             shade='#7fb2e0', light='#ffffff', sd=(-4, -4), ld=(2, 2), light_a=0.7)
        c.stroke(drop, INK, 1.7)
        c.fill(rect(70, 140, 70, 70), Lin(0, 142, 0, 198, (0, (0, 0, 0, 0)), (1, (0, 0, 0, 1))), op='erase')
    import random
    rng = random.Random(3)
    for i in range(34):                                   # frost motes falling away
        t = rng.random()
        y = 145 + t * 72
        x = 102 + rng.gauss(0, 5 + t * 12)
        r = rng.uniform(0.6, 1.8) * (1.2 - t * 0.5)
        c.fill(circle(x, y, r), FROST, a=0.95 - t * 0.6)
    for (x, y) in ((96, 168), (110, 182), (100, 200)):
        sparkle(c, x, y, 3, '#ffffff', a=0.8)

    # the core crystal, bright
    with c.glow(4.5, a=1.0, tint='#7fe8ff'):
        _crystal(c, CORE, '#e8fbff', '#7fc8f0', '#ffffff', INK, lw=1.3)
