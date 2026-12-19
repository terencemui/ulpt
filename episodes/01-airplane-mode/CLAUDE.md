# 01: Airplane Mode

Status: `script-approved` (Version A locked 2026-12-19; next: Claude builds the scene with the Kokoro draft voice.)

ULPT: if you're stuck on an annoying call, put your phone on airplane mode instead of just hanging up. The other person sees "call failed" instead of "call ended".

## Decisions (from user)
- Caller is never shown: phone screens only, no Daniel needed.
- Kevin wins clean, no twist. Story-led, little explaining.
- Must-haves: "Call Failed" vs "Call Ended" screen close-up; deadpan "You're not rude. Your signal is." (second person per series rules)
- Script is the Version A rewrite (2026-12-19) of the "Rule One, Two, Three" take, picked over a Daniel-twist version. Caller is his aunt, off screen.
- Four f-bombs: user asked to keep them, over the series' 1-3 guide.
- Tip is unverified across phones: keep it as Kevin's confident claim. Use a generic phone UI, no real app branding.

## Files
- `script.md`, `vo-elevenlabs.txt`, `script.json`: the script, the ElevenLabs text and the word-timing text.
- `scene/` (not made yet): only a scene script (`scene.js`) and its spec (`"scene": "scene.js"`). No copy of the rigs or template. Build from `scene/` with `python3 ../../../assets/build.py <spec.json>` (the wrapper pastes in `assets/rigs.js` and `assets/sets/`). Use the shared `SETS.phone` and `SETS.kevins_car`; Ghost Kevin's look stays in this scene until a second episode reuses it.
