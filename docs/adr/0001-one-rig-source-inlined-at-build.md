# One rig source, pasted into episodes at build time

The roblox build reads a single HTML file and can't load a second file of ours, so episodes used to copy the rig code by hand, and the copies drifted. We keep Rigs, Signature items, shared Props and Poses in one source file in `assets/`, and a small wrapper pastes it into the episode page just before the skill's build runs. Each episode holds only its own scene.

## Considered Options

- Per-episode copies, synced by hand (the original setup): no tooling, but copies drift silently.
- Frozen per-episode copies: old episodes never change, but every rig fix has to be applied again in every new episode.

## Consequences

The shared source also holds our own frozen copy of the skill's STYLE KIT (taken from roblox skill v1.2.0), so a skill update can't silently reshape the characters. Taking a kit update is a deliberate step: diff it, then re-render the character sheet. The frozen copy is never edited: fixes to kit problems are overrides in our own layer, so the copy always matches the skill and an upgrade stays a straight swap.

Re-rendering an old episode picks up every rig change made since it was finished. We accept that because finished episodes are kept as rendered mp4s and rarely rebuilt.

Amended by ADR 0002: Sets and Props live beside `rigs.js` in `assets/sets/`, one file each, and the wrapper pastes them in too.
