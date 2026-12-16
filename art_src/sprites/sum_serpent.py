"""Sum Serpent  -  220 x 160  (ref: sum_serpent_Ref.PNG)"""
import math
from spritekit import *
import glyphs as G

ID = 'sum_serpent'
SIZE = (220, 160)

# body spine (head -> tail) traced from the sketch, with widths
SPINE = [(44, 50), (46, 64), (43, 80), (42, 96), (47, 111), (57, 123), (74, 128.5),
         (92, 126), (104, 116), (115, 108), (127, 110), (139, 108), (150, 101),
         (161, 99.5), (173, 101.5), (186, 99), (197, 94), (206, 89), (210, 84)]
WID = [24, 21, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 4.8, 3.6, 2.6]


def faithful(c):
    INK = '#10261c'
    SK, SK_D, SK_L = '#46b07f', '#2c7d58', '#7fd8a8'

    # whiskers
    for w in ([(29, 52), (18, 59), (5, 70)], [(32, 55.5), (23, 63), (14, 71)]):
        c.stroke(curve(*w), INK, 1.3)
    # crest arcing over the head
    crest = smooth([(46, 26), (55, 19.5), (64, 20.5), (70, 28), (71.5, 38), (67, 48), (61, 44), (63, 34), (57, 28)], t=0.8)
    body(c, crest, SK_D, shade=darken(SK_D, .3), line=INK, lw=1.5, sd=(-2, -2), grad=False)

    snake = limb(SPINE, WID)
    body(c, snake, SK, shade=SK_D, light=SK_L, sd=(-4, -4), ld=(2.5, 2.5), light_a=0.5)
    # tail curl
    curl = taper([(206, 89), (212, 85), (213, 80), (208, 78), (203, 81)], 3.2, 1.0)
    body(c, curl, SK, line=None, grad=False)
    c.stroke(snake, INK, 1.7)
    c.stroke(curl, INK, 1.2)

    head = smooth([(23.5, 40), (30, 33), (40, 30), (51, 29.5), (59, 34), (61, 43), (55, 51),
                   (44, 55), (32, 55.5), (25, 51), (22, 45.5)], t=0.85)
    body(c, head, SK, shade=SK_D, light=SK_L, sd=(-3, -3), ld=(2, 2), light_a=0.5)
    c.stroke(head, INK, 1.7)
    c.stroke(line((29.5, 38.5), (33, 39.5)), INK, 1.4)          # the dashed eye
    c.stroke(line((35, 40), (38.5, 40.6)), INK, 1.4)
    c.stroke(curve((24, 47), (31, 49.5), (40, 49)), INK, 0.9)    # mouth


def edited(c):
    LINE = '#082a2a'
    SK, SK_D, SK_L = '#1f8f8a', '#0f5a5f', '#5fd6c4'
    BELLY = '#e9d79a'
    GOLD, GOLD_HI = '#ffc85a', '#fff1c0'

    # whiskers, long and flowing
    for w, wd in (([(30, 54), (18, 60), (8, 70), (3, 82)], 2.6), ([(33, 57), (24, 66), (17, 78)], 2.2)):
        c.fill(taper(w, wd, 0.4), '#d8b45a')
        c.stroke(taper(w, wd, 0.4), LINE, 0.8, a=0.7)

    # crest fin behind the head, with the glowing sigma
    crest = smooth([(44, 26), (54, 15), (68, 13), (78, 22), (79, 36), (72, 49), (63, 44),
                    (64, 33), (57, 27)], t=0.8)
    body(c, crest, Lin(50, 14, 78, 48, (0, '#2fb0a2'), (1, '#0d4f55')), shade='#0a3c43', line=LINE, lw=1.5, sd=(-3, -3))
    with c.clip(crest):
        for k in range(4):
            c.stroke(curve((50 + k * 5, 26 - k * 2), (62 + k * 3, 30), (66 + k * 2, 46)), '#7fe0d0', 0.8, a=0.5)
    with c.glow(2.6, a=1.0, tint=GOLD):
        G.draw(c, 'sigma', 66, 28, 12, GOLD_HI, 2.0, join='miter')

    # segmented body: rings grow from tail to head (the partial sums)
    snake = limb(SPINE, WID)
    body(c, snake, SK, shade=SK_D, light=SK_L, sd=(-4, -4), ld=(2.5, 2.5), light_a=0.5)
    pts = smooth(SPINE, closed=False).points(40)[0]
    # arc-length positions with geometric spacing (big near head, small at tail)
    dist = [0.0]
    for i in range(1, len(pts)):
        dist.append(dist[-1] + math.dist(pts[i - 1], pts[i]))
    total = dist[-1]
    marks, s, step = [], 24.0, 17.0
    while s < total - 10:
        marks.append(s)
        step *= 0.9
        s += max(step, 7.0)
    with c.clip(snake):
        # belly band along the lower side
        crescent_fill(c, snake, BELLY, -3.0, -5.0, a=0.55)
        for m in marks:
            j = next(i for i, dd in enumerate(dist) if dd >= m)
            x, y = pts[j]
            a, b = pts[max(0, j - 1)], pts[min(len(pts) - 1, j + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            L = math.hypot(dx, dy) or 1
            nx, ny = -dy / L, dx / L
            w = 26
            seam = line((x + nx * w, y + ny * w), (x - nx * w, y - ny * w))
            with c.glow(1.6, a=0.8, tint=GOLD):
                c.stroke(seam, GOLD, 1.1)
            c.stroke(seam.move(0.9, 0.9), '#0a3c43', 0.9, a=0.5)
    c.stroke(snake, LINE, 1.8)
    curl = taper([(206, 89), (212, 85), (213.5, 79.5), (208, 77.5), (203.5, 80.5)], 3.0, 0.9)
    body(c, curl, SK, line=LINE, lw=1.1, grad=False)
    with c.glow(2.2, a=0.9, tint=GOLD):
        c.fill(circle(204, 81, 1.3), GOLD_HI)

    # head
    head = smooth([(21, 41), (28, 33.5), (40, 29.5), (52, 29), (61, 34), (63.5, 43), (57, 52),
                   (45, 56.5), (32, 57), (24, 52.5), (20, 46.5)], t=0.85)
    body(c, head, SK, shade=SK_D, light=SK_L, sd=(-3.5, -3.5), ld=(2, 2), light_a=0.55)
    with c.clip(head):
        c.fill(ellipse(36, 58, 18, 5.5), BELLY, a=0.6)
        for (x, y) in ((44, 36), (51, 38), (47, 43)):
            c.stroke(P().arc(x, y, 3, 2.4, 200, 340, connect=False), SK_D, 0.8, a=0.7)
    c.stroke(head, LINE, 1.8)
    # calm, narrow eye with a gold iris
    eye = P().M(28, 40).Q(33, 36.5, 39, 39.5).Q(33.5, 41.8, 28, 40).Z()
    c.fill(eye, GOLD)
    c.fill(ellipse(34, 39.3, 0.9, 2.0), LINE)
    c.stroke(eye, LINE, 1.0)
    c.fill(circle(23.5, 44, 0.9), LINE)                                  # nostril
    c.stroke(curve((22, 48), (30, 50.5), (41, 50)), LINE, 1.0)          # mouth
