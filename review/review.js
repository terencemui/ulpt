// Data for one review. Replace this file for the next review (the last one stays in git history).
window.REVIEW = {
  id: 'ep02-final',  // unique per review: names the saved ticks and the feedback file
  title: 'ULPT review: Episode 02 final video',
  sub: 'The approved animation, re-timed to the final ElevenLabs voice.',
  repo: 'https://github.com/terencemui/ulpt',
  items: [
  { id: 'ep02', title: 'Episode 02: The Laundry Key (final)', video: '../episodes/02-laundry-key/out/final.mp4',
    sheet: '../episodes/02-laundry-key/out/ep02.sheet.jpg',
    links: [['script.md', '../episodes/02-laundry-key/script.md'], ['Voice take A (used)', '../episodes/02-laundry-key/scene/audio/elevenlabs/takeA.mp3'], ['Voice take B (alternative)', '../episodes/02-laundry-key/scene/audio/elevenlabs/takeB.mp3']],
    what: [
      '<b>Voice:</b> ElevenLabs "roblox", <code>eleven_v4</code>, from the approved <code>vo-elevenlabs.txt</code>, unedited.',
      '<b>Timing:</b> every shot and all 46 captions re-timed to the new voice. The video runs 37.6 s.',
      '<b>Unchanged:</b> script, shots, sets and characters are as you approved them.',
    ],
    notes: 'Take A is used because it has slightly longer beats and a slower payoff. Listen to both takes: if you prefer B, say so and the video gets re-timed to it.',
  },
  ],
};
