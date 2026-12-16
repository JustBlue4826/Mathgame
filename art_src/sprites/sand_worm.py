"""Sand Worm of Force  -  250 x 190
sand_worm_ref.png appears to be a sprite from an existing game, so there is no
'faithful' copy of it here - this is an original design from the manifest brief:
an armoured worm arcing up from the sand, bronze plates, amber seams, and a
smooth ringed mouth of interlocking plates (no teeth)."""
import math
import random
from spritekit import *

ID = 'sand_worm'
SIZE = (250, 190)

SPINE = [(191, 178), (188, 152), (180, 116), (166, 84), (146, 60), (120, 48), (95, 52), (76, 66), (63, 84)]
WID = [50, 49, 47, 45, 43, 41, 40, 41, 44]


def edited(c):
    INK = '#24140a'
    BR, BR_D, BR_L = '#b9783a', '#6e4019', '#f0b36e'
    AM, AM_HI = '#ffb347', '#fff0c0'
    SAND, SAND_D, SAND_L = '#e2bf82', '#b28a4e', '#f6deae'

    worm = limb(SPINE, WID, n=80)
    body(c, worm, BR, shade=BR_D, light=BR_L, sd=(-7, -6), ld=(3, 3), light_a=0.55)
    texture(c, worm, '#3a2008', a=0.3, cell=1.8, seed=31, op='soft')
    # plate rings with glowing amber seams
    pts = smooth(SPINE, closed=False).points(40)[0]
    dist = [0.0]
    for i in range(1, len(pts)):
        dist.append(dist[-1] + math.dist(pts[i - 1], pts[i]))
    with c.clip(worm):
        s = 18.0
        while s < dist[-1] - 14:
            j = next(i for i, d in enumerate(dist) if d >= s)
            x, y = pts[j]
            a, b = pts[max(0, j - 1)], pts[min(len(pts) - 1, j + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            L = math.hypot(dx, dy) or 1
            nx, ny = -dy / L, dx / L
            seam = curve((x + nx * 30, y + ny * 30), (x + dx / L * 3, y + dy / L * 3), (x - nx * 30, y - ny * 30))
            c.stroke(seam.move(-1.4, -1.4), BR_L, 1.8, a=0.7)          # plate lip catching the light
            with c.glow(2.2, a=0.9, tint=AM):
                c.stroke(seam, AM_HI, 1.2)
            c.stroke(seam.move(1.2, 1.2), BR_D, 1.4, a=0.8)
            # rivets on each plate
            for k in (-0.55, 0.0, 0.55):
                rx, ry = x - dx / L * 7 + nx * 20 * k, y - dy / L * 7 + ny * 20 * k
                c.fill(circle(rx, ry, 1.3), BR_L)
                c.stroke(circle(rx, ry, 1.3), INK, 0.6)
            s += 16
    c.stroke(worm, INK, 2.0)

    # the head: a smooth ringed mouth of interlocking plates, facing down-left
    hx, hy = 56, 92
    ang = -35
    mouth = ellipse(hx, hy, 23, 17, ang)
    body(c, mouth, BR, shade=BR_D, light=BR_L, sd=(-3, -3), ld=(2, 2), light_a=0.6, line=INK, lw=1.8)
    for k, (rx, ry) in enumerate(((18, 13), (13, 9.5), (8.5, 6))):
        ring = ellipse(hx + 1.2 * k, hy + 0.8 * k, rx, ry, ang)
        c.fill(ring, darken(BR, 0.18 + 0.16 * k))
        c.stroke(ring, INK, 1.2)
        # interlocking plate joints (iris leaves), no teeth
        for j in range(8):
            t = math.radians(j * 45 + k * 22)
            cs, sn = math.cos(math.radians(ang)), math.sin(math.radians(ang))
            ex, ey = rx * math.cos(t), ry * math.sin(t)
            px, py = hx + 1.2 * k + ex * cs - ey * sn, hy + 0.8 * k + ex * sn + ey * cs
            ix, iy = hx + 1.2 * k + 0.6 * (ex * cs - ey * sn), hy + 0.8 * k + 0.6 * (ex * sn + ey * cs)
            c.stroke(line((px, py), (ix, iy)), darken(BR, .5), 0.8, a=0.8)
    with c.glow(4, a=1.0, tint=AM):
        c.fill(ellipse(hx + 3.6, hy + 2.4, 4, 3, ang), AM_HI)
    # sensor nodes along the head's crown
    for (x, y) in ((76, 70), (84, 63), (69, 79)):
        with c.glow(2, a=1.0, tint=AM):
            c.fill(circle(x, y, 2.0), AM_HI)
        c.stroke(circle(x, y, 2.0), INK, 0.7)

    # sand mound it bursts from, with grains sliding off
    mound = smooth([(116, 186), (128, 172), (150, 160), (182, 153), (214, 156), (236, 165), (246, 176), (243, 185.5), (180, 187), (130, 187.5)], t=0.7)
    body(c, mound, SAND, shade=SAND_D, light=SAND_L, sd=(-5, -4), ld=(2, 2), light_a=0.6, line=INK, lw=1.6)
    texture(c, mound, '#7a5422', a=0.35, cell=1.2, seed=33, op='soft', speck=1.0)
    with c.clip(mound):
        for k in range(4):
            c.stroke(curve((128 + k * 14, 184), (170 + k * 8, 168 - k * 2), (238, 177 - k)), SAND_D, 0.9, a=0.6)
    rng = random.Random(5)
    for _ in range(60):
        x = rng.uniform(150, 215)
        y = rng.uniform(120, 158)
        if abs(x - 186) < 22 and y > 128:
            c.fill(circle(x + rng.uniform(-8, 8), y, rng.uniform(0.5, 1.3)), rng.choice((SAND_L, SAND)), a=0.85)
