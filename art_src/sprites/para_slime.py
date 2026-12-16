"""Parabolic Slime  -  195 x 180  (ref: parabolic_slime_ref.PNG)
A water slime clinging under a roof edge (the sketch's own notes: 'roof', 'water')."""
from spritekit import *

ID = 'para_slime'
SIZE = (195, 180)

BODY = [(38, 28), (34, 50), (31, 80), (33, 105), (40, 130), (50, 150), (70, 165), (95, 173.5),
        (120, 170), (140, 158), (155, 140), (162, 115), (167, 80), (167, 45), (165, 30), (100, 20)]
RIM_TOP = [(18, 47), (30, 37), (55, 25), (85, 16), (115, 13), (145, 14.5), (168, 19), (179, 27),
           (178, 36), (168, 41)]
RIM_IN = [(163, 33), (145, 26), (125, 21.5), (110, 22), (92, 18.5), (75, 22), (58, 26), (40, 29.5),
          (32, 34), (28, 44), (22, 50)]


def _rim():
    return smooth(RIM_TOP + RIM_IN, t=0.6)


def faithful(c):
    INK = '#1a2730'
    W, W_D, W_L = '#86d4f6', '#4fa6d8', '#d4f3ff'
    bd = smooth(BODY, t=0.8)
    body(c, bd, W, shade=W_D, light=W_L, sd=(-6, -6), ld=(3, 3), light_a=0.5)
    c.stroke(bd, INK, 1.8)
    rim = _rim()
    body(c, rim, '#c96e48', shade='#96492c', light='#e89a72', sd=(-2, -3), ld=(1, 1.5), light_a=0.6)
    c.stroke(rim, INK, 1.6)
    for (x, y) in ((85, 140), (111, 137)):
        c.fill(ellipse(x, y, 4.4, 4.8), '#ffffff')
        c.stroke(ellipse(x, y, 4.4, 4.8), INK, 1.3)
        c.stroke(P().arc(x, y, 3, 3, 200, 260, connect=False), INK, 0.8)
    c.stroke(curve((93.5, 154.5), (100, 163.5), (106.5, 154)), INK, 1.4)


def edited(c):
    INK = '#11283a'
    W, W_D, W_L = '#7fd2f8', '#3a8fd0', '#e2f8ff'
    TILE, TILE_D, TILE_L = '#d07a50', '#924428', '#f0a47a'
    CORE = '#fff2a8'

    # the directrix: a faint line beneath the vertex
    with c.glow(1.6, a=0.7, tint='#9fe6ff'):
        c.stroke(line((40, 178), (160, 178)), '#dff7ff', 1.0, dash=[4, 3])

    bd = smooth(BODY, t=0.8)
    c.fill(bd, Lin(100, 20, 100, 174, (0, alpha(W_L, 0.95)), (0.5, alpha(W, 0.95)), (1, alpha(W_D, 0.98))))
    with c.clip(bd):
        crescent_fill(c, bd, '#2a6fb8', -8, -6, a=0.6, soft=2.5)
        crescent_fill(c, bd, '#bff3ff', -2.2, -2.2, a=0.7)
        # the parabola itself, echoed inside like a ripple
        c.stroke(curve((46, 34), (62, 96), (100, 128), (138, 96), (154, 34)), '#e9fbff', 1.0, a=0.55)
        # low core sitting at the focus
        with c.glow(5, a=1.0, tint='#ffe48a'):
            c.fill(circle(100, 104, 6.5), Rad(98, 102, 7, (0, '#ffffff'), (0.5, CORE), (1, '#ffbf3a')))
        for (x, y, r) in ((60, 70, 3), (140, 90, 2.2), (70, 120, 1.6), (128, 60, 1.8)):
            c.stroke(circle(x, y, r), '#ffffff', 0.8, a=0.7)
    c.stroke(bd, INK, 1.9)
    spec(c, 52, 64, 9, 3.4, rot=-75, a=0.85)
    spec(c, 150, 70, 4, 1.4, rot=-80, a=0.5)

    # roof-tile ledge it clings to, with drips
    rim = _rim()
    body(c, rim, TILE, shade=TILE_D, light=TILE_L, sd=(-2, -3), ld=(1, 1.5), light_a=0.6)
    with c.clip(rim):
        for x in range(30, 180, 16):
            c.stroke(line((x, 10), (x - 6, 50)), TILE_D, 1.0, a=0.6)
    c.stroke(rim, INK, 1.6)
    for (x, y, s) in ((24, 58, 1.0), (176, 48, 0.8)):
        dr = smooth([(x, y - 5 * s), (x + 2.6 * s, y + 1.5 * s), (x, y + 4 * s), (x - 2.6 * s, y + 1.5 * s)], t=0.9)
        body(c, dr, W, shade=W_D, line=INK, lw=1.0, grad=False)

    # face
    for (x, y) in ((85, 141), (112, 138)):
        c.fill(ellipse(x, y, 4.6, 5.4), '#0f2234')
        c.fill(circle(x - 1.4, y - 1.8, 1.6), '#ffffff')
    for bx in (75, 122):
        c.fill(ellipse(bx, 151, 5, 2.2), '#ff9ccf', a=0.45)
    c.stroke(curve((93, 155), (99.5, 163), (106.5, 154.5)), '#0f2234', 1.6)
