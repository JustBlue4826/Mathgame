"""
render.py - draw the sprites to PNG.

    python render.py                       # every sprite, both versions
    python render.py slime_pi null         # just these ids
    python render.py --out ../assets/entities

Edited versions are written to   <out>/<id>_idle.png          (what the game loads)
Faithful versions are written to <out>/faithful/<id>_idle.png
"""
import os
import sys
import importlib
import argparse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from spritekit import Canvas            # noqa: E402
from sprites import ALL                 # noqa: E402


def render(mod, which):
    w, h = mod.SIZE
    c = Canvas(w, h)
    getattr(mod, which)(c)
    return c


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--out', default=os.path.join(HERE, '..', 'assets', 'entities'))
    ap.add_argument('--only', choices=['edited', 'faithful'])
    args = ap.parse_args(argv)
    ids = args.ids or list(ALL)
    os.makedirs(os.path.join(args.out, 'faithful'), exist_ok=True)
    for sid in ids:
        mod = importlib.import_module('sprites.' + ALL[sid])
        for which in ('edited', 'faithful'):
            if args.only and which != args.only:
                continue
            if not hasattr(mod, which):
                continue
            c = render(mod, which)
            sub = '' if which == 'edited' else 'faithful'
            path = os.path.join(args.out, sub, '%s_idle.png' % mod.ID)
            c.save(path)
            print('wrote', os.path.relpath(path))


if __name__ == '__main__':
    main()
