// Placeholder Set (T04): the kit's room, to show the Set sheet working. Copy this file to start a new Set or Prop.
// Only make is required. The Set sheet uses the rest; leave one out to take its default.
SETS.placeholder = {
  make(scene) { makeRoom(scene); },              // builds the Set (or Prop) into the scene once
  prop: false,                                   // true: the sheet adds a plain floor and orbits all the way round (default false)
  stage: {},                                     // makeStage options, e.g. { sky: '#7cc6ff' } outdoors (default {})
  cast: [[-2.6, 0], [2.6, 0]],                   // where Kevin and Daniel stand, [x, z] (default [[-3, 0], [3, 0]])
  orbit: { look: [0, 3.4, -2], dist: 20, y: 6, arc: 28 },   // look-at point, distance, camera height, degrees each side of the front (default { look: [0, 2.6, 0], dist: 16, y: 4.6, arc: 28, or 180 for a prop })
  shot: { pos: [0, 4.6, 17], look: [0, 3.4, 0] }, // the 9:16 episode framing held after the orbit (default as shown)
};
