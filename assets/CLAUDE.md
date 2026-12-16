# assets

Everything here is in the `/animation-skills:roblox` style.

- `template.html` is the skill's template in three parts: **STYLE KIT** (the skill's code, unchanged), **ULPT CHARACTERS** (`makeKevin()`, `makeDaniel()` and the series faces), and **SCENE** (a character sheet).
- The template is one inline module, so the rigs can't be imported. An episode copies `template.html` next to its spec, keeps STYLE KIT and ULPT CHARACTERS, and replaces SCENE. Rig fixes go here first, then into each episode's copy.
- Rebuild the sheet from this folder: `python3 "$SKILL_DIR/build.py" sheet.roblox.json` (add `--snap 0.3,2.9,3.5` for stills). The output goes to `sheet/`. `.work/` is the build cache and can be deleted.

## Rigs
- Both return a normal `makeKid` rig, so `pose`, `POSES`, `mix` and `setFace` all work.
- Kevin: faded sage green hoodie (`#8fa58c`), blue lanyard and badge, short black hair, plain off-white sneakers.
- Daniel: red athletic tee, widened torso and arms, spiky hair, sunglasses up on his head, black and neon sneakers. `daniel.shaker` is a group in his right fist. It stands upright when the forearm points forwards (`armR: [10, 8, 80]`). Hide it with `daniel.shaker.visible = false`.
- Faces added to `FACES`: `deadpan`, `smug`, `panicked`, `frozen` (Kevin) and `smirk` (Daniel). Every kit face still works.

## Known rough edges
- Daniel's sunglasses are only seen from the front or 3/4. From the side they're a sliver.
- The face patch shows a skin-coloured edge on the side of the head in profile. That comes from the kit.
- The skill's `build.py` renders 4.4 s plus the spec's `hold`. For a 30-45 s episode, set `hold` (for example `"hold": 35`).
