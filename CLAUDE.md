# ULPT: Unethical Life Pro Tips (Kevin)

Animated short-form video series. Each video is a script explaining one "unethical life pro tip", in the spirit of r/UnethicalLifeProTips, acted out by Kevin and narrated in the second person ("you"). Animations are made in code with three.js via `/animation-skills:roblox`. Roblox style only: every asset and episode uses it.

## Main character: Kevin
- 30-year-old Asian man.
- Obsessed with saving time and money. Frugal at all costs.
- Comedic engine: **deadpan and serious**, plus **smug genius**. He delivers absurdly cheap schemes with total sincerity.
- Frugality is his own quirk. It is not tied to his ethnicity. No ethnic stereotypes in design, voice, or jokes.
- **Look:** faded sage green hoodie, free conference lanyard, short black hair, plain sneakers. Slightly worn but proud. Drives a beat-up car.
- **Expressions:** smug, deadpan, panicked, frozen, angry, squint.
- **Voice:** deadpan narrator in the second person, present tense, in the style of a serious tutorial. The narration tells the viewer what "you" do ("You open his banking app."), and Kevin on screen is "you". Never "I".

## Antagonist: Daniel
- Also Asian. Kevin's rival and foil.
- A gym-bro influencer: tight athletic shirt, sunglasses on his head, protein shaker. The flashy opposite of Kevin.
- Plays the same games as Kevin and can turn them back on him.
- **Expressions:** smirk, annoyed.
- Same rule as Kevin: no ethnic stereotypes. The rivalry comes from character, not culture.

## Cast and narration rules
- Cast so far: Kevin and Daniel only. No supporting cast yet; characters outside this pair stay off screen unless a script needs them.
- Characters never speak. The second-person voiceover carries the story, and captions are 1-3 words. What others say is reported in the narration ("He says, see?").
- Silent beats are fine and often funnier than narrating them.

## Tone
- **Profanity:** light swearing (around 1-3 f-bombs per video) is allowed in the narration. **On-screen captions must always censor it** with an asterisk: `F*CK`, `F*CKING`, `F*CKED`, never the full word. `script.md` and caption text use the censored form. `vo-elevenlabs.txt` and `script.json` (used for word timing against the audio) keep the real spelling so the voice says it. When matching caption timings to words, map `F*CKING` to the spoken "fucking".
- Slightly humorous and tongue-in-cheek, but the advice itself is delivered seriously.
- Tips are **petty and gray-area**: legal but sneaky. Loopholes, free samples, return policies, haggling, and similar. Nothing illegal, harmful, or fraudulent. This keeps the channel monetizable and platform-safe.
- When a tip edges toward real wrongdoing (for example, leaving a note after a bump), keep the damage a tiny, obviously cartoon tap and let the narration's serious framing be the joke. No real-world how-to detail.

## Video format
- Vertical 9:16, (aim for about 30-45 seconds), one tip per video. Check the length against the final ElevenLabs take, not the Kokoro draft: ElevenLabs runs about 30% slower than the draft, so write roughly 150 words and add extra narration lines (not silent padding) if the take comes in short.
- Structure: hook, the tip, a funny payoff, then an ending that either loops or closes on a share line (see `SCRIPTWRITING.md`; neither is preferred). No running savings tally.
- Style: Roblox-type blocky 3D (soft rounded plastic people, simple drawn faces, bright clean sets, big clear poses, 1-3 word white captions with a dark outline, timed to voiceover). Silly, never scary. No Roblox logos, avatars or game names.

## Production plan
1. **Reusable assets first**, built with `/animation-skills:roblox`:
   - Kevin and Daniel rigs: **built (v1)** as `makeKevin()` and `makeDaniel()` in the ULPT CHARACTERS part (our layer) of `assets/rigs.js`, the shared source (ADR 0001; Sets and Props sit beside it in `assets/sets/`, ADR 0002). Character sheet: `assets/sheet/kevin-daniel.mp4`. A Rig change counts as done only once the user approves the re-rendered sheet.
   - Shared Sets and Props: **built and approved (v1)** in `assets/sets/`: `phone`, `kevins_car`, `apartment`, `supermarket`, `store_counter`, `gym`, `restaurant`, `office`, `parking_lot`. Set sheets: `assets/sheet/sets/<name>.mp4`. A Set or Prop change counts as done only once the user approves its re-rendered Set sheet.
   - See `assets/CLAUDE.md` for usage and known rough edges.
2. Each episode uses the shared Sets and Props in `assets/sets/` first and builds only what's missing. Episode-only items stay in the episode until a second video reuses them.
3. Then scripts and videos, one per tip.

