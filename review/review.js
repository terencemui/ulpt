// Data for one review. Replace this file for the next review (the last one stays in git history).
window.REVIEW = {
  id: 'ep02-draft-4',  // unique per review: names the saved ticks and the feedback file
  title: 'ULPT review: Episode 02 draft render (round 4)',
  sub: 'Shot 9 fixed: Daniel no longer clips into the door. Everything else is as in round 3.',
  repo: 'https://github.com/terencemui/ulpt',
  global: [
    '<b>Draft voice only:</b> Kokoro (am_michael), used just to time beats and captions. After you approve, you make the ElevenLabs take from <code>vo-elevenlabs.txt</code> and drop it at <code>scene/audio/vo.wav</code>; then <code>words.py</code> + <code>timing.py</code> + a rebuild re-time everything.',
    '<b>Length:</b> the draft runs 36.5 s (was 39.8 s). ElevenLabs has run about 30% slower than Kokoro, so the final could land around 47 s.',
    '<b>Not committed:</b> the scene files are not committed yet.',
  ],
  items: [
  { id: 'ep02', title: 'Episode 02: The Laundry Key (draft render, round 4)', video: '../episodes/02-laundry-key/out/ep02-draft.mp4',
    sheet: '../episodes/02-laundry-key/out/ep02.sheet.jpg',
    links: [['script.md', '../episodes/02-laundry-key/script.md'], ['scene.js', '../episodes/02-laundry-key/scene/scene.js']],
    what: [
      '<b>New laundry room, built inside the episode</b> (not a shared Set): a basement with five coin washers, a "$2.50 PER LOAD" sign, a wall clock at 3:00, and a door on the left wall for Daniel. Each washer has a display (blinking INSERT $2.50, then START or RUNNING), a keyhole, a coin slot, and a glass door. Only Kevin\'s washer runs, with a normal load of clothes tumbling in it.',
      '<b>Hook:</b> extreme close-up of the blinking INSERT $2.50 with a key on a blue lanyard swinging into frame. Then a low side shot of Kevin putting the key in, and the panel flips to START.',
      '<b>Beats:</b> the key held up like a medal ($8); a wide shot of Kevin alone at 3 AM; a punch-in on the sign; a head shake on "like animals"; the door creaks open (punch-in on Kevin, frozen); the clock; Daniel in the doorway curling his shaker; Daniel\'s point of view on the key in the running washer; the silent nod; Daniel\'s phone with the "LAUNDRY HACK" post, views ticking to 2.1M, with a punch-in on "his hack".',
      '<b>Locks:</b> a small padlock on the keyhole; Kevin\'s second key pops onto his lanyard ($12); a huge brass lock drops onto the first one on "bigger f*cking lock" (Kevin angry); a giant third key on the lanyard bends him over ($30); a close-up of his face for $50.',
      '<b>Ending:</b> the hook framing again, with the giant lock hanging under the panel. Kevin\'s fist feeds quarters into the slot, and the display counts down from $2.50. The last 0.3 s is the first frame again, so the video loops.',
      '<b>Captions:</b> every spoken word, 1–3 at a time (46 in all), censored, with money as figures ($2.50, $8, $12, $30, $50).',
    ],
    notes: 'Re-rendered after your feedback: in shot 9 the door now folds back against the wall, so it no longer cuts through Daniel\'s arm and shaker, and the dark doorway behind him is visible (it was hidden behind a white panel). From round 3: captions show every word, without the grey shadow and constant wobble; the $2.50 sign, washer displays and Daniel\'s phone are painted at 3 to 6 times the resolution. From round 2: cut "You wash smarter. One sock per machine." and "He sees the socks.", their shots and the ONE SOCK caption. The voice is the same take with those lines spliced out, plus a 0.25 s pause before "He nods." Things to look at: (1) In the key-in shot, Kevin\'s fist covers the keyhole, so the key itself only reads from the next shots on. (2) The huge $30 key reads mostly as a big gold ring on his chest.',
  },
  ],
};
