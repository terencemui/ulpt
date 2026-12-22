# ULPT: Unethical Life Pro Tips (Kevin)

Animated short-form video series. Each video is a script explaining one "unethical life pro tip", in the spirit of r/UnethicalLifeProTips, acted out by Kevin and narrated in the second person ("you"). Animations are made in code with three.js via `/animation-skills:roblox`. Roblox style only: every asset and episode uses it.

**Agents:** these instructions are shared by Claude Code and Gemini CLI. Wherever they say "Claude", read "the coding agent working in this repo", whichever one that is. Every rule addressed to Claude (for example, never calling the ElevenLabs MCP unless the user asks) applies to any agent.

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
- Characters never speak. The second-person voiceover carries the story, and captions show every word of it (see Video format). What others say is reported in the narration ("He says, see?").
- Silent beats are fine and often funnier than narrating them.

## Tone
- **Profanity:** light swearing (around 1-3 f-bombs per video) is allowed in the narration. **On-screen captions must always censor it** with an asterisk: `F*CK`, `F*CKING`, `F*CKED`, never the full word. `script.md` and caption text use the censored form. `vo-elevenlabs.txt` and `script.json` (used for word timing against the audio) keep the real spelling so the voice says it. When matching caption timings to words, map `F*CKING` to the spoken "fucking".
- Slightly humorous and tongue-in-cheek, but the advice itself is delivered seriously.
- Tips are **petty and gray-area**: legal but sneaky. Loopholes, free samples, return policies, haggling, and similar. Nothing illegal, harmful, or fraudulent. This keeps the channel monetizable and platform-safe.
- When a tip edges toward real wrongdoing (for example, leaving a note after a bump), keep the damage a tiny, obviously cartoon tap and let the narration's serious framing be the joke. No real-world how-to detail.

## Video format
- Vertical 9:16, (aim for about 30-45 seconds), one tip per video. Write roughly 150 words, check the length against the final ElevenLabs take, and add extra narration lines (not silent padding) if it comes in short.
- Structure: hook, the tip, a funny payoff, then an ending that either loops or closes on a share line (see `SCRIPTWRITING.md`; neither is preferred). No running savings tally.
- Style: Roblox-type blocky 3D (soft rounded plastic people, simple drawn faces, bright clean sets, big clear poses, white captions with a dark outline, timed to voiceover). Silly, never scary. No Roblox logos, avatars or game names.
- **Captions show every spoken word**, 1-3 words at a time, timed to the voiceover, never just the key words. Money and clock times read as figures (`$2.50`, `3 AM`), and profanity is censored (see Tone). Keep them sharp: one size, no shadow, still after a quick pop, inside the frame. Generate them from `audio/vo.words.json`; episode 02 has the working version (`captions()` in `scene/timing.py`, and the caption code in `scene/scene.js`).

## Production plan
1. **Reusable assets first**, built with `/animation-skills:roblox`:
   - Kevin and Daniel rigs: **built (v1)** as `makeKevin()` and `makeDaniel()` in the ULPT CHARACTERS part (our layer) of `assets/rigs.js`, the shared source (ADR 0001; Sets and Props sit beside it in `assets/sets/`, ADR 0002). Character sheet: `assets/sheet/kevin-daniel.mp4`. A Rig change counts as done only once the user approves the re-rendered sheet.
   - Shared Sets and Props: **built and approved (v1)** in `assets/sets/`: `phone`, `kevins_car`, `apartment`, `supermarket`, `store_counter`, `gym`, `restaurant`, `office`, `parking_lot`. Set sheets: `assets/sheet/sets/<name>.mp4`. A Set or Prop change counts as done only once the user approves its re-rendered Set sheet.
   - See `assets/AGENTS.md` for usage and known rough edges.
2. Each episode uses the shared Sets and Props in `assets/sets/` first and builds only what's missing. Episode-only items stay in the episode until a second video reuses them.
3. Then scripts and videos, one per tip.

## Workflow (per episode)
The `ulpt` skill (`.claude/skills/ulpt/SKILL.md`) runs this whole workflow from a pasted tip: `/ulpt <tip>`, or `/ulpt` alone to resume. It stops only for three approvals: script, draft video, final video. An agent that can't run Claude Code skills reads that file and follows it by hand.

