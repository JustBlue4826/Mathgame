"""Echo Wraith  -  170 x 200  (ref: echo_wraith_ref.PNG)"""
from spritekit import *

ID = 'echo_wraith'
SIZE = (170, 200)

FACE = [(85, 24), (110, 27), (118, 45), (118.5, 70), (115.5, 98), (110, 125), (103, 150),
        (94, 169), (80, 179), (65, 176), (55, 160), (51, 130), (51, 98), (52, 70), (58, 48), (68, 33)]


def faithful(c):
    INK = '#2a2350'
    face = smooth(FACE, t=0.9)
    # the echoes: fainter, larger copies
    for k, a in ((1.2, 0.22), (1.1, 0.4)):
        c.fill(face.scale(k, k, 85, 100), '#dfe2ff', a=a)
    body(c, face, '#f2f2ff', shade='#cfd2f2', sd=(-4, -4), grad=False)
    # broken concentric strokes exactly where the sketch has them
    arcs = [
        [(41, 27), (60, 15), (95, 6), (120, 12), (132, 17)],
        [(55, 39), (70, 28), (88, 24.5), (110, 26), (122, 31)],
        [(70, 36), (60, 45), (53, 60), (51, 80), (53, 98)],
        [(111, 31), (117.5, 47), (118, 70), (113, 95)],
        [(62, 21), (48, 37), (40.5, 60), (37, 80)],
        [(46, 71), (44, 90), (45, 115), (50, 133), (55, 142)],
        [(40, 104), (42, 125), (48, 145), (60, 162), (71, 172)],
        [(42, 150), (46, 165), (55, 180), (68, 193)],
        [(121, 18), (128, 35), (132, 60), (133, 71)],
        [(123, 60), (124.5, 80), (120, 95), (115, 110), (111, 122)],
        [(129, 94), (127, 115), (120, 135), (110, 155), (101, 167)],
        [(126, 146), (119, 162), (113, 180), (100, 189)],
        [(61, 179), (75, 180), (92, 179.5), (105, 175), (113, 166)],
    ]
    for a in arcs:
        c.stroke(curve(*a), INK, 1.5)
    for (x, y, rx, ry) in ((69, 63, 7.6, 11), (107.5, 57, 7.6, 9.2)):
        c.fill(ellipse(x, y, rx, ry), '#2a2350')
        c.stroke(ellipse(x, y, rx, ry), INK, 1.3)
    mouth = smooth([(84.5, 82), (91, 85), (94.5, 100), (94.5, 120), (92.5, 135), (85, 143),
                    (78, 141.5), (74.5, 128), (74.5, 108), (77.5, 92)], t=0.9)
    c.fill(mouth, '#2a2350')
    c.stroke(mouth, INK, 1.3)


# ---------------------------------------------------------------- edited
def _ghost(head_dx=0.0, dy=0.0):
    pts = [(80, 26), (102, 29), (113, 46), (114, 72), (111, 98), (106, 120), (104, 142),
           (110, 160), (120, 172), (128, 186), (116, 182), (104, 176), (94, 182), (84, 194),
           (80, 182), (70, 178), (60, 168), (52, 150), (48, 126), (46, 98), (47, 70),
           (52, 47), (62, 33)]
    return smooth([(x + head_dx, y + dy) for x, y in pts], t=0.9)


def edited(c):
    LINE = '#4b3f9a'
    VOID = '#1a1446'

    g = _ghost()
    # two lagging afterimages (it moves left, so they trail to the right)
    for dx, dy, a, tint in ((30, -6, 0.22, '#8fe3ff'), (15, -3, 0.40, '#b7a8ff')):
        e = _ghost(dx, dy)
        c.fill(e, Lin(80, 26, 90, 194, (0, alpha(tint, a)), (1, alpha(tint, 0.0))))
        c.stroke(e, tint, 1.4, a=min(1, a + 0.35))
        for (x, y, rx, ry) in ((66, 64, 7.4, 10.6), (98, 59, 7.4, 9.0)):
            c.stroke(ellipse(x + dx, y + dy, rx, ry, 4), tint, 1.2, a=min(1, a + 0.3))
        c.stroke(ellipse(81 + dx, 115 + dy, 10, 28), tint, 1.2, a=min(1, a + 0.3))

    # sound rings pushed out toward the left
    for k, r in enumerate((16, 25, 34)):
        c.stroke(P().arc(72, 115, r, r * 1.3, 145, 215, connect=False), '#7d6ff0', 2.0 - k * 0.4, a=0.85 - k * 0.2)

    # the wraith
    with c.glow(5, a=0.45, tint='#b9b0ff'):
        c.fill(g, Lin(80, 26, 90, 194, (0, '#fbfaff'), (0.55, '#e3e0ff'), (1, alpha('#b2a8ff', 0.35))))
    with c.clip(g):
        crescent_fill(c, g, '#b6aef2', -7, -6, a=0.55, soft=3)
        crescent_fill(c, g, '#ffffff', 5, 5, a=0.5, soft=2)
        for (x0, y0) in ((60, 150), (84, 158), (100, 150)):
            c.stroke(curve((x0, y0), (x0 + 4, y0 + 12), (x0 + 1, y0 + 26)), '#c8c0ff', 1.0, a=0.6)
    c.stroke(g, LINE, 1.8, a=0.9)
    # inner echo line hugging the face
    c.stroke(smooth([(80, 33), (98, 35), (106, 50), (106, 74), (102, 98), (96, 118)], closed=False), '#cfc8ff', 1.1, a=0.8)

    # face: hollow eyes and the long scream
    for (x, y, rx, ry) in ((66, 64, 7.4, 10.6), (98, 59, 7.4, 9.0)):
        e = ellipse(x, y, rx, ry, 4)
        c.fill(e, Lin(x, y - ry, x, y + ry, (0, '#2a2266'), (1, VOID)))
        c.stroke(e, LINE, 1.2)
        with c.glow(2, a=0.9, tint='#9fe6ff'):
            c.fill(circle(x - 1.5, y + 1.5, 1.7), '#e8fdff')
    m = smooth([(81, 86), (88, 89), (91.5, 104), (91.5, 124), (89, 137), (81, 144),
                (73.5, 141.5), (70.5, 127), (70.5, 106), (74, 93)], t=0.9)
    c.fill(m, Lin(81, 86, 81, 144, (0, VOID), (1, '#2b2370')))
    with c.clip(m):
        with c.blurred(4, a=0.5):
            c.fill(ellipse(81, 128, 7, 12), '#7f6cff')
    c.stroke(m, LINE, 1.3)
