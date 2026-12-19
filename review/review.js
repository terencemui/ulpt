// Data for one review. Replace this file for the next review (the last one stays in git history).
window.REVIEW = {
  id: 'ep01-draft-5',  // unique per review: names the saved ticks and the feedback file
  title: 'ULPT review: Episode 01 draft render (round 5) + phone Set sheet',
  sub: 'First animation pass of the approved Version A script, timed to the Kokoro draft voice, plus the phone Prop change it needed.',
  repo: 'https://github.com/terencemui/ulpt',
  global: [
    '<b>Draft voice only:</b> the voice is Kokoro (am_michael), used just to time beats and captions. Its delivery is not the final read. After you approve, you make the ElevenLabs take from <code>vo-elevenlabs.txt</code> and drop it at <code>scene/audio/vo.wav</code>, then I re-time everything.',
    '<b>Length:</b> the draft now runs 46.3 s. ElevenLabs has run about 30% slower than Kokoro, so the final could land in the mid-50s, over the 30–45 s target.',
    '<b>Re-timing is now one command:</b> the scene reads every time from named words (<code>scene/timing.py</code> → the <code>T</code> block in <code>scene.js</code>), so your ElevenLabs take needs <code>words.py</code> + <code>timing.py</code> and a rebuild, no hand edits.',
    '<b>Not committed:</b> nothing from this pass is committed yet.',
  ],
  items: [
  { id: 'ep01', title: 'Episode 01: Airplane Mode (draft render, round 5)', video: '../episodes/01-airplane-mode/out/ep01-draft.mp4',
    links: [['script.md', '../episodes/01-airplane-mode/script.md'], ['scene.js', '../episodes/01-airplane-mode/scene/scene.js']],
    what: [
      'All 18 beats from <code>script.md</code>, keyed to the draft word timings. 21 captions, censored, 1–3 words (two-line when long).',
      'Car shots are straight on through the windshield (the Set\'s 3/4 windshield framing put the A-pillar across Kevin\'s face in close-ups), plus the side-window shot for the lean-back and the clock beat.',
      'Inserts: Kevin\'s phone over a blurred car backdrop with his plain block fist, no finger (hovers just under the hang-up button, taps the airplane tile twice); his aunt\'s phone over pink floral wallpaper, no hand, so she stays off screen. Her screens read KEVIN; his read AUNTIE.',
      '<b>Ghost Kevin cut.</b> "Nobody calls back" shows Kevin at peace, hands behind his head; at "But airplane mode has to come off" his eyes snap open, then squint on "amateurs".',
      'New episode-only Prop: a dashboard clock that ticks 12:47 → 12:51 over "You wait four minutes. Not three."',
      'Clear sky throughout (no clouds anywhere in the scene), with a sun in the hard-cut sky shot.',
    ],
    notes: '<b>Changed after your feedback:</b> round 5: the silent timer shot after the hook is gone (the voice runs straight on into "Rule one"), and the car glass is hidden, so the front close-ups are no longer washed out. Round 4: the red hang-up icon now lies flat (the standard hang-up shape). Round 3: the poking finger is now the whole fist. Round 2: share line cut (it now hard-cuts on "Your signal is."), "she said" back in the opening line (Kokoro reads it without a pause; ElevenLabs is untested), Ghost Kevin cut. Rough spots I know of: the arm\'s-length "owes you money" phone is small and partly behind his arm; the shake-at-the-sky beat shakes the phone up at the windshield rather than leaning out of the window (the seated Rig can\'t lean out cleanly); the call-back beat (8–12 s) is shown literally, though the narration frames it as what would happen. No sunbeam on the lean-back yet.' },
  { id: 'phone', title: 'Phone Prop: text option + in-call screen (shared Set change)', video: '../assets/sheet/sets/phone.mp4', sheet: '../assets/sheet/sets/phone.sheet.jpg',
    what: [
      '<code>makePhone(screen, text)</code>: an optional second argument overrides any of <code>SETS.phone.TEXT</code> (caller, clock, timer, day, missed count, missed-call row, notification lines, chat bubbles). Defaults are the old wording, so nothing else changes.',
      'Chat bubbles can wrap onto several lines with <code>\\n</code>.',
      'New <code>in_call</code> screen: caller, running timer, mute/keypad/speaker, red hang-up.',
      'Hang-up icons (decline, in call, call ended) now lie flat with the ends down, the standard hang-up shape, instead of a tilted hook.',
      'The sheet\'s screen board is now 4 rows (10 screens); the close-up was pulled back to fit. <code>assets/CLAUDE.md</code> updated and the old "text is fixed" limit removed. Tests pass (12).',
    ],
    notes: 'A shared Prop change, so it counts as done only once you approve this sheet.' },
],
};
