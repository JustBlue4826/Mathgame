"""Prime Wisp  -  150 x 175  (ref: prime_wisp_ref.PNG)"""
from spritekit import *
import glyphs as G

ID = 'prime_wisp'
SIZE = (150, 175)


def faithful(c):
    INK = '#1a2348'
    MEM, MEM_D = '#d9eeff', '#a9cdf2'

    lw = (P().M(7, 87).C(14, 82, 26, 72, 34, 70).C(42, 71, 54, 77, 62, 81)
          .L(62, 94).L(61, 107).C(58, 100, 53, 96, 50.5, 96.5).C(46, 97, 42, 100, 41, 103)
          .C(38, 98, 34, 95, 30.5, 95.5).C(26, 96, 21, 99, 20, 101.5).C(16, 98, 11, 92, 7, 87).Z())
    body(c, lw, MEM, shade=MEM_D, sd=(4, -4), grad=False)
    c.stroke(curve((34, 70), (38, 86), (41, 102)), INK, 1.3)
    c.stroke(lw, INK, 1.7)
    c.stroke(curve((9, 85.5), (22, 77), (34, 72), (50, 76.5), (61, 83)), INK, 0.9)

    rw = (P().M(95, 81.5).C(101, 77, 111, 70, 118, 68).C(127, 69, 137, 73, 143, 77)
          .L(141, 88).L(139, 98).C(134, 93, 126, 91, 116, 92.5).C(108, 94, 101, 99, 97, 105)
          .L(96, 94).Z())
    body(c, rw, MEM, shade=MEM_D, sd=(4, -4), grad=False)
    c.stroke(curve((118, 68.5), (117.5, 80), (116, 92.5)), INK, 1.3)
    c.stroke(rw, INK, 1.7)
    c.stroke(curve((96.5, 84), (110, 74), (119, 70), (142, 78)), INK, 0.9)

    core = poly([(84, 81), (89.5, 88), (85, 95.2), (78.2, 88)])
    with c.glow(2.5, a=0.6, tint='#8fe9ff'):
        c.fill(core, '#c9f6ff')
    c.stroke(core, INK, 1.6, join='miter')

    G.draw(c, '2', 84.5, 70, 11, INK, 1.6)
    G.draw(c, '3', 101.5, 89, 9.5, INK, 1.5, rot=90)
    G.draw(c, '5', 84.5, 104.5, 10.5, INK, 1.6, rot=180)
    G.draw(c, '7', 70.5, 87.8, 8.5, INK, 1.5, rot=-90)


def _wing(c, side, ICE, ICE_D, LINE):
    def X(x):
        return x if side < 0 else 150 - x

    def pts(seq):
        return [(X(x), y) for x, y in seq]

    top = pts([(62, 92), (46, 72), (28, 58), (8, 52)])
    p = P().M(*top[0])
    p.C(*pts([(56, 82)])[0], *pts([(40, 62)])[0], *pts([(28, 58)])[0])
    p.C(*pts([(20, 55)])[0], *pts([(12, 52)])[0], *pts([(6, 52)])[0])
    # scalloped trailing edge
    edge = [(6, 52), (12, 80), (28, 92), (46, 102), (62, 108)]
    for i in range(len(edge) - 1):
        a, b = edge[i], edge[i + 1]
        q = ((a[0] + b[0]) / 2 + 5, (a[1] + b[1]) / 2 - 5)
        p.Q(*pts([q])[0], *pts([b])[0])
    p.Z()
    c.fill(p, Lin(X(6), 50, X(62), 108, (0, alpha('#f4fbff', 0.88)), (0.5, alpha(ICE, 0.82)), (1, alpha(ICE_D, 0.9))))
    with c.clip(p):
        crescent_fill(c, p, '#7fb8ee', 3 * -side, -4, a=0.45, soft=2)
        # crystal facet struts from the wing root
        root = pts([(60, 94)])[0]
        for f in edge[1:-1]:
            c.stroke(line(root, pts([f])[0]), '#ffffff', 1.0, a=0.7)
        for f in [(28, 58), (6, 52)]:
            c.stroke(line(root, pts([f])[0]), '#ffffff', 0.7, a=0.45)
    c.stroke(p, LINE, 1.6)


def edited(c):
    LINE = '#1a2d63'
    ICE, ICE_D = '#bfe6ff', '#8cc2f0'

    # faint orbit ring (behind)
    ring_p = ellipse(75, 95, 46, 15, -8)
    c.stroke(ring_p, '#bdf2ff', 1.0, a=0.35)

    _wing(c, -1, ICE, ICE_D, LINE)
    _wing(c, +1, ICE, ICE_D, LINE)

    # ice-flame body, dissolving into light below
    flame = smooth([(75, 40), (82, 56), (92, 72), (96, 92), (92, 112), (84, 126), (78, 140),
                    (74, 128), (66, 118), (57, 104), (55, 88), (60, 70), (68, 56)], t=0.9)
    with c.glow(5, a=0.55, tint='#9fe8ff'):
        c.fill(flame, Lin(75, 40, 75, 140, (0, alpha('#f6fdff', 0.95)), (0.5, alpha('#b9ecff', 0.9)), (1, alpha('#6fc6f2', 0.1))))
    with c.clip(flame):
        crescent_fill(c, flame, '#79b9ec', -5, -4, a=0.45, soft=2.5)
        for k, (x0, y0) in enumerate(((66, 108), (82, 112), (74, 124))):
            c.stroke(curve((x0, y0), (x0 + 3, y0 - 10), (x0 - 2, y0 - 22)), '#ffffff', 1.0, a=0.55)
    c.stroke(flame, '#5aa9e0', 1.1, a=0.6)
    # motes trailing off the bottom
    for (x, y, r, a) in ((77, 146, 1.6, .8), (71, 152, 1.1, .6), (81, 156, 0.9, .5), (75, 162, 0.7, .4)):
        c.fill(circle(x, y, r), '#dff7ff', a=a)

    # crystal core
    core = poly([(75, 80), (85, 95), (75, 112), (65, 95)])
    with c.glow(4.5, a=1.0, tint='#7fe8ff'):
        c.fill(core, Lin(65, 80, 85, 112, (0, '#ffffff'), (0.5, '#c8f6ff'), (1, '#66d3ff')))
    c.fill(poly([(75, 80), (85, 95), (75, 95)]), '#ffffff', a=0.75)
    c.fill(poly([(75, 112), (65, 95), (75, 95)]), '#52b8f0', a=0.45)
    c.stroke(core, LINE, 1.5, join='miter')
    sparkle(c, 71, 88, 4, '#ffffff')

    # the four primes, radiating outward, glowing
    for name, x, y, rot, s in (('2', 75, 60, 0, 13), ('3', 109, 95, 90, 12),
                               ('5', 75, 131, 180, 13), ('7', 41, 95, -90, 12)):
        G.draw(c, name, x, y, s, '#1d4a8a', 4.2, rot=rot, a=0.9)
        with c.glow(2.6, a=1.0, tint='#7fe8ff'):
            G.draw(c, name, x, y, s, '#f6feff', 2.2, rot=rot)

    for (x, y, r) in ((30, 40, 3.2), (124, 46, 2.6), (40, 132, 2.2), (116, 128, 2.8)):
        sparkle(c, x, y, r, '#e8fbff', a=0.9)
