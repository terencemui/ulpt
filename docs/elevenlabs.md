# ElevenLabs audio tags (v3/v4)

Voice choice and the final-voice workflow stay in the root `CLAUDE.md` (Voiceover).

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
