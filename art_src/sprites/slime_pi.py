"""Pi Slime  -  170 x 150  (ref: pi_slime_ref.PNG)"""
from spritekit import *
import glyphs as G

ID = 'slime_pi'
SIZE = (170, 150)

# dome traced from the reference, in canvas units
DOME = [(88, 16), (112, 23), (130, 36), (146, 57), (156, 76), (160.5, 96),
        (160, 112), (140, 122), (110, 129), (80, 131.5), (52, 131), (30, 125),
        (14, 115), (8.5, 102), (13, 84), (22, 64), (36, 43), (56, 26)]


def faithful(c):
    INK = '#14161c'
    dome = smooth(DOME, t=0.9)
    c.fill(dome, '#5ECAF9')
    # the sketch's darker blue wash on the left / bottom-left edge
    crescent_fill(c, dome, '#3377F6', 16, -6, a=0.95, soft=5)
    c.stroke(dome, INK, 1.9)
    G.draw(c, 'pi', 85.5, 35.5, 19, INK, 1.9)
    c.stroke(line((61, 46), (61.3, 81)), INK, 1.7)
    c.stroke(line((109.6, 43), (109.2, 79)), INK, 1.7)
    c.stroke(line((80.5, 108.5), (85.8, 101), (91.5, 107.5)), INK, 1.6, join='miter')


def edited(c):
    LINE = '#13204a'
    TOP, MID, LOW = '#86E2FF', '#3F9BF2', '#2A62D8'
    # slightly squashed, jiggly dome with a soft wavy foot
    pts = [(86, 18), (110, 22), (130, 34), (146, 53), (156, 74), (161, 96),
           (161, 113), (150, 123), (128, 129), (104, 132), (80, 133), (56, 132),
           (34, 128), (17, 120), (9, 106), (12, 86), (21, 64), (36, 42), (58, 26)]
    dome = smooth(pts, t=0.95)

    # droplets beside the foot (behind the body)
    for (x, y, r) in [(158, 128, 4.2), (14, 129, 3.0), (165, 121, 2.0)]:
        body(c, circle(x, y, r), MID, shade=LOW, light='#c9f4ff', line=LINE, lw=1.4,
             sd=(-1.2, -1.2), ld=(1, 1), grad=False)

    c.fill(dome, Lin(40, 20, 130, 135, (0, TOP), (0.45, MID), (1, LOW)))
    # deep core (fake translucency)
    with c.clip(dome):
        with c.blurred(9, a=0.55):
            c.fill(ellipse(96, 104, 46, 22), '#1d47b8')
        # cel shadow (lower right) and bounce light along that edge
        crescent_fill(c, dome, '#2251c4', -9, -8, a=0.85, soft=2.2)
        crescent_fill(c, dome, '#8af0ff', -2.2, -2.2, a=0.75)
        # inner light near the top-left (subsurface)
        with c.blurred(7, a=0.55):
            c.fill(ellipse(66, 46, 34, 22, -25), '#d8fbff')
        # bubbles
        for (x, y, r, a) in [(134, 70, 3.2, .55), (126, 84, 1.8, .5), (40, 96, 2.2, .45), (146, 98, 1.4, .5)]:
            c.stroke(circle(x, y, r), '#e8fdff', 0.9, a=a)
            c.fill(circle(x - r * .35, y - r * .35, r * .3), '#ffffff', a=a)
        # glowing pi, mid-turn, with two motion arcs
        with c.glow(3.2, a=0.9, tint='#9ff3ff'):
            G.draw(c, 'pi', 84, 40, 22, '#f2feff', 2.6, rot=-14)
        c.stroke(P().arc(84, 40, 17, 9, 200, 250, connect=False), '#d6faff', 1.2, a=0.7)
        c.stroke(P().arc(84, 40, 17, 9, 20, 70, connect=False), '#d6faff', 1.2, a=0.7)
    c.stroke(dome, LINE, 2.1)

    # speculars
    spec(c, 50, 44, 11, 4.6, rot=-48, a=0.95)
    spec(c, 37, 62, 2.6, 2.6, a=0.9)
    spec(c, 118, 30, 5, 1.7, rot=18, a=0.45)

    # face, nudged left toward the player
    for ex, top in ((58, 56), (98, 54)):
        eye = rrect(ex - 2.6, top, 5.2, 24, 2.6)
        c.fill(eye, Lin(0, top, 0, top + 24, (0, '#0f1b44'), (1, '#1a2f72')))
        c.fill(ellipse(ex - 0.6, top + 5, 1.5, 2.6), '#ffffff')
    for bx in (48, 108):
        c.fill(ellipse(bx, 89, 7.5, 3.2), '#ff9ccf', a=0.42)
    c.stroke(line((72.5, 97), (78, 91.5), (83.5, 97)), '#0f1b44', 1.9, join='round')
