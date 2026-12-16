# assets

Everything here is in the `/animation-skills:roblox` style. See ADR 0001 (`docs/adr/0001-one-rig-source-inlined-at-build.md`) and the glossary in `CONTEXT.md`.

- `rigs.js` is the one shared source, in two parts: the **STYLE KIT** (a frozen, exact copy of the roblox skill v1.2.0 kit) and **ULPT CHARACTERS**, our layer (`makeKevin()`, `makeDaniel()`, Signature items and the series faces).
- Never edit the STYLE KIT part. Fixes to kit problems go in the marked **KIT OVERRIDES** part of our layer (re-check each one after a kit upgrade). `build.py` stops the build if the frozen copy no longer matches the skill's kit.
- Taking a kit update is deliberate: diff the new skill kit against the frozen copy, swap it in, bump the version in `SKILL_DIR` in `build.py`, then re-render and approve the character sheet.
- `shell.html` is the shared page shell (head, canvas, the `__SPEC__`/`__DURATION__` placeholders). Episodes don't copy it.
- `build.py` is the build wrapper. It pastes `rigs.js` and the spec's scene into the shell, then runs the skill's own `build.py` on it. Same flags and spec fields (`--snap`, `hold`, `out`, captions), plus `"scene"`: the scene script, relative to the spec. Don't set `"template"`.
- An episode holds only its scene script and spec, e.g. `scene/scene.js` and `scene/ep.roblox.json` with `{"scene": "scene.js", "hold": 35, "out": "../out/ep.mp4"}`. Build it with `python3 <repo>/assets/build.py ep.roblox.json`.
- Character sheet: `sheet.scene.js` + `sheet.roblox.json`. Rebuild from this folder with `python3 build.py sheet.roblox.json` (add `--snap 0.2,0.6,1.0,1.4,1.8,2.2,2.9,3.45,5.0,5.5,6.4,7.6,9.0,10.6` for stills: the six faces from the front (0.4 s each), 3/4, profile, back-to-3/4 hold (Kevin angry then squint, Daniel smirk then annoyed), Kevin's then Daniel's profile close-up, then from 8.2 s each Rig holds a test block in each Grip while pointing, then jogging). The output goes to `sheet/`. A Rig change counts as done only once the user approves the re-rendered sheet.
- The assembled page and the skill's build cache go under the spec folder's `.work/ulpt/` (git-ignored, deletable). Snapshots go to `<out>.snaps/` (git-ignored).
- Tests: `python3 -m unittest assets/test_build.py` from the repo root (assembly, kit guard and a `--snap` smoke build of the sheet; a few seconds).
- Promote an episode-only Prop or Bit into `rigs.js` only when a second episode reuses it.

## Rigs
- Both return a normal `makeKid` rig, so `pose`, `POSES`, `mix` and `setFace` all work.
- Kevin: faded sage green hoodie (`#8fa58c`), blue lanyard and badge, short black hair, plain off-white sneakers.
- Daniel: red athletic tee, widened torso and arms, spiky hair, sunglasses up on his head, black and neon sneakers. `daniel.shaker` sits on his right Grip. It stands upright when the forearm points forwards (`armR: [10, 8, 80]`). Hide it with `daniel.shaker.visible = false`.
- Grips: every Rig has `K.gripL` and `K.gripR`, one in each fist, riding the forearm through every Pose. Put an item in one with `hold(K.gripR, phone)` (it drops whatever was there; `hold(grip, null)` empties it). Same orientation on every hand: the item's +y points out of the front of the fist, so it stands upright when the forearm points forwards. Two-handed holds are up to the scene. `hold` clears everything on the Grip, so putting something in Daniel's right hand drops the shaker; put it back with `hold(daniel.gripR, daniel.shaker)` (`visible` alone won't). Daniel's arms are scaled 1.08, so a held item looks 8% bigger on him.
- Kit override (face edge): wraps `makeKid` so hair, hats and kit glasses don't cast shadows, so the hair's noisy shadow edge no longer shows on the side of the head in profile. The head still casts.
- Faces added to `FACES`: `deadpan`, `smug`, `panicked`, `frozen`, `angry`, `squint` (Kevin) and `smirk`, `annoyed` (Daniel, `annoyed` for when Kevin beats him). `panicked` is a wide-eyed clenched grimace glancing away, so it no longer copies the kit's yelling `scared`. Every kit face still works.
- `squint` uses a new eye type, `eyes: 'squint'` (two narrow slits). The kit draws no eyes for a type it doesn't know, so our layer wraps `faceTexture` and paints the slits on top.

## Known rough edges
- Daniel's sunglasses are only seen from the front or 3/4. From the side they're a sliver.
- The skill's `build.py` renders 4.4 s plus the spec's `hold`. For a 30-45 s episode, set `hold` (for example `"hold": 35`).