1. **Script:** read `SCRIPTWRITING.md` first and run its checklist before handing a draft over. Write `script.md` (beats, narration; no caption column, since captions are the narration; always number the shots 1, 2, 3... through the whole script, one table row per shot, and use the same numbers in `scene.js`) and the tagged `vo-elevenlabs.txt` (tags: `docs/elevenlabs.md`). Revise with the user until approved.
2. **Animate + draft voiceover:** run `/animation-skills:roblox` in the episode's `scene/`, writing only a scene script (`scene.js`) and its spec (with `"scene": "scene.js"`). Never copy the rigs or the template into the episode. Build with the wrapper: `python3 ../../../assets/build.py <spec.json>` (same flags as the skill's build, e.g. `--snap`). The draft voiceover (Kokoro) exists only to time the animation and captions. Claude does not call the ElevenLabs MCP.
3. **Review:** the user watches the render and approves or asks for changes (script, animation, or both).
4. **Final voiceover (user, manual):** after approval, the user generates the final voice in ElevenLabs from `vo-elevenlabs.txt` and drops it at `scene/audio/vo.wav`.
5. **Re-time and final render:** re-run word timings on the final `vo.wav`, update caption and beat timings to match, and render the final video.

### Episode stages
Each episode's `AGENTS.md` opens with `Status: <stage>` plus a short note (what's waiting, on whom). Update it whenever the episode moves to another stage.

| Stage | Meaning | Next step |
|---|---|---|
| `scripting` | `script.md` and `vo-elevenlabs.txt` drafted or in revision | User approves the script |
| `script-approved` | Script locked | Claude builds the scene with the Kokoro draft voice |
| `animating` | Scene in progress or in review with the user | User approves the render |
| `awaiting-final-vo` | Animation approved | User drops the ElevenLabs take at `scene/audio/vo.wav` |
| `final-render` | Final `vo.wav` is in | Claude re-times captions and beats, renders and muxes `final.mp4` |
| `done` | `final.mp4` delivered | — |

A change request sends the episode back to the earliest stage it touches: a script change goes back to `scripting`, an animation-only change to `animating`.

## Open questions
- Fixed sign-off or catchphrase, if any. For now each episode picks its ending: a loop or a share line ("Send this to someone who...").
- Does the series need a supporting cast beyond Kevin and Daniel?

## Voiceover
- **Draft voice (Claude):** a Kokoro voice, used only to time the animation and captions. The roblox skill has no voice tool. The kit's Kokoro script is `skills/stick-figure/engine/tools/tts_kokoro.py`. Its packages (`kokoro-onnx`, `scipy`, `soundfile`) are installed in `ulpt/.venv` (see Environment).
- **Final voice (user, manual):** the user generates it in ElevenLabs from `vo-elevenlabs.txt` after approving the animation. Claude does not call the ElevenLabs MCP for this series, unless the user asks. In a `/ulpt` run, approving the draft video counts as asking, for one call of two takes, unless the user chooses to record it themselves.
- ElevenLabs voice: roblox (`voice_id` `fA48gxyMTe976pfQpvM3`), model `eleven_v4` only. Never `eleven_v3`.
- Output goes to `audio/vo.wav` in the episode's `scene/`. Convert the final take with `ffmpeg -i <take> -ac 1 -ar 44100 audio/vo.wav` if needed. The final file replaces the draft, so timings must be re-run.
- The roblox build renders a silent mp4. Add the voice afterwards: `ffmpeg -i video.mp4 -i audio/vo.wav -c:v copy -c:a aac -shortest final.mp4`.
- ElevenLabs audio tags (v4) for `vo-elevenlabs.txt`: see `docs/elevenlabs.md`.


