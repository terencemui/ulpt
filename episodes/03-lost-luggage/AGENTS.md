# 03: Lost Luggage

Status: `done` (final ElevenLabs take B, voice "roblox", `eleven_v4`, 44.9 s, generated 2026-12-22; muxed to `out/final.mp4`. Approved by the user 2026-12-22. Take A is kept in `scene/audio/elevenlabs/` as an alternative.)

ULPT (from r/UnethicalLifeProTips): when an airline delays your luggage, get a case number at the baggage desk, buy what you need, keep the receipts, and claim it back as "reasonable expenses".

## Decisions
- The tip is legal as told: the bag really is late, the purchases and receipts are real, and the airline decides what is reasonable. Kevin never lies to the airline, hides a bag or fakes a receipt. In the ending he only hopes the bag gets lost again.
- The tip's $4,700 maximum is left out: the DOT page blocked automated reading, so the figure is unchecked, and the story doesn't need it.
- Draft 2 (user didn't like the ending): the second trip and the Daniel twist are cut. Kevin won't pay $40 for a second bag, so he wears everything home, checks the old bag and hopes.
- Draft 3 (user): the hiking boots become ski goggles, in June, and one of the two hats is a big cowboy hat (the backup hat).
- Draft 4 (user): Daniel is cut. Script approved 2026-12-22. The user asked for one run to the end, using ElevenLabs straight away, so there is no Kokoro draft and no draft-video approval.
- No real airline names or logos.
- Cast is Kevin only. Desk staff and other passengers stay off screen.

## Files
- `script.md`: shots and narration. `vo-elevenlabs.txt`: the text for ElevenLabs.
- `scene/`: `scene.js` and its spec `ep03.roblox.json`, `script.json` (narration for word timings), `timing.py` (writes the `T` cues and `CAPS` captions into `scene.js` from `audio/vo.words.json`). `audio/vo.wav` is take B; `audio/elevenlabs/takeA.mp3` is the alternative (45.1 s, "wear it" is slurred). There is no Kokoro draft. Renders go to `out/` (git-ignored): `ep03.mp4` silent, `final.mp4` with the voice.
- Episode-only, built in `scene.js`: the baggage claim (belt, chutes, desk, bench), Kevin's shirt, sneakers, ski goggles, cap and cowboy hat, the suitcase, slip, phone screens, receipt and fee sign. The store's RETURNS signs and the office whiteboard are covered by boards in the scene; the shared Sets are unchanged.
- To switch takes: `ep.py use <episode> A`, then `ep.py render <episode> final`.
