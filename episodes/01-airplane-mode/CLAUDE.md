# 01: Airplane Mode

Status: `awaiting-final-vo` (animation and phone Set sheet approved 2026-12-19. Waiting on the user: ElevenLabs take from `vo-elevenlabs.txt` at `scene/audio/vo.wav`. Then: `words.py` on it, `python3 timing.py`, set the spec's `hold` to the voice end + ~0.45 - 4.4, rebuild, mux `final.mp4`.)

ULPT: if you're stuck on an annoying call, put your phone on airplane mode instead of just hanging up. The other person sees "call failed" instead of "call ended".

## Decisions (from user)
- Caller is never shown: phone screens only, no Daniel needed.
- Kevin wins clean, no twist. Story-led, little explaining.
- No Ghost Kevin (cut after the first draft render, 2026-12-19: nothing in the narration explained it).
- Must-haves: "Call Failed" vs "Call Ended" screen close-up; deadpan "You're not rude. Your signal is." (second person per series rules)
- Script is the Version A rewrite (2026-12-19) of the "Rule One, Two, Three" take, picked over a Daniel-twist version. Caller is his aunt, off screen.
- Four f-bombs: user asked to keep them, over the series' 1-3 guide.
- Tip is unverified across phones: keep it as Kevin's confident claim. Use a generic phone UI, no real app branding.

## Files
- `script.md`, `vo-elevenlabs.txt`, `script.json`: the script, the ElevenLabs text and the word-timing text.
- `scene/`: `scene.js` and its spec `ep01.roblox.json` (`"scene": "scene.js"`); `audio/` holds the Kokoro draft (`vo.wav`) and its word timings (`vo.words.json`). Renders go to `out/` (git-ignored): `ep01.mp4` silent, `ep01-draft.mp4` with the draft voice. No copy of the rigs or template. Build from `scene/` with `python3 ../../../assets/build.py <spec.json>` (the wrapper pastes in `assets/rigs.js` and `assets/sets/`). Use the shared `SETS.phone` and `SETS.kevins_car`.
