// Office (T13): a conference room, the kind of place Kevin's free lanyard came from. A long table, swivel chairs, a whiteboard
// with an agenda, and a side table of free lanyards. Back wall at z -9, whiteboard on it (bottom edge y 5.4).
// Table top at y 2.36, x -4.5..4.5, z -5.2..-2.0. Two seats behind it facing the camera (+z), at SETS.office.SEATS.
// Sit a Rig: pose(kevin, SETS.office.sit(t, 0)); pose(daniel, { ...SETS.office.sit(t, 1, 1.7), face: 'smirk' }).
SETS.office = {
  SEATS: [[-2.2, -6], [2.2, -6]],             // [x, z] of the two seats behind the table; seat top y 1.5
  sit: (t, i, s = 0) => ({ ...POSES.sit(t, s), x: SETS.office.SEATS[i][0], z: SETS.office.SEATS[i][1], y: 0, armL: [14, 10, 80], armR: [14, 10, 80], face: 'deadpan' }),   // forearms on the table

  make(scene) {
    makeRoom(scene, { w: 22, d: 40, back: -9, wall: '#e6edf5', ceiling: '#f3f4f6', floor: null, lamps: 2 });
    const g = group(scene), grey = '#8f9bab';
    // carpet tiles
    const carpet = paint(256, 256, (c) => { c.fillStyle = '#9fb0c4'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#93a5ba'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); });
    carpet.wrapS = carpet.wrapT = THREE.RepeatWrapping; carpet.repeat.set(22 / 6, 40 / 6);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(22, 40), new THREE.MeshStandardMaterial({ map: carpet, roughness: .95 }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 11); fl.receiveShadow = true; g.add(fl);
    // whiteboard: silver frame, marker agenda, a tray with markers
    const wb = group(g, 0, 7.2, -8.85);
    add(wb, block(8.6, 3.9, .2, { r: .06 }), '#c8ced6');
    const map = paint(960, 420, (c, W, H) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
      chalk(c, 'AGENDA', 270, 40, 64, '#2f5fd0', 4);
      chalk(c, '1 SYNERGY', 270, 150, 40, '#3a3f4a', 5);
      chalk(c, '2 FREE LUNCH!', 270, 230, 40, '#e0453a', 6);
      chalk(c, '3 ???', 270, 310, 40, '#3a3f4a', 7);
      c.strokeStyle = '#22a06b'; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round';   // a hopeful chart going up
      c.beginPath(); c.moveTo(560, 60); c.lineTo(560, 360); c.lineTo(900, 360); c.stroke();
      c.beginPath(); c.moveTo(590, 320); c.lineTo(680, 270); c.lineTo(760, 290); c.lineTo(870, 110); c.stroke();
      c.beginPath(); c.moveTo(830, 110); c.lineTo(870, 110); c.lineTo(870, 150); c.stroke();
    });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.5), new THREE.MeshStandardMaterial({ map, roughness: .35 }));
    face.position.z = .11; face.receiveShadow = true; wb.add(face);
    add(wb, block(7.4, .12, .45, { r: .04 }), '#c8ced6', 0, -2.05, .25);
    ['#2f5fd0', '#e0453a', '#22a06b'].forEach((col, i) => add(wb, tube(.07, .55), col, 1.6 + i * .5, -1.92, .3, 0, 0, 90));
    // the long table: pale wood top on two pedestals
    const tb = group(g, 0, 0, -3.6);
    add(tb, block(9, .26, 3.2, { r: .12 }), '#e3c08f', 0, 2.23, 0);
    add(tb, block(8.6, .12, 2.8, { r: .04 }), '#c99f6a', 0, 2.06, 0);
    for (const s of [-1, 1]) { add(tb, block(.5, 2, 1.4, { r: .1 }), grey, s * 3, 1.05, 0); add(tb, block(1.6, .16, 2.4, { r: .06 }), grey, s * 3, .08, 0); }
    // on the table: a speakerphone in the middle, two water bottles, a coffee cup, a notepad
    add(tb, tube(.55, .18, { top: .4 }), '#3a3f4a', 0, 2.45, 0);
    add(tb, ball(.08), '#7dff9a', 0, 2.58, .2);
    for (const x of [-3.8, 3.6]) { add(tb, tube(.18, .75), plastic('#bfe3ff', { rough: .15 }), x, 2.74, .6); add(tb, tube(.13, .12), '#2f7be0', x, 3.17, .6); }
    PROPS.cup(tb, 1.3, 2.36, .9);
    add(tb, block(.8, .04, 1.05, { r: .02, shade: 0 }), '#fff6a8', -1, 2.38, .7, 0, -10);
    // swivel chairs: two behind the table (the SEATS), one at each end
    const chair = (x, z, yaw, col = '#2f7be0') => {
      const c = group(g, x, 0, z); c.rotation.y = yaw * D;
      add(c, block(1.9, .3, 1.8, { r: .14 }), col, 0, 1.35, 0);                     // seat, top at y 1.5
      add(c, block(1.8, 1.8, .3, { r: .14 }), col, 0, 2.55, -.85, -8);               // back
      add(c, tube(.12, 1.1), '#5b6270', 0, .7, 0);
      for (let k = 0; k < 5; k++) { const a = k * TAU / 5; add(c, block(.16, .12, .9, { r: .05 }), '#5b6270', Math.sin(a) * .45, .2, Math.cos(a) * .45, 0, a / D); add(c, ball(.12), '#3a3f4a', Math.sin(a) * .85, .12, Math.cos(a) * .85); }
    };
    SETS.office.SEATS.forEach(([x, z]) => chair(x, z, 0));
    chair(-5.9, -3.6, 90); chair(5.9, -3.6, -90);
    // side table by the right wall: a bowl of free conference lanyards and a FREE tent card
    const st = group(g, 6.6, 0, -7.8);   // close enough to the table to show in the standing shot
    add(st, block(2.4, .2, 1.6, { r: .06 }), '#e3c08f', 0, 2.6, 0); for (const s of [-1, 1]) add(st, block(.2, 2.5, 1.4, { r: .05 }), grey, s * 1, 1.25, 0);
    add(st, tube(.6, .4, { top: .7 }), '#ffffff', -.4, 2.9, 0);
    ['#2f7be0', '#e0453a', '#22a06b', '#f6b73c'].forEach((col, i) => add(st, block(.9, .06, .14, { r: .03 }), col, -.4 + (i - 1.5) * .12, 3.12 + i * .03, (i % 2 - .5) * .2, 0, i * 40, 8));
    add(st, block(.5, .62, .04, { r: .02 }), '#9fd6ff', -.1, 3.3, .3, 0, 0, -20);   // a badge hanging off the rim
    const card = group(st, .6, 2.7, .1);
    for (const s of [-1, 1]) {
      const p = add(card, new THREE.PlaneGeometry(1, .6), new THREE.MeshStandardMaterial({ map: once('office-free-tex', () => paint(200, 120, (c, W, H) => {
        c.fillStyle = '#ffc928'; c.fillRect(0, 0, W, H); chalk(c, 'FREE', W / 2, 32, 56, '#3a3f4a', 8);
      })), roughness: .7, side: THREE.DoubleSide }), 0, .3, s * .17, s * -30, s < 0 ? 180 : 0);
      p.castShadow = false;
    }
    // a plant in the left corner, a wall clock
    add(g, tube(.7, 1.4, { top: .8 }), '#f0f0ec', -9, .7, -7.6);
    for (const [x, y, z, r] of [[0, 2.2, 0, .9], [-.5, 2.9, .2, .7], [.5, 3, -.1, .7], [0, 3.6, 0, .6]]) add(g, ball(r), '#58b947', -9 + x, y, -7.6 + z);
    PROPS.clock(g, 7.4, 8.6, -8.85, 2, 50);
  },

  cast: [[-2.8, 1.2], [2.8, 1.2]],                // standing in front of the table
  orbit: { look: [0, 3.6, -4], dist: 22, y: 8, arc: 30 },
  shot: { pos: [0, 6.4, 20], look: [0, 3.8, -3] },   // high enough to see the table over their heads
  SEATED: 8.5,                                  // sheet: seated at the table from this time
  sheet(t, { kevin, daniel, camera }) {
    if (t < this.SEATED) return;
    pose(kevin, this.sit(t, 0));
    pose(daniel, { ...this.sit(t, 1, 1.7), face: 'smirk' });
    camera.position.set(0, 4.6, 9.5); camera.lookAt(0, 4.2, -6);
  },
};
