# Sets and Props for T06–T14 are built into the shared source ahead of their second use

Our rule is to keep an episode-only Prop or Set in its episode and promote it to the shared source only when a second video reuses it. The Sets and Props in T06–T14 (phone, car, apartment, supermarket, store counter, gym, café, office, parking lot) are an exception: we build them into the shared source now, before any episode uses them, because they are the series' recurring places and objects, and building them once, reviewed on the Set sheet, is cheaper than building them inside an episode and moving them later.

Each Set or Prop lives in its own file, `assets/sets/<name>.js`, which registers itself as `SETS.<name>`, with its own Set sheet spec, `assets/sets/<name>.roblox.json`, rendering to its own `assets/sheet/sets/<name>.mp4`. `build.py` pastes every `sets/*.js` into the page right after `rigs.js`, so the shared source from ADR 0001 is now `rigs.js` plus `sets/`. One file per Set means the nine tickets can be built in parallel branches that only add files, and never edit the same lines or overwrite each other's renders.

## Consequences

- A Set or Prop change counts as done only once the user approves its re-rendered Set sheet, the same rule as Rigs and the Character sheet.
- Every build carries every Set's code, used or not. It costs only page size: a Set builds nothing until a scene calls its `make`.
- The "promote on second use" rule still holds for everything else an episode makes.
