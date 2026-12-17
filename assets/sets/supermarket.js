// Supermarket Set (T09): an aisle of stocked shelves, a shopping cart and a free-sample stand. No brands: plain coloured packs.
// make(scene) returns { cart, stand, cups }: move the cart, or hide a cup on the tray when Kevin takes it.
// Push the cart: put it CART_REACH in front of the pusher, same yaw, and pose his arms with PUSH_ARMS (both hands land on the handle).
// Take a sample: hold(kevin.gripR, SETS.supermarket.sample()).position.y = .5 (so the cup pokes out of the fist) and hide one of
// the tray's cups (visible = false). The tray top is at TRAY_Y; armR [40, 0, 50] lifts the cup up to his chin.
SETS.supermarket = {
  CART_REACH: 1.45,                          // handle distance in front of the pusher's root, along his facing
  PUSH_ARMS: { armL: [50, 4, 22], armR: [50, 4, 22], lean: 6 },
  TRAY_Y: 2.45,                              // top of the sample stand's tray (the stand is at make().stand)
  // a paper sample cup with a cheese cube on a toothpick. Origin at the cup's base, +y up, so it sits upright in a Grip
  sample(parent = null) {
    const g = group(parent);
    add(g, tube(.13, .26, { top: .17 }), '#ffffff', 0, .13, 0); add(g, tube(.165, .04), '#e8384f', 0, .25, 0);
    add(g, block(.17, .17, .17, { r: .04 }), '#ffd23f', 0, .32, 0); add(g, tube(.015, .36, { seg: 5 }), '#d8b27a', 0, .44, 0);
    return g;
  },
  // a wire cart. Origin on the floor under the middle of the handle; the basket goes off towards +z
  cart(parent = null) {
    const g = group(parent), steel = '#c9d1da', dark = '#7d8794';
    const wire = once('supermarket.cartwire', () => { const t = paint(128, 128, (c) => { c.strokeStyle = '#b4bfcb'; c.lineWidth = 9; for (let i = 0; i <= 128; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 128); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(128, i); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
    const mesh = (w, h, rep, x, y, z, ry) => { const t = wire.clone(); t.needsUpdate = true; t.repeat.set(rep[0], rep[1]);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, alphaTest: .4, transparent: true, side: THREE.DoubleSide, roughness: .4, metalness: .2 }));
      m.position.set(x, y, z); m.rotation.y = ry * D; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    const W = 2.6, z0 = .35, z1 = 3.75, y0 = 1.5, y1 = 2.85, zm = (z0 + z1) / 2;
    mesh(W, y1 - y0, [6, 3], 0, (y0 + y1) / 2, z0, 0); mesh(W, y1 - y0, [6, 3], 0, (y0 + y1) / 2, z1, 0);
    for (const s of [-1, 1]) mesh(z1 - z0, y1 - y0, [8, 3], s * W / 2, (y0 + y1) / 2, zm, 90);
    const floor = mesh(W, z1 - z0, [6, 8], 0, y0, zm, 0); floor.rotation.x = -90 * D;
    for (const y of [y0, y1]) { for (const z of [z0, z1]) add(g, block(W + .1, .1, .1, { r: .04 }), steel, 0, y, z); for (const s of [-1, 1]) add(g, block(.1, .1, z1 - z0 + .1, { r: .04 }), steel, s * W / 2, y, zm); }
    for (const s of [-1, 1]) for (const z of [z0, z1]) add(g, block(.1, y1 - y0, .1, { r: .04 }), steel, s * W / 2, (y0 + y1) / 2, z);
    // handle: a blue grip bar at hand height, on two struts off the back of the basket
    add(g, tube(.09, W + .3), '#2f7be0', 0, 2.95, 0, 0, 0, 90);
    for (const s of [-1, 1]) add(g, block(.1, .1, .5, { r: .04 }), steel, s * (W / 2 - .05), 2.92, .17, -12);
    // chassis: legs, a bottom tray and four wheels
    for (const s of [-1, 1]) { add(g, block(.12, y0 - .3, .12, { r: .05 }), steel, s * W / 2.2, (y0 + .3) / 2, z0 + .05, 8); add(g, block(.12, y0 - .3, .12, { r: .05 }), steel, s * W / 2.4, (y0 + .3) / 2, z1 - .2, -4); }
    add(g, block(W - .2, .08, z1 - z0 - .4, { r: .03 }), steel, 0, .55, zm);
    for (const s of [-1, 1]) for (const z of [z0 + .15, z1 - .3]) { add(g, block(.14, .14, .14, { r: .04 }), dark, s * W / 2.3, .36, z); add(g, tube(.2, .14), '#2b2f38', s * W / 2.3, .2, z, 0, 0, 90); }
    return g;
  },
  make(scene) {
    const S = SETS.supermarket, r = rng(9), BACK = -18;
    // a flat picture (a painted canvas) on a parent, facing +z unless turned by ry degrees
    const decal = (parent, tex, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .7 })); m.position.set(x, y, z); m.rotation.y = ry * D; m.receiveShadow = true; parent.add(m); return m; };
    const packs = ['#e84a5f', '#2aa7a0', '#f6b73c', '#4a7fe0', '#8d55ff', '#59b84a', '#ff8fb0', '#ff7a2f'];
    makeRoom(scene, { w: 26, d: 40, h: 11, back: BACK, wall: '#eaf3ee', ceiling: '#f3f1ea', floor: null, lamps: 4 });
    // floor: big white and pale grey tiles
    const tiles = paint(256, 256, (c) => { c.fillStyle = '#f4f4f1'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#dcdfe2'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); });
    tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(26 / 5, 40 / 5);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 40), new THREE.MeshStandardMaterial({ map: tiles, roughness: .55 })); fl.rotation.x = -90 * D; fl.position.z = BACK + 20; fl.receiveShadow = true; scene.add(fl);
    // one stocked shelf face along +z of a group: shelves with boxes, cans and bottles, a yellow price strip on each edge
    const stock = (g, len, z) => {
      for (const [i, y] of [.25, 1.65, 3.05, 4.45].entries()) {
        add(g, block(len, .14, 1.2, { r: .04 }), '#f7f7f4', 0, y, z); add(g, block(len, .2, .04, { r: .02, shade: 0 }), '#ffd23f', 0, y, z + .61);
        for (let x = -len / 2 + .35; x < len / 2 - .3;) {
          const kind = (i + Math.floor(r() * 3)) % 3, c = packs[Math.floor(r() * packs.length)], b = y + .07;
          if (kind === 0) { const w = .55 + r() * .25, h = .95 + r() * .2; add(g, block(w, h, .8, { r: .05 }), c, x + w / 2, b + h / 2, z); add(g, block(w * .8, h * .32, .04, { r: .02, shade: 0 }), '#ffffff', x + w / 2, b + h * .55, z + .41); x += w + .06; }
          else if (kind === 1) { for (const dz of [-.22, .22]) { add(g, tube(.22, .55), c, x + .22, b + .28, z + dz); add(g, tube(.225, .2), '#ffffff', x + .22, b + .3, z + dz); } x += .5; }
          else { add(g, tube(.2, .8, { top: .17 }), c, x + .2, b + .4, z); add(g, tube(.08, .32), c, x + .2, b + .95, z); add(g, tube(.1, .12), '#ffffff', x + .2, b + 1.14, z); x += .48; }
        }
      }
    };
    // a gondola: a run of shelving, stocked on both faces, along z (yaw 90), with a white back panel and base
    const gondola = (x, z0, z1, sides = [1, -1]) => {
      const len = z1 - z0, g = group(scene, x, 0, (z0 + z1) / 2); g.rotation.y = 90 * D;
      add(g, block(len, 5.6, .2, { r: .05 }), '#ffffff', 0, 2.8, 0); add(g, block(len, .3, 2.8, { r: .05 }), '#d0d5da', 0, .15, 0);
      for (const s of sides) { const f = group(g); f.rotation.y = s > 0 ? 0 : 180 * D; stock(f, len, .72); }
      for (const e of [-1, 1]) add(g, block(.2, 5.6, 2.9, { r: .06 }), '#ffffff', e * len / 2, 2.8, 0);
      return g;
    };
    gondola(-5.6, -16, -1.5); gondola(5.6, -16, -1.5); gondola(-12.2, -16, 8, [1]); gondola(12.2, -16, 8, [-1]);
    // end caps facing the camera: a stack of cans under a SALE sign
    for (const s of [-1, 1]) {
      const g = group(scene, s * 5.6, 0, -1.5 + .25); add(g, block(2.6, .8, 1.4, { r: .08 }), '#2f7be0', 0, .4, .6);
      [5, 4, 3].forEach((n, row) => { for (let i = 0; i < n; i++) add(g, tube(.24, .55), packs[(row + (s > 0 ? 3 : 0)) % packs.length], (i - (n - 1) / 2) * .5, 1.08 + row * .57, .6); });
      const sale = paint(256, 128, (c) => { c.fillStyle = '#ff4f5e'; c.fillRect(0, 0, 256, 128); chalk(c, 'SALE', 128, 30, 66, '#ffffff', 4); });
      add(g, block(2.2, 1.1, .1, { r: .05 }), '#ffffff', 0, 3.4, .2);
      decal(g, sale, 2, .95, 0, 3.4, .26);
    }
    // hanging aisle sign over the aisle, and a GROCERY banner on the back wall (sign: a two-sided board)
    const sign = (text, color, y, z, w, h) => { const t = paint(Math.round(64 * w), Math.round(64 * h), (c, W2, H2) => { c.fillStyle = color; c.fillRect(0, 0, W2, H2); chalk(c, text, W2 / 2, H2 * .22, H2 * .56, '#ffffff', 7); });
      const g = group(scene, 0, y, z); add(g, block(w + .2, h + .2, .12, { r: .05 }), '#ffffff'); for (const s of [-1, 1]) decal(g, t, w, h, 0, 0, s * .07, s > 0 ? 0 : 180); return g; };
    const aisle = sign('AISLE 3', '#2f7be0', 8.6, -1.5, 4.4, 1.2); for (const s of [-1, 1]) add(aisle, tube(.03, 2), '#9aa3b4', s * 1.8, 1.6, 0);
    sign('GROCERY', '#22a06b', 7.4, BACK + .2, 8, 1.6);
    // free-sample stand: a checked tablecloth, a silver tray of cups and a FREE sign on a post
    const stand = group(scene, -3.7, 0, 2), cloth = paint(128, 128, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(232,56,79,.85)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 32, 0, 16, 128); c.fillRect(0, i * 32, 128, 16); } });
    cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping; cloth.repeat.set(2, 2);
    add(stand, block(2.6, 2.3, 1.4, { r: .08, shade: .1 }), plastic('#ffffff', { map: cloth }), 0, 1.15, 0);
    add(stand, tube(.85, .08, { seg: 32 }), '#d7dde3', 0, 2.36, 0); add(stand, tube(.92, .05, { seg: 32 }), '#b9c2cc', 0, 2.42, 0);
    const cups = []; for (let i = 0; i < 7; i++) { const a = i / 6 * TAU, rr = i === 6 ? 0 : .52; cups.push(S.sample(stand)); cups[i].position.set(rr * Math.cos(a), S.TRAY_Y, rr * Math.sin(a)); }
    add(stand, tube(.06, 2.2), '#9aa3b4', -.95, 3.4, -.45); const free = paint(256, 160, (c) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, 256, 160); chalk(c, 'FREE', 128, 22, 70, '#e8384f', 5); chalk(c, 'SAMPLES', 128, 112, 30, '#221b1d', 6); });
    add(stand, block(1.7, 1.08, .1, { r: .05 }), '#ffffff', -.95, 4.8, -.45);
    decal(stand, free, 1.56, .94, -.95, 4.8, -.39);
    // the cart, parked front right, angled into the shot
    const cart = S.cart(scene); cart.position.set(4.4, 0, 2.2); cart.rotation.y = -150 * D;
    return { cart, stand, cups };
  },
  cast: [[-1.4, 3.4], [.9, 3.6]],
  orbit: { look: [0, 3.4, -2], dist: 20, y: 6.5, arc: 28 },
  shot: { pos: [0, 6.4, 23], look: [0, 3.9, -3] },
};