## Environment (roblox setup)
- Roblox skill: `~/.claude/plugins/cache/claude-animation-skills/animation-skills/1.2.0/skills/roblox` (`$SKILL_DIR`). It is a Claude Code plugin: an agent that can't run `/animation-skills:roblox` (Gemini CLI) reads `$SKILL_DIR/SKILL.md` and follows it by hand. Don't run its `build.py` directly: build through `assets/build.py <spec.json>`, which pastes the shared rigs and the spec's scene into one page and then runs the skill's build. It renders 4.4 s plus the spec's `hold`, so set `hold` for a full-length episode. The wrapper is pinned to skill v1.2.0 and stops if the frozen STYLE KIT in `assets/rigs.js` was edited.
- Skill kit: `~/.claude/plugins/cache/claude-animation-skills/animation-skills/1.2.0/kit`. Node packages, Playwright Chromium and the word-timing model (Parakeet) are installed there. Rendering works.
- **Python lives in `ulpt/.venv`** (Python 3.12: numpy, sherpa-onnx, and the draft-voice packages kokoro-onnx, scipy, soundfile). Use it as the skill's `$PY`: the skill's default `$KIT/.venv` does not exist and must not be created.
  - Word timings: `.venv/bin/python "$KIT/words.py" audio/vo.wav script.json` (tested on the model's sample audio). `captions.py` needs no packages.
- The draft voice needs the kit's Kokoro voice. Its packages are in `ulpt/.venv`; don't run `setup.sh --voice`, which would create `kit/.venv`.

## Directory structure
```
ulpt/
├── AGENTS.md              # series bible (this file); CLAUDE.md beside it just imports it
├── .gemini/settings.json  # tells Gemini CLI to load AGENTS.md
├── SCRIPTWRITING.md       # script craft principles + pre-draft checklist
├── CONTEXT.md             # domain glossary (Rig, Set, Prop, Grip, Bit...)
├── docs/
│   ├── adr/               # architecture decision records (0001 rig source, 0002 Sets and Props)
│   ├── agents/            # issue tracker, triage labels, domain-doc conventions
│   └── elevenlabs.md      # ElevenLabs audio tags for vo-elevenlabs.txt
├── assets/                # reusable across all episodes
│   ├── AGENTS.md          # rig usage, Set list and how to add a Set, known issues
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
    │   ├── AGENTS.md          # episode context (ULPT, notes, open questions)
    │   ├── script.md          # narration, beats, captions
    │   ├── vo-elevenlabs.txt  # text sent to ElevenLabs
    │   ├── scene/             # episode project: scene script (scene.js) + its spec, built with assets/build.py
    │   └── out/               # renders and audio
    └── 02-.../
```
- Rigs live in `assets/rigs.js` (ULPT CHARACTERS part) and shared Sets and Props in `assets/sets/<name>.js` (ADR 0002), never in an episode. Episodes hold only their scene; `assets/build.py` pastes the shared source in at build time, so every build uses the current Rigs. Episode-only props and Bits stay in the episode's scene until a second video reuses them, then move to `rigs.js` (a Bit) or `assets/sets/` (a Prop or Set).
- Each episode: AGENTS.md = stable context, script.md = the deliverable that gets revised.
- **Instruction files:** every folder's instructions live in `AGENTS.md`, the one copy shared by all agents. Next to each sits a one-line `CLAUDE.md` (`@AGENTS.md`) so Claude Code loads it; Gemini CLI reads `AGENTS.md` through `.gemini/settings.json`. Edit only `AGENTS.md`, and give a new folder both files.
- Subfolder instruction files load lazily when launched from the root. Launch the agent from the episode folder (or `assets/` for rig work) so both it and the root file load at startup.

## Handing work to the user for review

When a batch of work (tickets, Set or Character sheets, episode renders) is ready for the user, hand it over through the `review/` page, not as a list in chat. Mechanics are in `review/README.md`: write `review/review.js` with a new `id`, check every media path exists, then `open review/index.html`. The user ticks Approved and types change requests per item, clicks **Save feedback**, says "downloaded", and the agent reads the newest `~/Downloads/ulpt-review-<id>*.json`. The ticks live in the browser's localStorage, so the agent can't see them on the page itself.

After feedback, fix each change request, then update that item's `notes` in `review.js` ("Re-rendered after your feedback: ...") and ask the user to reload. An item that needs a sheet approval counts as approved once the user ticks it. If a feedback note is ambiguous (for example, "move the wheel to the left": the car's left or the screen's left?), check the geometry before asking, because a wrong premise in the question leads the user to pick the wrong option.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `terencemui/ulpt`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
