"""Setter  -  205 x 215  (ref: setter_ref.PNG)   [pair: getter]"""
from spritekit import *

ID = 'setter'
SIZE = (205, 215)

RAYS = [((5, 62), (17, 67)), ((30, 34), (43, 44)), ((54, 22), (61, 31)), ((95, 6), (97, 27)),
        ((130, 26), (142, 7)), ((149, 27), (166, 13)), ((175, 44), (199, 28))]
EYE = [(27, 68), (55, 52), (90, 38.5), (125, 36), (160, 45), (173.5, 50), (160, 58), (140, 68),
       (100, 75.5), (60, 77.5)]
VA, VB, VR = (88, 56), (105, 56), 13
FRONT = [(42, 112), (120, 109), (118, 203), (46, 208)]
TOP = [(42, 112), (65, 95), (138, 90), (120, 109)]
SIDE = [(120, 109), (138, 92), (135.5, 175), (118, 203)]
EMB = (81, 150)


def _cube(c, ink, F, T, S):
    c.fill(poly(TOP), T)
    c.fill(poly(SIDE), S)
    c.fill(poly(FRONT), F)
    for p in (TOP, SIDE, FRONT):
        c.stroke(poly(p), ink, 1.6, join='round')


def _xband(c, a, b, w, fill, ink):
    band = taper([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), b], w, w)
    c.fill(band, fill)
    c.stroke(band, ink, 1.1)


def faithful(c):
    INK = '#221d14'
    for (a, b) in RAYS:
        c.stroke(line(a, b), INK, 1.5)
    eye = smooth(EYE, t=0.55)
    c.fill(eye, '#ffffff')
    A, B = circle(*VA, VR), circle(*VB, VR)
    with c.clip(eye):
        c.fill(A, '#f6d27a', a=0.5)
        c.fill(B, '#f6d27a', a=0.5)
        # hatching on the outer left, the lens, and the outer right (as sketched)
        def hatch(region_clip):
            with c.clip(region_clip):
                for k in range(-40, 50, 3):
                    c.stroke(line((70 + k, 75), (90 + k, 36)), '#6a4a10', 0.9)
        with c.clip(A):
            hatch(B)                                           # lens
        with c.clip(A):
            hatch(rect(70, 30, 9, 50))                         # left rim
        with c.clip(B):
            hatch(rect(113, 30, 9, 50))                        # right rim
        c.stroke(A, INK, 1.3)
        c.stroke(B, INK, 1.3)
    c.stroke(eye, INK, 1.7)
    _cube(c, INK, '#e6e0d2', '#f4efe4', '#c4bba8')
    c.stroke(circle(*EMB, 26), INK, 1.4)
    c.stroke(circle(*EMB, 23), INK, 1.2)
    with c.clip(circle(*EMB, 23)):
        _xband(c, (64, 130), (103, 176), 6.5, '#e6e0d2', INK)
        _xband(c, (101, 131), (62, 177), 6.5, '#e6e0d2', INK)


def edited(c):
    INK = '#22180a'
    GOLD, GOLD_HI, GOLD_D = '#ffc65a', '#fff1c4', '#b8862e'
    STONE, STONE_D, STONE_L = '#ece6da', '#b5ac9b', '#ffffff'

    for (a, b) in RAYS:
        with c.glow(2.2, a=0.9, tint=GOLD):
            c.stroke(line(a, b), GOLD_HI, 2.0)
    lid = smooth(EYE, t=0.55).scale(1.08, 1.3, 100, 57)
    body(c, lid, STONE, shade=STONE_D, light=STONE_L, sd=(-4, -4), ld=(2, 2), light_a=0.6, line=INK, lw=1.7)
    eye = smooth(EYE, t=0.55)
    c.fill(eye, '#1d1408')
    A, B = circle(*VA, VR), circle(*VB, VR)
    with c.clip(eye):
        with c.glow(4, a=1.0, tint=GOLD):
            c.fill(A, alpha(GOLD, 0.85))
            c.fill(B, alpha(GOLD, 0.85))
            with c.clip(A):
                c.fill(B, GOLD_HI)                               # the bright intersection
        c.stroke(A, INK, 1.3)
        c.stroke(B, INK, 1.3)
        c.fill(circle(84, 51, 2.6), '#ffffff', a=0.9)
    c.stroke(eye, INK, 1.5)

    _cube(c, INK, Lin(42, 110, 120, 208, (0, '#cfc6b4'), (1, '#a99f8b')), '#e9e2d4', '#8c836f')
    texture(c, poly(FRONT), '#3a3020', a=0.3, cell=2.2, seed=41, op='soft')
    c.stroke(circle(*EMB, 25), '#4a3a1c', 4.0)
    with c.clip(circle(*EMB, 23)):
        for (a, b) in (((64, 131), (100, 172)), ((99, 131), (63, 172))):
            c.stroke(line(a, b), '#4a3a1c', 6.0)
    with c.glow(3.2, a=1.0, tint=GOLD):
        c.stroke(circle(*EMB, 25), GOLD_HI, 2.0)
        with c.clip(circle(*EMB, 23)):
            for (a, b) in (((64, 131), (100, 172)), ((99, 131), (63, 172))):
                c.stroke(line(a, b), GOLD_HI, 4.0)

    # a cluster of orbs on top, one being set into place
    for (x, y, r) in ((78, 96, 7), (92, 92, 7.5), (106, 95, 7), (86, 86, 6.5), (100, 84, 6.5)):
        with c.glow(2.6, a=0.9, tint=GOLD):
            c.fill(circle(x, y, r), Rad(x - r * 0.3, y - r * 0.35, r, (0, GOLD_HI), (0.55, GOLD), (1, '#d38a20')))
        c.stroke(circle(x, y, r), INK, 1.1)
    with c.glow(3, a=1.0, tint=GOLD):
        c.fill(circle(116, 74, 6.5), Rad(114, 72, 7, (0, GOLD_HI), (0.55, GOLD), (1, '#d38a20')))
    c.stroke(circle(116, 74, 6.5), INK, 1.1)
    c.stroke(curve((128, 64), (122, 66), (116, 74)), GOLD_HI, 1.0, a=0.7, dash=[2, 2])
