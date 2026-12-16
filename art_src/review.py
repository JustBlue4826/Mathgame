"""
review.py - dev helper: render ids and build review sheets in ./_review/

    python review.py slime_pi abacus_bat        # sheet with both versions
    python review.py slime_pi --battle          # also battle-screen mocks
"""
import os
import sys
import importlib
import argparse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from spritekit import Canvas      # noqa: E402
from sprites import ALL           # noqa: E402
import devtools as D              # noqa: E402

OUT = os.path.join(HERE, '_review')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--battle', action='store_true')
    ap.add_argument('--k', type=int, default=3)
    ap.add_argument('--sil', action='store_true')
    ap.add_argument('--name', default=None)
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    ids = args.ids or list(ALL)
    items = []
    for sid in ids:
        mod = importlib.import_module('sprites.' + ALL[sid])
        for which in ('faithful', 'edited'):
            if not hasattr(mod, which):
                continue
            c = Canvas(*mod.SIZE)
            getattr(mod, which)(c)
            im = c.image()
            im.save(os.path.join(OUT, '%s_%s.png' % (sid, which)))
            items.append(('%s %s' % (sid, which[0].upper()), im))
            if args.battle and which == 'edited':
                D.battle([im], os.path.join(OUT, 'battle_%s.png' % sid))
    name = args.name or ('sheet_' + '_'.join(ids[:3]) + ('_etc' if len(ids) > 3 else ''))
    D.sheet(items, os.path.join(OUT, name + '.png'), k=args.k, cols=2, sil=args.sil)
    print('ok', name)


if __name__ == '__main__':
    main()
