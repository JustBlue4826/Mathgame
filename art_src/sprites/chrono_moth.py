"""Chrono Moth  -  210 x 180  (ref: chrono_moth_Ref.PNG)"""
import math
from spritekit import *

ID = 'chrono_moth'
SIZE = (210, 180)

FORE_L = [(94, 44.5), (65, 45), (40, 50), (25, 60), (30, 72), (40, 88), (55, 105), (66, 123), (85, 98), (101, 82)]
FORE_R = [(117, 46.5), (140, 41), (165, 39.5), (184, 46), (175, 58), (160, 75), (152, 86), (148, 100), (141, 121), (122, 98), (110, 82)]
HIND_L = [(103, 82), (88, 92), (76, 108), (68, 125), (75, 136), (82, 152), (86, 174), (88, 155), (93, 135), (101, 120), (107, 112)]
HIND_R = [(109, 82), (124, 94), (134, 107), (140.5, 122), (133, 140), (127, 156), (124, 173), (121.5, 152), (117, 131), (111, 117), (106, 112)]


def _clock(c, x, y, r, ink, face, rim, a1, a2, rim_w=1.4, ticks=0, tick_col=None, glow=None):
    if glow:
        with c.glow(3, a=0.6, tint=glow):
            c.fill(circle(x, y, r), face)
    else:
        c.fill(circle(x, y, r), face)
    if ticks:
        for k in range(ticks):
            p0 = polar(x, y, r * 0.78, k * 360 / ticks)
            p1 = polar(x, y, r * (0.92 if k % 3 else 0.62), k * 360 / ticks)
            c.stroke(line(p0, p1), tick_col or ink, 0.8 if k % 3 else 1.2)
    c.stroke(circle(x, y, r), rim, rim_w)
    c.stroke(line((x, y), polar(x, y, r * 0.78, a1)), ink, 1.3)
    c.stroke(line((x, y), polar(x, y, r * 0.55, a2)), ink, 1.6)
    c.fill(circle(x, y, 1.3), ink)


def faithful(c):
    INK = '#221a14'
    W, W_D = '#f3e7c9', '#d8c49c'
    for pts in (HIND_L, HIND_R):
        p = smooth(pts, t=0.7)
        body(c, p, W, shade=W_D, sd=(-3, -3), line=INK, lw=1.6, grad=False)
    for pts in (FORE_L, FORE_R):
        p = smooth(pts, t=0.55)
        body(c, p, W, shade=W_D, sd=(-4, -4), line=INK, lw=1.7, grad=False)
    for st in ([(66, 50), (65, 70)], [(143, 48), (142, 74)], [(82, 103), (83, 115)], [(125.5, 110), (126, 123)]):
        c.stroke(line(*st), INK, 1.1)
    _clock(c, 48, 66, 9, INK, '#ffffff', INK, -95, 120)
    _clock(c, 155, 56, 8.5, INK, '#ffffff', INK, -90, 58)
    # body line, thorax band, neck stalks, antennae
    c.stroke(curve((106, 47), (105.5, 82), (107, 114)), INK, 1.4)
    th = rrect(95, 40, 22, 7.5, 2)
    body(c, th, '#8a6a4a', line=INK, lw=1.4, grad=False)
    c.stroke(curve((101, 27), (103, 33), (105, 40)), INK, 1.3)
    c.stroke(curve((112, 26), (109, 33), (107, 40)), INK, 1.3)
    c.stroke(curve((97, 39), (88, 26), (78, 23.5), (72, 28), (76.5, 30.5)), INK, 1.3)
    c.stroke(curve((115, 38), (128, 23), (146, 16), (152, 18.5), (147.5, 22)), INK, 1.3)
    _clock(c, 107, 15.5, 12, INK, '#ffffff', INK, -95, 70, rim_w=1.6)


