# assets

Everything here is in the `/animation-skills:roblox` style. See ADR 0001 (`docs/adr/0001-one-rig-source-inlined-at-build.md`) and the glossary in `CONTEXT.md`.

- `rigs.js` is the one shared source, in two parts: the **STYLE KIT** (a frozen, exact copy of the roblox skill v1.2.0 kit) and **ULPT CHARACTERS**, our layer (`makeKevin()`, `makeDaniel()`, Signature items and the series faces).
- Never edit the STYLE KIT part. Fixes to kit problems go in our layer as overrides. `build.py` stops the build if the frozen copy no longer matches the skill's kit.
- Taking a kit update is deliberate: diff the new skill kit against the frozen copy, swap it in, bump the version in `SKILL_DIR` in `build.py`, then re-render and approve the character sheet.
- `shell.html` is the shared page shell (head, canvas, the `__SPEC__`/`__DURATION__` placeholders). Episodes don't copy it.
- `build.py` is the build wrapper. It pastes `rigs.js` and the spec's scene into the shell, then runs the skill's own `build.py` on it. Same flags and spec fields (`--snap`, `hold`, `out`, captions), plus `"scene"`: the scene script, relative to the spec. Don't set `"template"`.
- An episode holds only its scene script and spec, e.g. `scene/scene.js` and `scene/ep.roblox.json` with `{"scene": "scene.js", "hold": 35, "out": "../out/ep.mp4"}`. Build it with `python3 <repo>/assets/build.py ep.roblox.json`.
- Character sheet: `sheet.scene.js` + `sheet.roblox.json`. Rebuild from this folder with `python3 build.py sheet.roblox.json` (add `--snap 0.3,2.9,3.5` for stills). The output goes to `sheet/`. A Rig change counts as done only once the user approves the re-rendered sheet.
- The assembled page and the skill's build cache go under the spec folder's `.work/ulpt/` (git-ignored, deletable). Snapshots go to `<out>.snaps/` (git-ignored).
- Tests: `python3 -m unittest assets/test_build.py` from the repo root (assembly and kit guard). Add `ULPT_SMOKE=1` for the `--snap` smoke build (a few seconds).
- Promote an episode-only Prop or Bit into `rigs.js` only when a second episode reuses it.

## Rigs
- Both return a normal `makeKid` rig, so `pose`, `POSES`, `mix` and `setFace` all work.
- Kevin: faded sage green hoodie (`#8fa58c`), blue lanyard and badge, short black hair, plain off-white sneakers.
- Daniel: red athletic tee, widened torso and arms, spiky hair, sunglasses up on his head, black and neon sneakers. `daniel.shaker` is a group in his right fist. It stands upright when the forearm points forwards (`armR: [10, 8, 80]`). Hide it with `daniel.shaker.visible = false`.
- Faces added to `FACES`: `deadpan`, `smug`, `panicked`, `frozen` (Kevin) and `smirk` (Daniel). Every kit face still works.

## Known rough edges
- Daniel's sunglasses are only seen from the front or 3/4. From the side they're a sliver.
- The face patch shows a skin-coloured edge on the side of the head in profile. That comes from the kit.
- The skill's `build.py` renders 4.4 s plus the spec's `hold`. For a 30-45 s episode, set `hold` (for example `"hold": 35`).
