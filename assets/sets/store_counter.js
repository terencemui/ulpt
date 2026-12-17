// Store counter (T10): a returns desk with a register, for return-policy and haggling tips. No real brands.
// Counter across the room at z -3.4, top at y 3.1, x -5..5. Register on it at x .6 (display faces the customer side, +z).
// Back wall at z -9 with a RETURNS sign and a NO RECEIPT? NO RETURN. sign. Kevin and Daniel stand on the customer side.
// Grip Props, buildable on their own:  hold(kevin.gripR, SETS.store_counter.makeReceipt());  hold(daniel.gripL, SETS.store_counter.makeCash());
// Both stand upright when the forearm points forwards (armR [10, 8, 80]; the sheet tips them back with [24, 8, 62]) and are printed on both faces.
SETS.store_counter = {
  makeReceipt() {   // a long white till receipt, .56 wide, 1.3 tall, torn zigzag at the top
    const g = new THREE.Group(), map = once('store_counter-receipt-tex', () => paint(160, 380, (c, W, H) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
      const line = (y, w, col = '#9aa0aa', h = 8) => { c.fillStyle = col; c.fillRect(18, y, w, h); };
      c.fillStyle = '#3a3f4a'; c.font = '800 26px "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'center'; c.fillText('RECEIPT', W / 2, 52);
      for (let i = 0; i < 9; i++) { line(84 + i * 24, 50 + (i * 37) % 40); c.fillRect(W - 48, 84 + i * 24, 30, 8); }
      c.fillStyle = '#3a3f4a'; c.fillRect(18, 316, W - 36, 4); c.font = '800 22px "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'left'; c.fillText('TOTAL', 18, 348); c.textAlign = 'right'; c.fillText('$$$', W - 18, 348);
    }));
    SETS.store_counter.twoSided(g, once('store_counter-receipt-geo', () => new THREE.PlaneGeometry(.56, 1.3)), once('store_counter-receipt-paper', () => new THREE.MeshStandardMaterial({ map, roughness: .8 })), 0, .55, 0, 0);
    return g;
  },

  makeCash() {   // three green bills fanned out of the fist, each .46 x .98
    const g = new THREE.Group(), map = once('store_counter-cash-tex', () => paint(256, 120, (c, W, H) => {
      c.fillStyle = '#86c97a'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#3f8a45'; c.lineWidth = 6; c.strokeRect(10, 10, W - 20, H - 20);
      c.fillStyle = '#5fae5c'; c.beginPath(); c.ellipse(W / 2, H / 2, 34, 34, 0, 0, TAU); c.fill();
      c.fillStyle = '#2f6e36'; c.font = '900 46px "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', W / 2, H / 2 + 2);
      for (const x of [34, W - 34]) { c.beginPath(); c.arc(x, H / 2, 12, 0, TAU); c.fill(); }
    }));
    const bill = once('store_counter-cash-mat', () => new THREE.MeshStandardMaterial({ map, roughness: .7 }));
    // the texture runs along the bill's length, turned 90° so it lies along +y out of the fist
    [-14, 0, 14].forEach((a, i) => SETS.store_counter.twoSided(g, once('store_counter-cash-geo', () => new THREE.PlaneGeometry(.98, .46)), bill, Math.sin(a * D) * -.3, .36, i * .02, 90 + a));
    return g;
  },

  // a flat printed sheet readable from both faces (a DoubleSide plane would show the back mirrored)
  twoSided(parent, geo, mat, x, y, z, rz) {
    for (const [dz, ry] of [[.003, 0], [-.003, 180]]) add(parent, geo, mat, x, y, z + dz, 0, ry, ry ? -rz : rz).castShadow = false;
  },

  make(scene) {
    makeRoom(scene, { w: 22, d: 40, back: -9, wall: '#e3f1f6', ceiling: '#f3f4f2', floor: null, lamps: 2 });
    const g = group(scene), S = SETS.store_counter;
    // tiled store floor
    const tiles = paint(256, 256, (c) => { c.fillStyle = '#f2efe8'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#dcd6ca'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); });
    tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(22 / 4, 40 / 4);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(22, 40), new THREE.MeshStandardMaterial({ map: tiles, roughness: .6 }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 11); fl.receiveShadow = true; g.add(fl);
    // the counter: white top, teal front panel with a stripe
    const c = group(g, 0, 0, -3.4);
    add(c, block(10.4, .3, 2.3, { r: .1 }), '#ffffff', 0, 2.95, 0);
    add(c, block(10, 2.8, 2, { r: .12 }), '#2aa7a0', 0, 1.4, 0);
    add(c, block(10.04, .34, .1, { r: .04 }), '#ffc928', 0, 2.1, 1.0);
    add(c, block(10.04, .4, .1, { r: .04 }), '#1f8079', 0, .2, 1.0);
    // register: base, cash drawer slid out to the customer side, keypad, a display facing the customer, a receipt printer
    const r = group(c, .6, 3.1, 0);
    add(r, block(2.2, .8, 1.6, { r: .12 }), '#5b6270', 0, .4, 0);
    add(r, block(2.0, .32, .7, { r: .06 }), '#4a505c', 0, .16, 1.0);                       // drawer, open
    ['#86c97a', '#86c97a', '#b7e0ae', '#d9b048'].forEach((col, i) => add(r, block(.4, .1, .5, { r: .03 }), col, -.66 + i * .44, .34, 1.02));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) add(r, block(.22, .08, .18, { r: .04 }), i === 2 && j === 2 ? '#f0573f' : '#e8ebef', -.55 + i * .3, .84, -.35 + j * .24);
    const disp = group(r, .45, .9, .05); disp.rotation.x = -18 * D;
    add(disp, tube(.08, .8), '#5b6270', 0, .4, -.2);
    add(disp, block(1.1, .7, .14, { r: .06 }), '#3a3f4a', 0, .95, -.2);
    const scr = add(disp, new THREE.PlaneGeometry(.92, .52), new THREE.MeshBasicMaterial({ map: paint(184, 104, (x, W, H) => {
      x.fillStyle = '#1b3b2a'; x.fillRect(0, 0, W, H); x.fillStyle = '#7dff9a'; x.font = '800 40px "Courier New", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('$0.00', W / 2, H / 2 + 2);
    }) }), 0, .95, -.12); scr.castShadow = false;
    const pr = group(r, -.75, .8, -.2);
    add(pr, block(.7, .4, .7, { r: .08 }), '#e8ebef', 0, .2, 0);
    const curl = S.makeReceipt(); curl.position.set(0, .3, .05); curl.rotation.x = -12 * D; curl.scale.setScalar(.8); pr.add(curl);   // fresh receipt coming out
    // card reader and a service bell
    add(c, block(.5, .12, .8, { r: .05 }), '#3a3f4a', -1.9, 3.16, .4, 0, -15);
    add(c, block(.38, .06, .3, { r: .03 }), '#9fd6ff', -1.91, 3.24, .3, 0, -15);
    add(c, tube(.32, .1), '#3a3f4a', 3.4, 3.15, .5); add(c, lathe('bell', [[0, .42], [.18, .38], [.3, .2], [.34, 0], [0, 0]], 24), '#ffd667', 3.4, 3.2, .5); add(c, ball(.07), '#ffd667', 3.4, 3.64, .5);
    // a returned item: a plain box with a bag beside it
    add(c, block(1.2, .8, .9, { r: .06 }), '#c9965b', -3.6, 3.5, 0, 0, 12);
    add(c, block(1.22, .04, .2, { r: .02, shade: 0 }), '#e7d7a8', -3.6, 3.91, 0, 0, 12);
    // behind the counter: stocked shelves and two signs
    PROPS.shelf(g, -5.5, -8.2, 0, 6); PROPS.shelf(g, 5.5, -8.2, 0, 6);
    const sign = (x, y, w, h, bg, fg, lines) => PROPS.poster(g, x, y, -8.9, 0, (p, W, H) => {
      p.fillStyle = bg; p.fillRect(0, 0, W, H); p.fillStyle = fg; p.textAlign = 'center'; p.textBaseline = 'middle';
      lines.forEach(([t, px], i) => { p.font = `900 ${px}px "Helvetica Neue", Arial, sans-serif`; p.fillText(t, W / 2, H * (i + .5) / lines.length); });
    }, w, h);
    sign(0, 8.6, 7, 1.7, '#f0573f', '#ffffff', [['RETURNS', 46]]);
    sign(0, 5.9, 4.2, 2.2, '#ffffff', '#3a3f4a', [['NO RECEIPT?', 30], ['NO RETURN.', 30]]);
  },
  cast: [[-3, .2], [3.2, .2]],
  shot: { pos: [0, 5, 18], look: [0, 4, -2.5] },
  orbit: { look: [0, 3.4, -3], dist: 19, y: 8, arc: 30 },
  // Set sheet: Kevin holds up the receipt, Daniel fans the cash in his left hand (the shaker stays in his right)
  sheet(t, { kevin, daniel }) {
    const S = SETS.store_counter;
    if (!kevin.gripR.children.length) { hold(kevin.gripR, S.makeReceipt()); hold(daniel.gripL, S.makeCash()); }
    pose(kevin, { ...POSES.stand(t, 0), x: S.cast[0][0], z: S.cast[0][1], face: 'deadpan', armR: [24, 8, 62] });
    pose(daniel, { ...POSES.stand(t, 1.7), x: S.cast[1][0], z: S.cast[1][1], face: 'smirk', armL: [24, 8, 62] });
  },
};
