# art_src — code-drawn sprites

Every enemy sprite in `assets/entities/` is drawn by the Python in this folder,
so any sprite can be re-rendered, recoloured or tweaked exactly.

## Where the files go

| Version  | What it is                                         | Path                                     |
|----------|----------------------------------------------------|------------------------------------------|
| edited   | cleaned-up, game-ready (what the game loads)       | `assets/entities/<id>_idle.png`          |
| faithful | drawn to match the reference sketch as closely as possible | `assets/entities/faithful/<id>_idle.png` |

To use a faithful version in the game, copy it up one folder (replacing the edited one).
The game only looks at `assets/entities/`, so the `faithful/` folder is ignored until you do.

## Re-rendering

```
pip install pycairo numpy pillow scipy
python art_src/render.py                    # all sprites, both versions
python art_src/render.py null archon        # only these ids
python art_src/render.py --only edited      # only the edited set
```

`python art_src/review.py <ids> --battle` writes preview sheets and battle-screen mockups to `art_src/_review/`.

## Layout

* `spritekit.py`: drawing toolkit. Shapes are drawn on a 4× supersampled canvas
  (using final-pixel coordinates) and averaged down in linear light on save.
  It covers cel shading lit from the upper left, glow, textures and paths.
* `glyphs.py`: hand-built vector math glyphs (π, Σ, ÷, ×, numerals, …), so no fonts are needed.
* `sprites/<id>.py`: one file per enemy, with `SIZE`, `faithful(c)` and `edited(c)`.
* `devtools.py`: reference-grid overlays, contact sheets, the silhouette test and battle mockups.

## Notes

* Sizes match `USERGUIDES/Art_manifest.txt` exactly. Sprites are transparent with no
  baked ground shadow, lit from the upper left. Faces and heads point left where the design has a facing.
* `sand_worm` has only an edited version. Its reference looks like a sprite from another
  game, so it was designed from the manifest brief instead.
* `rune_cat` faithful is an original drawing of the same subject (a seated temple-cat statue).
  It is not a copy of the reference picture, which is a published tutorial drawing.