def edited(c):
    INK = '#121a3a'
    PALE, MID, DEEP = '#e6f6ff', '#8cc6f0', '#1d2f6e'
    GOLD, GOLD_D = '#ffd27a', '#b8873a'

    def wing(pts, t, key):
        p = smooth(pts, t=t)
        x0, y0, x1, y1 = p.bbox()
        if key == 'L':
            g = Rad(x1, y0 + 10, (x1 - x0) * 1.05, (0, PALE), (0.55, MID), (1, DEEP))
        else:
            g = Rad(x0, y0 + 10, (x1 - x0) * 1.05, (0, PALE), (0.55, MID), (1, DEEP))
        c.fill(p, g)
        with c.clip(p):
            crescent_fill(c, p, '#0e1847', -4, -4, a=0.45, soft=2)
            # fine scale pattern: concentric bands echoing clock rings
            cx = x1 if key == 'L' else x0
            for k in range(1, 6):
                c.stroke(circle(cx, y0 + 10, k * 14), '#ffffff', 0.6, a=0.25)
        c.stroke(p, INK, 1.7)
        return p

    # hindwings with long tails
    for pts, key in ((HIND_L, 'L'), (HIND_R, 'R')):
        wing(pts, 0.7, key)
    for pts, key in ((FORE_L, 'L'), (FORE_R, 'R')):
        p = wing(pts, 0.55, key)
        # gold leading-edge vein
        e = pts[:4]
        c.stroke(curve(*e), GOLD, 1.3, a=0.9)
    # tail-tip glints
    for (x, y) in ((86, 172), (124, 171)):
        with c.glow(2.5, a=0.9, tint='#9fe6ff'):
            c.fill(circle(x, y, 1.6), '#ffffff')
    # clock eyespots: gold rims, twelve ticks, no numbers
    _clock(c, 52, 66, 10.5, INK, '#fbf8ef', GOLD_D, -60, 150, rim_w=2.2, ticks=12, tick_col='#8a6a3a', glow='#ffe6a0')
    _clock(c, 157, 57, 10, INK, '#fbf8ef', GOLD_D, -120, 30, rim_w=2.2, ticks=12, tick_col='#8a6a3a', glow='#ffe6a0')
    for (x, y, r) in ((52, 66, 12.6), (157, 57, 12.1)):
        c.stroke(circle(x, y, r), GOLD, 1.0, a=0.8)

    # fuzzy body
    bd = smooth([(106, 44), (111, 52), (112, 80), (110, 104), (106.5, 116), (103, 104), (101, 80), (101.5, 52)], t=0.9)
    body(c, bd, '#3a4a8a', shade='#1d2752', light='#6d82c8', sd=(-2, -2), ld=(1, 1), line=INK, lw=1.4)
    with c.clip(bd):
        for y in range(60, 112, 8):
            c.stroke(curve((101, y), (106.5, y + 2), (112, y)), '#1d2752', 0.9, a=0.7)
    ruff = smooth([(93, 44), (100, 38), (106.5, 36.5), (113, 38), (120, 44), (114, 49), (106.5, 50.5), (99, 49)], t=0.8)
    body(c, ruff, '#f4f0ff', shade='#b9c3e6', sd=(-1.5, -1.5), line=INK, lw=1.3)
    for k in range(-3, 4):
        c.stroke(line((106.5 + k * 3.6, 46), (106.5 + k * 3.9, 50)), '#b9c3e6', 0.8)

    # feathery antennae
    for spine in ([(100, 38), (90, 26), (79, 22.5), (72.5, 27.5), (77, 30)],
                  [(113, 37), (127, 23), (145, 15.5), (152, 18.5), (147.5, 22.5)]):
        c.stroke(curve(*spine), INK, 1.4)
        pts = curve(*spine[:3]).points(10)[0]
        for i in range(1, len(pts) - 1, 2):
            x, y = pts[i]
            c.stroke(line((x, y), (x - 2.0, y - 2.5)), INK, 0.7)
            c.stroke(line((x, y), (x + 2.0, y - 2.2)), INK, 0.7)
    for (x, y) in ((77, 30), (147.5, 22.5)):
        with c.glow(2.0, a=0.9, tint=GOLD):
            c.fill(circle(x, y, 1.6), '#fff4d0')

    # the clock head
    c.stroke(curve((101, 27), (103, 33), (105, 38)), INK, 1.3)
    c.stroke(curve((112, 26), (109, 33), (107.5, 38)), INK, 1.3)
    _clock(c, 107, 17, 12.5, INK, '#fbf8ef', GOLD_D, -100, 64, rim_w=2.4, ticks=12, tick_col='#8a6a3a', glow='#bfe8ff')
    c.stroke(circle(107, 17, 14.4), GOLD, 1.0, a=0.8)
