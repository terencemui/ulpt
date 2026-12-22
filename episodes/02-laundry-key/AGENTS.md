# 02: The Laundry Key

Status: `done` (final ElevenLabs take A, voice "roblox", `eleven_v4`, 37.1 s, generated through the ElevenLabs MCP at the user's request on 2026-12-21; re-timed and muxed to `out/final.mp4`. Approved by the user 2026-12-21. Take B is kept in `scene/audio/elevenlabs/` as an alternative.)

ULPT (from r/UnethicalLifeProTips): buy a key for your building's washer/dryer control panel (not the coin box) and never pay for laundry again.

## Decisions
- Running machines without paying is theft of services in most places, which is over the series' "legal but sneaky" line. So the method stays vague (no where-to-buy, no model lookup), and the scheme backfires on Kevin: he spends $50 to save $2.50, and ends up paying anyway.
- Cast is Kevin and Daniel only. The landlord is never shown: each new lock is just there on the next cut.
- Draft 2 (user asked for more attention on the hook): the video opens mid-scheme, with the washer asking for $2.50 and Kevin answering with a key, and the brag comes second.
- Draft 3 (user): beginning condensed, coins line cut. The landlord adds a lock, Kevin buys a key, a bigger lock goes on the first lock, Kevin buys another key, and so on. Ending: Kevin pays $2.50 "like a f*cking animal", looping back to the first frame.
- Draft 4 (user): the f-bomb moves to the bigger-lock line, and the third lock is cut so the payoff comes sooner. Keys: $8, $12, $30 = $50.
- Draft 5 (user): cut Daniel being the seller of the keys and locks. The payoff is the $50-to-save-$2.50 math, then the callback.
- Draft 6 (user, after render round 1): cut the one-sock-per-machine bit. Kevin runs one normal load in one washer. The user asked for no new voice, so lines were only deleted and `vo.wav` was spliced from the existing take.
- Render round 3 (user): captions show every spoken word, 1-3 at a time, instead of key words only. Blurry text fixed: signs and screens are painted at higher resolution (`paintHD`), and captions have no shadow or wobble.

## Files
- `script.md`: beats, narration, captions. `vo-elevenlabs.txt`: the text for ElevenLabs.
- `scene/`: `scene.js` and its spec `ep02.roblox.json` (`"scene": "scene.js"`), `script.json` (the narration for the Kokoro draft and word timings), `timing.py` (writes the `T` cue block and the `CAPS` captions in `scene.js` from `audio/vo.words.json`). `audio/vo.wav` is the final ElevenLabs voice (from `audio/elevenlabs/takeA.mp3`; `takeB.mp3` is the alternative). The Kokoro draft is kept as `audio/vo_kokoro_draft.wav` and `audio/vo_kokoro_draft.words.json` (`audio/vo_kokoro.wav` is the uncut draft 5 take). Renders go to `out/` (git-ignored): `ep02.mp4` silent, `ep02-draft.mp4` with the draft voice, `final.mp4` with the final voice.
- The laundry room, keys, locks, laundry load and Daniel's post screen are built in `scene.js` (episode-only), per the rule that items stay in the episode until a second video reuses them.
- Re-time after a new take: `.venv/bin/python "$KIT/words.py" audio/vo.wav script.json`, then `python3 timing.py` (it prints the `hold` to set in the spec), then rebuild with `python3 ../../../assets/build.py ep02.roblox.json`.