## Workflow (per episode)
1. **Script:** read `SCRIPTWRITING.md` first and run its checklist before handing a draft over. Write `script.md` (beats, narration, captions) and the tagged `vo-elevenlabs.txt`. Revise with the user until approved.
2. **Animate + draft voiceover:** run `/animation-skills:roblox` in the episode's `scene/`, writing only a scene script (`scene.js`) and its spec (with `"scene": "scene.js"`). Never copy the rigs or the template into the episode. Build with the wrapper: `python3 ../../../assets/build.py <spec.json>` (same flags as the skill's build, e.g. `--snap`). The draft voiceover (Kokoro) exists only to time the animation and captions. Claude does not call the ElevenLabs MCP.
3. **Review:** the user watches the render and approves or asks for changes (script, animation, or both).
4. **Final voiceover (user, manual):** after approval, the user generates the final voice in ElevenLabs from `vo-elevenlabs.txt` and drops it at `scene/audio/vo.wav`.
5. **Re-time and final render:** re-run word timings on the final `vo.wav`, update caption and beat timings to match, and render the final video.

## Open questions
- Fixed sign-off or catchphrase, if any. For now each episode picks its ending: a loop or a share line ("Send this to someone who...").
- Does the series need a supporting cast beyond Kevin and Daniel?

## Voiceover
- **Draft voice (Claude):** a Kokoro voice, used only to time the animation and captions. The roblox skill has no voice tool. The kit's Kokoro script is `skills/stick-figure/engine/tools/tts_kokoro.py`. Its packages (`kokoro-onnx`, `scipy`, `soundfile`) are installed in `ulpt/.venv` (see Environment).
- **Final voice (user, manual):** the user generates it in ElevenLabs from `vo-elevenlabs.txt` after approving the animation. Claude does not call the ElevenLabs MCP for this series, unless the user asks.
- Planned ElevenLabs voice: Lazarus Liew - Southeast Asian English (`voice_id` `yEgon8WYkQ5wZh49byZr`), model `eleven_v4`.
- Output goes to `audio/vo.wav` in the episode's `scene/`. Convert the final take with `ffmpeg -i <take> -ac 1 -ar 44100 audio/vo.wav` if needed. The final file replaces the draft, so timings must be re-run.
- The roblox build renders a silent mp4. Add the voice afterwards: `ffmpeg -i video.mp4 -i audio/vo.wav -c:v copy -c:a aac -shortest final.mp4`.

