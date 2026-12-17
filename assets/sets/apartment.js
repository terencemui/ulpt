// Kevin's apartment (T08): the kit's room, smaller and sparse. A worn couch (one patched cushion), a cheap desk with an old laptop,
// a cardboard-box side table and one window; otherwise bare walls. Home base for hooks and payoffs.
// Back wall at z = -9. Couch seat at y 1.6 centred on (-4.4, -7.4); desk top at y 2.36 centred on (4.8, -7.6), chair pulled out.
SETS.apartment = {
  make(scene) {
    makeRoom(scene, { w: 22, d: 40, back: -9, wall: '#eef3e6', ceiling: '#f3f1ea', floor: '#d9b48a', lamps: 1 });
    const g = group(scene);
    // couch: faded blue, the right cushion sagging lower than the left and patched
    const couch = group(g, -4.4, 0, -7.4), blue = '#6f93b8', cushion = '#7a9cc0';
    add(couch, block(6.2, 1.1, 2.4, { r: .2 }), blue, 0, .85, 0);                         // base
    add(couch, block(6.2, 2.2, .7, { r: .25 }), blue, 0, 2.2, -.9);                       // back
    for (const s of [-1, 1]) add(couch, block(.7, 1.9, 2.4, { r: .25 }), blue, s * 3.1, 1.25, 0);   // arms
    add(couch, block(2.6, .55, 1.9, { r: .22 }), cushion, -1.35, 1.6, .15);             // left cushion
    add(couch, block(2.6, .4, 1.9, { r: .2 }), cushion, 1.35, 1.5, .15, 0, 0, -2);     // right cushion, sagging
    add(couch, block(1.3, .06, 1.1, { r: .03, shade: 0 }), '#e8a33c', 1.1, 1.72, .45, 0, 12, -2);  // patch on the sagging cushion
    for (const s of [-1, 1]) for (const f of [-1, 1]) add(couch, tube(.12, .3), '#6b4a2f', s * 2.9, .15, f * .95);
    // cardboard box side table with a mug
    add(g, block(1.6, 1.5, 1.4, { r: .05 }), '#c9965b', -8.4, .75, -7.6);
    add(g, block(1.62, .06, .2, { r: .02, shade: 0 }), '#e7d7a8', -8.4, 1.51, -7.6);        // tape strip
    add(g, tube(.22, .45), '#ffffff', -8.5, 1.75, -7.4);
    // desk, a cheap chair and an old chunky laptop
    PROPS.desk(g, 4.8, -7.6, 0, { paper: true, pencil: null });
    PROPS.chair(g, 3.2, -5.4, 145, '#8a8f98');
    const lap = group(g, 5.2, 2.36, -7.9);
    add(lap, block(1.7, .12, 1.15, { r: .04 }), '#5b6270', 0, .06, 0);
    const lid = add(lap, block(1.7, 1.15, .1, { r: .04 }), '#5b6270', 0, .62, -.55, -12);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.45, .9), glowing('#bfe3ff', 1));
    screen.position.set(0, 0, .06); lid.add(screen);
    // one window on the back wall, a coin jar on the sill
    PROPS.window(g, 0, 7.4, -8.85);
    add(g, tube(.32, .7, { top: .28 }), plastic('#cfe8e8', { rough: .2 }), -1.2, 5.35, -8.55);
    add(g, tube(.27, .3), '#e7b84a', -1.2, 5.15, -8.55);                                  // coins
  },
  cast: [[-2, 1], [2.4, 1]],                    // close together in the middle, so the couch and desk show either side
  shot: { pos: [0, 4, 24], look: [0, 3.6, -2] },
  orbit: { look: [0, 2.4, -5], dist: 21, y: 10, arc: 28 },    // high, to see the furniture over their heads
};
