"""Boole's Centipede  -  245 x 180  (ref: boole_centipede_ref.PNG)"""
import math
from spritekit import *

ID = 'boole_pede'
SIZE = (245, 180)

SPINE = [(82, 138), (101, 129), (122, 116), (144, 103), (166, 92), (186, 82), (201, 70),
         (209, 54), (205, 38), (191, 27), (171, 20), (151, 17.5), (134, 18.5)]
WID = [26, 27, 27, 26, 25, 23, 21, 19, 17, 15.5, 14, 13, 12.5]
BITS = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1]   # on/off rhythm


def _segments():
    """Resample the spine so neighbouring capsules always overlap."""
    pts = smooth(SPINE, closed=False).points(30)[0]
    d = [0.0]
    for i in range(1, len(pts)):
        d.append(d[-1] + math.dist(pts[i - 1], pts[i]))
    tot = d[-1]
    # width as a function of arc length (from the control points)
    cd = [0.0]
    for i in range(1, len(SPINE)):
        cd.append(cd[-1] + math.dist(SPINE[i - 1], SPINE[i]))
    def width(s):
        u = s / tot * cd[-1]
        for i in range(len(cd) - 1):
            if u <= cd[i + 1]:
                k = (u - cd[i]) / ((cd[i + 1] - cd[i]) or 1)
                return WID[i] + (WID[i + 1] - WID[i]) * k
        return WID[-1]
    segs, s = [], 0.0
    while s < tot - 2:
        w = width(s)
        j = next(i for i, dd in enumerate(d) if dd >= s)
        a, b = pts[max(0, j - 1)], pts[min(len(pts) - 1, j + 1)]
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        segs.append((pts[j][0], pts[j][1], w, ang))
        s += w * 0.78
    return segs


def _leg(c, x, y, w, near, col, ink, curl, wid=2.3, joint=None):
    if near:
        if curl:   # hanging under the curled front
            pts = [(x, y + w * 0.35), (x - 1.5, y + w * 0.5 + 6), (x - 3.5, y + w * 0.5 + 13)]
        else:
            pts = [(x, y + w * 0.3), (x - 4, y + w * 0.5 + 8), (x - 8, y + w * 0.5 + 20)]
    else:
        pts = [(x, y - w * 0.3), (x + 3, y - w * 0.5 - 6), (x + 7, y - w * 0.5 - 4)]
    lg = taper(pts, wid * 1.3, wid * 0.8, t=0.3)
    body(c, lg, col, line=ink, lw=1.1, grad=False)
    if joint:
        c.fill(circle(*pts[1], wid * 0.85), joint)
        c.stroke(circle(*pts[1], wid * 0.85), ink, 0.7)
    return pts[-1]


def _tail(c, ink, col, w):
    for sp in ([(80, 138), (48, 149), (30, 159), (21, 170)], [(94, 142), (98, 157), (78, 170), (62, 175)]):
        c.stroke(curve(*sp), ink, w + 1.4)
        c.stroke(curve(*sp), col, w)


def _head(c, segs, fill, shade, light, ink, rod, edited=False):
    hx, hy = segs[-1][0] - 5, segs[-1][1] + 0.5
    for sp in ([(hx + 1, hy - 4), (hx - 14, hy - 12), (hx - 28, hy - 10)], [(hx, hy + 3), (hx - 16, hy + 3), (hx - 29, hy + 9)]):
        c.stroke(curve(*sp), ink, 2.2 if edited else 1.3)
        if edited:
            c.stroke(curve(*sp), rod, 1.0)
            with c.glow(1.8, a=1.0, tint='#3fe6ff'):
                c.fill(circle(*sp[-1], 1.8), '#e8fdff')
    hd = ellipse(hx, hy, 10.5, 8, -5)
    body(c, hd, fill, shade=shade, light=light, sd=(-2, -2), ld=(1, 1), light_a=0.6, line=ink, lw=1.5)
    for (dy, s) in ((-3.5, -1), (4, 1)):
        pc = taper([(hx - 8, hy + dy), (hx - 14, hy + dy + s * 1.2), (hx - 14, hy + dy + s * 4)], 2.6, 1.6)
        body(c, pc, rod, line=ink, lw=0.8, grad=False)
    if edited:
        for (ex, ey) in ((hx - 3.5, hy - 2.7), (hx + 2, hy - 3.2)):
            c.fill(circle(ex, ey, 2.0), '#ffffff')
            c.fill(circle(ex - 0.5, ey + 0.3, 1.1), ink)
    else:
        c.fill(circle(hx - 3, hy - 2.5, 1.5), '#ffffff')
        c.fill(circle(hx - 3.3, hy - 2.3, 0.7), ink)


def faithful(c):
    INK = '#141a2c'
    SEG, SEG_D, SEG_L = '#465f94', '#2c3d66', '#7690c8'
    LEG = '#9fb0cf'
    segs = _segments()
    _tail(c, INK, '#2c3d66', 1.4)
    for (x, y, w, a) in segs[1:-1]:
        if y > 48:
            _leg(c, x, y, w, False, darken(LEG, .3), INK, False)
    for i, (x, y, w, a) in enumerate(segs):
        cap = ellipse(x, y, w * 0.6, w * 0.5, a)
        body(c, cap, SEG, shade=SEG_D, light=SEG_L, sd=(-2.5, -2.5), ld=(1.2, 1.2), light_a=0.5, line=INK, lw=1.4)
        if 0 < i < len(segs) - 1:
            _leg(c, x, y, w, True, LEG, INK, curl=(y < 48))
    _head(c, segs, SEG, SEG_D, SEG_L, INK, LEG)


def edited(c):
    INK = '#0d1430'
    ON, ON_HI = '#3fe6ff', '#e8fdff'
    OFF, OFF_D, OFF_L = '#1c2656', '#0f1636', '#3a4a8a'
    ROD, JOINT = '#c9d2ee', '#ffd479'
    segs = _segments()
    _tail(c, INK, ROD, 1.6)
    for end in ((21, 170), (62, 175)):
        with c.glow(2, a=0.9, tint=ON):
            c.fill(circle(*end, 2.2), ON_HI)
    for (x, y, w, a) in segs[1:-1]:
        if y > 48:
            _leg(c, x, y, w, False, darken(ROD, .35), INK, False, wid=2.0)
    for i, (x, y, w, a) in enumerate(segs):
        cap = ellipse(x, y, w * 0.6, w * 0.5, a)
        if BITS[i % len(BITS)]:
            with c.glow(3.2, a=0.85, tint=ON):
                body(c, cap, Rad(x - 2, y - 3, w * 0.7, (0, ON_HI), (0.45, ON), (1, '#119ad0')),
                     shade='#0f7fb0', sd=(-2.5, -2.5), shade_a=0.6, grad=False)
        else:
            body(c, cap, OFF, shade=OFF_D, light=OFF_L, sd=(-2.5, -2.5), ld=(1.2, 1.2), light_a=0.6)
        spec(c, x - w * 0.2, y - w * 0.2, w * 0.17, w * 0.08, rot=a - 30, a=0.8)
        r = math.radians(a)
        nx, ny = -math.sin(r), math.cos(r)
        c.stroke(line((x - nx * w * 0.42, y - ny * w * 0.42), (x + nx * w * 0.42, y + ny * w * 0.42)), INK, 1.0, a=0.45)
        c.stroke(cap, INK, 1.5)
        if 0 < i < len(segs) - 1:
            _leg(c, x, y, w, True, ROD, INK, curl=(y < 48), wid=2.2, joint=JOINT)
    _head(c, segs, OFF, OFF_D, OFF_L, INK, ROD, edited=True)