### ElevenLabs audio tags (v3/v4)
These apply to `vo-elevenlabs.txt`, the text the user pastes into ElevenLabs. Inline in square brackets. Source: ElevenLabs docs (Eleven v3 prompting guide, audio tags help page). Tags are examples, not a fixed list. Test before relying on one.
- **Models:** `eleven_v4` (recommended), `eleven_v3`, `eleven_v4_turbo`.
- **Tone for Kevin:** a flat take with no tags may sound boring. Keep the delivery serious, and use a tag (`[sarcastic]`, `[mischievously]`, `[slowly]`, or your own) only on punchlines. Listen to each take.
- **Common tags** (from the ElevenLabs MCP's `eleven_v4` model guide). Tags are free-form words, placed right before the words they color, and a tag holds until the next one. Stack tags for layered emotion (`[sad] [whispers] ...`). Describe how the line is *spoken*, not what the speaker does. Plain words, no hyphens.
  - **Emotion:** `[excited]`, `[happy]`, `[sad]`, `[angry]`, `[nervous]`, `[curious]`, `[sarcastic]`, `[surprised]`, `[tired]`, `[warmly]`
  - **Delivery:** `[whispers]`, `[shouting]`, `[softly]`, `[dramatically]`, `[mischievously]`, `[cautiously]`, `[slowly]`
  - **Voice quality:** `[deep voice]`, `[high voice]`, `[raspy]`, `[breathless]`, `[trembling voice]`, `[childlike voice]`, `[elderly voice]`
  - **Non-verbal:** `[laughs]`, `[laughs harder]`, `[chuckles]`, `[giggles]`, `[sighs]`, `[exhales]`, `[gasps]`, `[clears throat]`, `[crying]`, `[snorts]`
  - **Pauses:** `[short pause]`, `[pause]`, `[long pause]`
  - **Dialogue timing:** `[interrupting]`, `[jumping in]`, `[overlapping]` (not needed: Kevin is the only voice)
  - **Sound effects, accents, singing** (only on request): `[applause]`, `[clapping]`, `[gunshot]`, `[explosion]`, `[swallows]`, `[gulps]`; `[strong X accent]`; `[singing]`
  - The list is a starting point, not a limit. Write your own tag when none fits (for example `[dryly]` or `[deadpan]`), as long as it describes how the line is spoken. A flat read can also go untagged, carried by punctuation and the voice.
- **Reactions:** `[sighs]`, `[exhales]`, `[clears throat]`, `[chuckles]`.
- **Pauses:** `[pause]`, `[short pause]`, `[long pause]`. SSML `<break>` tags are NOT supported on v3/v4. Ellipses (`...`) add weight, dashes add a short pause, CAPITALS add emphasis.
- **Rules:**
  - Pick a voice that already sounds deadpan. Tags can't force a delivery the voice doesn't have.
  - Tags must describe something audible. No `[music]`, `[standing]` and the like.
  - Use few tags. A mismatched tag can get read aloud, so listen to each take.
  - ElevenLabs sound-effect tags (`[gunshot]`, `[applause]`, `[explosion]`) are not for our foley. Sound effects are not planned for now.
  - Settings: `eleven_v4` and `eleven_v3` have no `speed` setting. Pace with `[slowly]` and `[pause]`. Tone changes go in tags, not `voice_settings`.

## Environment (roblox setup)
- Roblox skill: `/Users/terencemui/.claude/plugins/cache/claude-animation-skills/animation-skills/1.2.0/skills/roblox` (`$SKILL_DIR`). Don't run its `build.py` directly: build through `assets/build.py <spec.json>`, which pastes the shared rigs and the spec's scene into one page and then runs the skill's build. It renders 4.4 s plus the spec's `hold`, so set `hold` for a full-length episode. The wrapper is pinned to skill v1.2.0 and stops if the frozen STYLE KIT in `assets/rigs.js` was edited.
- Skill kit: `/Users/terencemui/.claude/plugins/cache/claude-animation-skills/animation-skills/1.2.0/kit`. Node packages, Playwright Chromium and the word-timing model (Parakeet) are installed there. Rendering works.
- **Python lives in `ulpt/.venv`** (Python 3.12: numpy, sherpa-onnx, and the draft-voice packages kokoro-onnx, scipy, soundfile). Use it as the skill's `$PY`: the skill's default `$KIT/.venv` does not exist and must not be created.
  - Word timings: `.venv/bin/python "$KIT/words.py" audio/vo.wav script.json` (tested on the model's sample audio). `captions.py` needs no packages.
- The draft voice needs the kit's Kokoro voice. Its packages are in `ulpt/.venv`; don't run `setup.sh --voice`, which would create `kit/.venv`.

## Directory structure
```
ulpt/
├── CLAUDE.md              # series bible (this file)
├── SCRIPTWRITING.md       # script craft principles + pre-draft checklist
├── assets/                # reusable across all episodes
│   ├── CLAUDE.md          # rig usage, Set list and how to add a Set, known issues
│   ├── rigs.js            # shared source: frozen roblox STYLE KIT (v1.2.0) + our layer (Kevin and Daniel rigs, faces)
│   ├── shell.html         # shared page shell
│   ├── build.py           # build wrapper (shell + rigs.js + scene -> skill build); test_build.py tests it
│   ├── sheet.scene.js     # character-sheet scene
│   ├── sheet.roblox.json  # spec for the character sheet
│   ├── setsheet.scene.js  # Set sheet scene (one Set or Prop, picked by the spec's "set")
│   ├── sets/              # one Set or Prop per file (<name>.js) + its Set sheet spec (<name>.roblox.json), ADR 0002
│   └── sheet/             # character sheet render (mp4 + contact sheet); Set sheets in sheet/sets/
├── review/                # reusable review page for the user: index.html (generic) + review.js (this review's items); see review/README.md
└── episodes/
    ├── 01-airplane-mode/
    │   ├── CLAUDE.md          # episode context (ULPT, notes, open questions)
    │   ├── script.md          # narration, beats, captions
    │   ├── vo-elevenlabs.txt  # text sent to ElevenLabs
    │   ├── scene/             # episode project: scene script (scene.js) + its spec, built with assets/build.py
    │   └── out/               # renders and audio
    └── 02-.../
```
- Rigs live in `assets/rigs.js` (ULPT CHARACTERS part) and shared Sets and Props in `assets/sets/<name>.js` (ADR 0002), never in an episode. Episodes hold only their scene; `assets/build.py` pastes the shared source in at build time, so every build uses the current Rigs. Episode-only props and Bits stay in the episode's scene until a second video reuses them, then move to `rigs.js` (a Bit) or `assets/sets/` (a Prop or Set).
- Each episode: CLAUDE.md = stable context, script.md = the deliverable that gets revised.
- Subfolder CLAUDE.md files load lazily when launched from the root. Launch Claude Code from the episode folder (or `assets/` for rig work) so both it and the root file load at startup.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `terencemui/ulpt`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
