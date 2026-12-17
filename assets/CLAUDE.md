# assets

Everything here is in the `/animation-skills:roblox` style. See ADR 0001 (`docs/adr/0001-one-rig-source-inlined-at-build.md`) and the glossary in `CONTEXT.md`.

- `rigs.js` is the one shared source, in two parts: the **STYLE KIT** (a frozen, exact copy of the roblox skill v1.2.0 kit) and **ULPT CHARACTERS**, our layer (`makeKevin()`, `makeDaniel()`, Signature items and the series faces).
- Never edit the STYLE KIT part. Fixes to kit problems go in the marked **KIT OVERRIDES** part of our layer (re-check each one after a kit upgrade). `build.py` stops the build if the frozen copy no longer matches the skill's kit.
- Taking a kit update is deliberate: diff the new skill kit against the frozen copy, swap it in, bump the version in `SKILL_DIR` in `build.py`, then re-render and approve the character sheet.
- `shell.html` is the shared page shell (head, canvas, the `__SPEC__`/`__DURATION__` placeholders). Episodes don't copy it.
- `build.py` is the build wrapper. It pastes `rigs.js`, every `sets/*.js` and the spec's scene into the shell, then runs the skill's own `build.py` on it. Same flags and spec fields (`--snap`, `hold`, `out`, captions), plus `"scene"`: the scene script, relative to the spec. Don't set `"template"`.
- An episode holds only its scene script and spec, e.g. `scene/scene.js` and `scene/ep.roblox.json` with `{"scene": "scene.js", "hold": 35, "out": "../out/ep.mp4"}`. Build it with `python3 <repo>/assets/build.py ep.roblox.json`.
- Character sheet: `sheet.scene.js` + `sheet.roblox.json`. Rebuild from this folder with `python3 build.py sheet.roblox.json` (add `--snap 0.2,0.6,1.0,1.4,1.8,2.2,2.9,3.45,5.0,5.5,6.4,7.6,9.0,10.6` for stills: the six faces from the front (0.4 s each), 3/4, profile, back-to-3/4 hold (Kevin angry then squint, Daniel smirk then annoyed), Kevin's then Daniel's profile close-up, then from 8.2 s each Rig holds a test block in each Grip while pointing, then jogging). The output goes to `sheet/`. A Rig change counts as done only once the user approves the re-rendered sheet.
- The assembled page and the skill's build cache go under the spec folder's `.work/ulpt/` (git-ignored, deletable). Snapshots go to `<out>.snaps/` (git-ignored).
- Tests: `python3 -m unittest assets/test_build.py` from the repo root (assembly, kit guard, Set specs, and `--snap` smoke builds of the Character sheet and the placeholder Set sheet; about 10 s).
- Promote an episode-only Prop or Bit into `rigs.js` only when a second episode reuses it. Exception (ADR 0002): the Sets and Props of T06–T14 are built ahead into `sets/`.

## Sets and the Set sheet
- Each Set or Prop is one file, `sets/<name>.js`, that registers `SETS.<name> = { make(scene), ... }`. `build.py` pastes every `sets/*.js` in after `rigs.js`, so every episode can call `SETS.<name>.make(scene)`. A Set file only registers; it builds nothing until `make` is called.
- Set sheet: `setsheet.scene.js` shows one Set or Prop, picked by the spec's `"set"`: a slow orbit for 6 s, then the 9:16 episode framing to the end, with Kevin (deadpan) and Daniel (smirk) standing in it for scale. The skill prints `note: ignoring unknown spec fields: set`; that's expected, the field still reaches the page.
- Add a Set or Prop (only new files, so parallel branches merge cleanly; don't edit another Set's files or `setsheet.scene.js`):
  1. Pick `<name>`: a JS identifier, snake_case (`parking_lot`, not `parking-lot`). Copy `sets/placeholder.js` to `sets/<name>.js`, rename `SETS.placeholder` to `SETS.<name>` and write `make(scene)`. The other fields are optional framing for the sheet (commented in the placeholder): `prop: true` gives a Prop a plain floor and a full orbit; `stage` (makeStage options), `cast` (Kevin's and Daniel's `[x, z]`), `orbit` and `shot`.
  2. Copy `sets/placeholder.roblox.json` to `sets/<name>.roblox.json` and set `"set": "<name>"` and `"out": "../sheet/sets/<name>.mp4"`. Keep `"scene": "../setsheet.scene.js"` and `"hold": 4.6` (9 s).
  3. Stills while building: `python3 assets/build.py assets/sets/<name>.roblox.json --snap 0.5,3,7` (two orbit views, then the episode framing). Snapshots go to `sheet/sets/<name>.snaps/`.
  4. Render: `python3 assets/build.py assets/sets/<name>.roblox.json`. Output: `sheet/sets/<name>.mp4` and `sheet/sets/<name>.sheet.jpg`. Commit both.
  5. Run the tests (`test_build.py` checks each `sets/*.roblox.json` names its own file and output).
- Every `sets/*.js` shares one page with all the others and with every episode, so a Set file declares nothing at the top level: keep helpers inside `make` (or as fields of `SETS.<name>`). A top-level `const` clashing with another Set's, or a throw at load, breaks every build.
- A Set or Prop change counts as done only once the user approves its re-rendered Set sheet.
- `placeholder` is the kit's `makeRoom`, kept as the example to copy.
- `apartment` (T08): Kevin's apartment, the kit's room made smaller and sparse: worn couch (left), cheap desk with laptop and chair (right), one window, cardboard-box side table. Couch seat y 1.6 at x -4.4; desk top y 2.36 at x 4.8; back wall z -9.
- `phone` (Prop): `hold(K.gripR, SETS.phone.makePhone('incoming'))`, then `phone.setScreen(name)`; names in `SETS.phone.SCREENS`. The screen faces the holder; turn it to camera with `phone.rotation.y = Math.PI`. Its `make` is only the sheet's showcase.
- Optional `sheet(t, { kevin, daniel, camera })` on a Set: called each frame after the sheet's own posing and camera, so a Set can sit the cast or show extra framings (lengthen its spec's `hold` to fit).
- `kevins_car` (T07): Kevin's beat-up car (a Prop), shown on a street. `SETS.kevins_car.car(parent)` builds just the car (`{ root, wheel, phoneSpot }`), `drive(t)` seats a Rig at the wheel (add its root to `car.root`), `frame(camera, car, 'windshield' | 'side')` sets the 9:16 framings. Sheet: orbit, windshield from 6 s, side window from 9.5 s, phone in Kevin's hand from 11.5 s (13.5 s).
- `store_counter` (T10): a returns desk: teal counter (top y 3.1, z -3.4) with a register, card reader, bell and a returned box; RETURNS and "NO RECEIPT? NO RETURN." signs on the back wall (z -9). Grip Props on their own: `hold(K.gripR, SETS.store_counter.makeReceipt())`, `hold(K.gripL, SETS.store_counter.makeCash())`, printed on both faces. Its `sheet` hook puts them in Grips.
- `cafe_counter` (T12): a fast-food counter: red order counter (top y 2.7, z -4.6) with a till and a FREE REFILLS drink fountain, a MENU board on the back wall (z -10), and a condiment station out front (top y 2.4 at (-3.8, 1.6)) with napkins, ketchup and mustard pumps, straws, lids and a row of cups (`make().cups`; hide one when Kevin takes it). The cup works on its own: `hold(K.gripL, SETS.cafe_counter.cup()).position.y = SETS.cafe_counter.CUP_GRIP`. Sheet: Kevin takes a cup at the station from 9 s (13 s).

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
