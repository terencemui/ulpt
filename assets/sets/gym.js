// Gym (T11): Daniel's home turf. A mirror wall with a ledge, a flat bench under a barbell rack (left), a dumbbell rack (right),
// a rubber floor with a teal mat and a red stripe round the walls. No brands. Back wall at z = -9.
// Spots (SETS.gym.SPOTS): bench seat top y 1.5 along x, sit him at SPOTS.bench facing the camera with POSES.sit
// (armR [20, 8, 70] keeps the shaker upright while he sits);
// mirror wall x -9.4..9.4, y 2.8..7.6 (behind the racks), stand him at SPOTS.mirror with yaw 180 to face it (the glass reflects nothing, so we see his back);
// the ledge under the middle of the mirror (x -2.4..4.4),
// top y 2.55, takes his shaker (SPOTS.shaker is its centre): hold(daniel.gripR, null); scene.add(daniel.shaker); daniel.shaker.position.set(...SPOTS.shaker).
// Pick it back up with hold(daniel.gripR, daniel.shaker).
SETS.gym = {
  SPOTS: { bench: [-5, 0, -4.6], mirror: [.6, 0, -6.6], shaker: [2.6, 3.03, -8.55] },
  make(scene) {
    makeRoom(scene, { w: 22, d: 40, back: -9, wall: '#eef2f7', ceiling: '#f3f4f6', floor: null, lamps: 1 });
    const g = group(scene);
    add(g, block(22, .2, 40, { r: .02, shade: 0 }), '#8e9aa8', 0, -.1, 11).castShadow = false;            // rubber floor
    add(g, block(9, .06, 6, { r: .03, shade: 0 }), '#3fb3a3', -5.6, .03, -5).castShadow = false;           // mat under the bench
    add(g, block(22, .7, .1, { r: .03, shade: 0 }), '#ff5a4a', 0, 9, -8.94);                              // red stripe, back
    for (const s of [-1, 1]) add(g, block(.1, .7, 40, { r: .03, shade: 0 }), '#ff5a4a', s * 10.94, 9, 11);
    // mirror wall: pale blue glass with white shine streaks, a white frame and a ledge for the shaker
    const glass = once('gym-mirror', () => paint(1024, 256, (c, W, H) => {
      const s = c.createLinearGradient(0, 0, W, H); s.addColorStop(0, '#dff1fb'); s.addColorStop(1, '#b7d9ec'); c.fillStyle = s; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.75)';
      for (let x = 40; x < W; x += 230) for (const [dx, w] of [[0, 30], [44, 10]]) { c.beginPath(); c.moveTo(x + dx, H); c.lineTo(x + dx + w, H); c.lineTo(x + dx + w + 120, 0); c.lineTo(x + dx + 120, 0); c.fill(); }
    }));
    const m = add(g, shaded(new THREE.PlaneGeometry(18.8, 4.8), 0), plastic('#ffffff', { map: glass, rough: .15 }), 0, 5.2, -8.86); m.castShadow = false;
    for (const [w, h, x, y] of [[19.2, .2, 0, 7.7], [.2, 5, -9.5, 5.2], [.2, 5, 9.5, 5.2], [19.2, .14, 0, 2.75]]) add(g, block(w, h, .2, { r: .05 }), '#ffffff', x, y, -8.85);
    add(g, block(6.8, .2, .7, { r: .06 }), '#ffffff', 1, 2.45, -8.6);                                     // ledge, top y 2.55
    // flat bench under a barbell rack, plates in yellow and blue
    const bench = group(g, -5.6, 0, -4.6);
    add(bench, block(4.4, .36, 1.2, { r: .15 }), '#2d3340', 0, 1.32, 0);                                 // pad, top y 1.5
    for (const s of [-1, 1]) { add(bench, block(.3, 1.15, .9, { r: .06 }), '#9aa3ae', s * 1.7, .57, 0); add(bench, block(.4, .14, 1.3, { r: .05 }), '#9aa3ae', s * 1.7, .07, 0); }
    for (const s of [-1, 1]) { add(g, block(.32, 5.4, .32, { r: .06 }), '#5b6472', -5.6 + s * 2.6, 2.7, -6.6); add(g, block(1.2, .14, 1.2, { r: .04 }), '#5b6472', -5.6 + s * 2.6, .07, -6.6); add(g, block(.3, .3, .55, { r: .05 }), '#ffc928', -5.6 + s * 2.6, 4.2, -6.35); }
    add(g, tube(.08, 7.6), '#c9ced6', -5.6, 4.48, -6.35, 0, 0, 90);                                        // bar on the hooks
    for (const s of [-1, 1]) for (const [x, r, c] of [[3.05, .95, '#ffc928'], [3.3, .72, '#2f7be0']]) add(g, tube(r, .2), c, -5.6 + s * x, 4.48, -6.35, 0, 0, 90);
    // dumbbell rack: two sloped shelves of colourful pairs
    const rack = group(g, 6.6, 0, -6.6), cs = ['#ff5a4a', '#ffc928', '#22c08b', '#2f7be0', '#8d55ff'];
    for (const s of [-1, 1]) add(rack, block(.24, 3.2, 1.6, { r: .05 }), '#5b6472', s * 2.3, 1.6, 0);
    for (const [y, z, k] of [[1.1, .3, 0], [2.4, -.25, 1]]) {
      add(rack, block(4.6, .16, 1.0, { r: .04 }), '#9aa3ae', 0, y, z, k ? 8 : -8);
      for (let i = 0; i < 5; i++) { const d = group(rack, -1.8 + i * .9, y + .4, z), r = .26 + i * .03;
        for (const e of [-1, 1]) add(d, tube(r, .3), cs[(i + k * 2) % 5], 0, 0, e * .32, 90);
        add(d, tube(.08, .5), '#c9ced6', 0, 0, 0, 90); }
    }
    // two kettlebells by the rack, a towel on the bench end
    for (const [x, c] of [[5.6, '#2f7be0'], [6.6, '#ff5a4a']]) { add(g, ball(.48), c, x, .48, -4.4); add(g, once('gym-kb-handle', () => shaded(new THREE.TorusGeometry(.3, .07, 8, 20, Math.PI), .1)), c, x, .9, -4.4); }
    add(g, block(.9, .08, 1.1, { r: .03, shade: 0 }), '#ffffff', -7.3, 1.54, -4.6, 0, 8);
  },
  // Set sheet extras: Daniel on the bench with his shaker from 9 s, then flexing at the mirror with it on the ledge from 11.5 s (13.5 s)
  sheet(t, { kevin, daniel, camera }) {
    const S = this.SPOTS, scene = daniel.root.parent;
    if (t < 9) return;
    if (t < 11.5) {
      if (daniel.shaker.parent !== daniel.gripR) hold(daniel.gripR, daniel.shaker);
      pose(daniel, { ...POSES.sit(t), armR: [20, 8, 70], x: S.bench[0], y: S.bench[1], z: S.bench[2], face: 'smirk' });
      pose(kevin, { ...POSES.stand(t), x: -1.2, z: -2.6, yaw: -40, face: 'deadpan' });
      camera.position.set(-3.2, 4.6, 7.5); camera.lookAt(-5, 3, -4.6);
    } else {
      if (daniel.shaker.parent !== scene) { hold(daniel.gripR, null); scene.add(daniel.shaker); daniel.shaker.position.set(...S.shaker); }
      pose(daniel, { ...POSES.cheer(t), x: S.mirror[0], y: S.mirror[1], z: S.mirror[2], yaw: 180, face: 'smirk' });
      pose(kevin, { ...POSES.stand(t), x: -1.8, z: -2, yaw: 150, face: 'deadpan' });
      camera.position.set(4.2, 6, 6.5); camera.lookAt(.6, 3.8, -7.4);
    }
  },
  cast: [[-2.8, 2], [2.8, 2]],
  shot: { pos: [0, 4.6, 21], look: [0, 4.2, -3] },
  orbit: { look: [0, 2.6, -5], dist: 21, y: 10, arc: 28 },
};
