// Parking lot Set (T14): a row of painted spaces on bright asphalt, a curb and sidewalk behind them, a few clean generic cars and
// Kevin's car (SETS.kevins_car.car) backed into the middle space, nose towards the camera (+z). No brands: plain colours, a blue P sign.
// make(scene) returns { kevinsCar, cars }: kevinsCar is kevins_car's { root, wheel, phoneSpot }. Space centres: x in SPACES, z = 0.
// Park another car: SETS.parking_lot.sedan(scene, '#e0464e').position.set(SPACES[i], 0, 0) (nose +z; rotation.y = Math.PI to pull in nose first).
SETS.parking_lot = {
  SPACES: [-18, -9, 0, 9, 18],               // x of each space's centre; Kevin's car takes 0, -9 is left empty
  // a plain, clean generic car, about Kevin's car's size: glossy one-colour body, dark glass, no dents. Nose towards +z, on y 0
  sedan(parent, color) {
    const g = group(parent), glass = '#3b4656', dark = '#2a2b30';
    for (const x of [-3.35, 3.35]) for (const z of [-4.3, 4.3]) { add(g, tube(1.05, .9, { seg: 24 }), dark, x, 1.05, z, 0, 0, 90); add(g, tube(.6, .94, { seg: 20 }), '#e3e6eb', x, 1.05, z, 0, 0, 90); }
    add(g, block(7, 2.3, 13.2, { r: .55 }), color, 0, 2.15, 0);                       // body: lower and sleeker than Kevin's boxy car
    add(g, block(6.1, 2.1, 6.2, { r: .6 }), glass, 0, 4.25, -.8);                    // greenhouse: all dark glass
    add(g, block(6.3, .35, 5.0, { r: .17 }), color, 0, 5.35, -.8);                    // roof
    add(g, block(6.22, 2.0, .45, { r: .1 }), color, 0, 4.25, -.8);                   // B pillars (one strip through, showing on both sides)
    add(g, block(3.4, .6, .1, { r: .1 }), '#4a4e58', 0, 2.0, 6.62);                   // grille
    for (const s of [-1, 1]) { add(g, block(1.4, .6, .14, { r: .25 }), glowing('#fff6d8', 1.1), s * 2.5, 2.5, 6.6); add(g, block(1.3, .5, .14, { r: .2 }), glowing('#ff5a4a', .9), s * 2.5, 2.6, -6.6); }
    add(g, block(7.1, .5, .3, { r: .2 }), '#d6d9df', 0, 1.3, 6.65); add(g, block(7.1, .5, .3, { r: .2 }), '#d6d9df', 0, 1.3, -6.65);   // bumpers, straight
    for (const s of [-1, 1]) add(g, block(.5, .6, .9, { r: .2 }), color, s * 3.7, 3.5, 2.0);                                        // side mirrors
    return g;
  },
  make(scene) {
    const S = SETS.parking_lot, flat = (m) => { m.castShadow = false; return m; };
    // ground runs far past the camera's far plane (260) on every side, so no edge shows at any orbit angle
    flat(add(scene, block(600, 1, 600, { r: .02, shade: 0 }), '#5fbf4f', 0, -.62, 0));          // grass beyond
    flat(add(scene, block(240, 1, 160, { r: .02, shade: 0 }), '#6b707b', 0, -.5, 70));                       // asphalt, z -10 to 150
    // painted spaces: white lines between them across the whole lot, a wheel stop at the back of each of ours
    for (let x = -76.5; x <= 76.5; x += 9) flat(add(scene, block(.28, .04, 15, { r: .01, shade: 0 }), '#ffffff', x, .02, 0));   // spaces 9 wide
    for (const x of S.SPACES) add(scene, block(4.2, .35, .55, { r: .14 }), '#d9d6ce', x, .18, -6.1);
    for (let x = -117; x <= 117; x += 6) flat(add(scene, block(3, .04, .28, { r: .01, shade: 0 }), '#ffd23f', x, .02, 16));   // dashed yellow lane centre
    for (let x = -112.5; x <= 112.5; x += 9) flat(add(scene, block(.28, .04, 15, { r: .01, shade: 0 }), '#ffffff', x, .02, 34));  // a second row out front, past the caption area
    // white lane arrows (shaft + two angled heads) and a zebra crossing from the sidewalk side, off to the left
    for (const [x, dir] of [[-27, 1], [27, -1]]) { flat(add(scene, block(3.2, .04, .45, { r: .01, shade: 0 }), '#ffffff', x, .02, 12.5)); for (const s of [-1, 1]) flat(add(scene, block(1.5, .04, .4, { r: .01, shade: 0 }), '#ffffff', x + dir * 1.25, .02, 12.5 + s * .45, 0, s * dir * 40)); }
    for (let x = -42.5; x <= -33.5; x += 1.5) flat(add(scene, block(.8, .04, 16, { r: .01, shade: 0 }), '#ffffff', x, .02, 16));
    // curb, sidewalk, a strip of grass with trees and bushes, then the shops
    add(scene, block(240, .55, .6, { r: .12 }), '#e9e6de', 0, .28, -8.2);
    flat(add(scene, block(240, .4, 4, { r: .08, shade: 0 }), '#d9d6ce', 0, .2, -10.5));
    flat(add(scene, block(240, .4, 8, { r: .08, shade: 0 }), '#d9d6ce', 0, .2, -21));                     // shop-front walk
    for (const [x, z, s] of [[-14, -15, 1.1], [3, -16, 1.2], [16, -14.5, 1], [-32, -15, 1.15], [30, -15.5, 1.1], [-50, -15, 1], [46, -14.8, 1.2], [-68, -15.5, 1.1], [64, -15, 1]]) PROPS.tree(scene, x, z, s);
    for (const x of [-41, -21, -6, 9.5, 24, 38, 55, -58]) PROPS.bush(scene, x, -13);
    const lamp = (x) => { const l = group(scene, x, 0, -10.5); add(l, tube(.16, 11), '#8b93a1', 0, 5.5, 0); add(l, block(.3, .3, 2.2, { r: .1 }), '#8b93a1', 0, 10.9, .9); add(l, block(.8, .3, 1.1, { r: .12 }), glowing('#fff3c4', .8), 0, 10.7, 1.7); };
    for (const x of [-40.5, -22.5, -4.5, 22.5, 40.5]) lamp(x);
    // a blue P sign on a post by the curb
    const sign = group(scene, 5.5, 0, -9.6); add(sign, tube(.1, 5.2), '#8b93a1', 0, 2.6, 0); add(sign, block(1.9, 1.9, .12, { r: .2 }), '#ffffff', 0, 5.6, 0);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial({ roughness: .6, map: paint(128, 128, (c) => { c.fillStyle = '#2f6fd6'; c.fillRect(0, 0, 128, 128); chalk(c, 'P', 64, 22, 84, '#ffffff', 2); }) }));
    p.position.set(0, 5.6, .07); sign.add(p);
    // a cart corral (rails, a few carts) taking the space at x -27, and a bench on the sidewalk
    const corral = group(scene, -27, 0, 1); for (const s of [-1, 1]) { add(corral, block(.25, 1.6, 7, { r: .1 }), '#e94b3c', s * 1.6, .8, 0); add(corral, block(.25, .25, 7, { r: .1 }), '#e94b3c', s * 1.6, 2.4, 0); }
    for (const z of [-2, 0, 2]) { const c = group(corral, 0, 0, z); add(c, block(2, 1.4, 1.6, { r: .15 }), '#c6ccd6', 0, 1.6, 0); add(c, block(2.1, .15, .15, { r: .07 }), '#e94b3c', 0, 2.5, .9); for (const s of [-1, 1]) add(c, tube(.2, .2, { seg: 12 }), '#2a2b30', s * .8, .2, 0, 0, 0, 90); }
    const bench = group(scene, -13, 0, -11); add(bench, block(4.2, .3, 1.2, { r: .1 }), '#d2894a', 0, 1.1, 0); add(bench, block(4.2, 1, .25, { r: .1 }), '#d2894a', 0, 1.9, -.5); for (const s of [-1, 1]) add(bench, block(.25, 1, 1, { r: .08 }), '#5b6170', s * 1.8, .5, 0);
    for (const x of [-26, 14]) { add(scene, block(2, 1.4, 2, { r: .2 }), '#e8a25a', x, .9, -18.5); PROPS.bush(scene, x, -18.5, .75, '#5fc24a').position.y = 1.4; }   // planters by the shops
    // the strip mall: one long low building across the whole back, a coloured storefront every 12
    const mall = group(scene, 0, 0, -25), cols = ['#ff7a59', '#2fb3a5', '#ffc23d', '#6b8cff', '#ff6f91', '#59b84a'], words = ['SHOP', 'OPEN', 'DELI', 'BOOKS', 'SALE', 'PETS', 'CAFE', 'TOYS'];
    add(mall, block(244, 11, 6, { r: .1 }), '#f4ead8', 0, 5.5, -3);
    add(mall, block(244, 1, 6.6, { r: .1 }), '#e3d4bb', 0, 11.3, -3);
    for (let i = -10; i <= 10; i++) { const x = i * 12, col = cols[(i + 60) % cols.length], word = words[(i + 80) % words.length];
      add(mall, block(9.6, 5.2, .3, { r: .05 }), '#a9dcf7', x, 3.2, .05);                         // window wall
      add(mall, block(2.4, 4.6, .3, { r: .05 }), '#5e88a8', x + 3, 2.6, .12);                    // door
      add(mall, block(10.4, .9, 2.2, { r: .2 }), col, x, 6.4, 1); add(mall, block(10.4, .35, 2.3, { r: .1 }), '#ffffff', x, 5.9, 1.05);   // awning
      const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(7, 2), new THREE.MeshStandardMaterial({ roughness: .6, map: paint(256, 72, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 72); chalk(c, word, 128, 14, 44, '#ffffff', i + 20); }) }));
      signMesh.position.set(x, 8.9, .08); mall.add(signMesh);
      add(mall, block(.5, 11, .6, { r: .1 }), '#e3d4bb', x + 6, 5.5, .1); }
    // a far skyline of plain pastel towers, and more trees, behind the mall
    const r = rng(14), tones = ['#a9c4e8', '#c4b5e6', '#9fd3d0', '#f2c9a0', '#b8d0f0'];
    for (let x = -150; x <= 150; x += 11 + r() * 6) { const h = 14 + r() * 18, w = 8 + r() * 7; add(scene, block(w, h, 8, { r: .2, shade: .08 }), tones[Math.floor(r() * tones.length)], x, h / 2, -70 - r() * 25).castShadow = false; }
    for (let x = -120; x <= 120; x += 9) PROPS.tree(scene, x + r() * 4, -38 - r() * 6, 1.3 + r() * .5, r() > .5 ? '#58b947' : '#4aa83e');
    for (const [x, y, z, s] of [[-10, 26, -45, 1.4], [14, 30, -50, 1.2], [-40, 34, -60, 1.6], [40, 28, -55, 1.3], [-70, 40, -80, 1.8], [75, 38, -75, 1.7], [0, 44, -90, 2]]) PROPS.cloud(scene, x, y, z, s);
    // a few more parked cars down the row
    for (const [c, x, ry] of [['#2fb3a5', -36, 0], ['#ffc23d', 36, 180], ['#6b8cff', 54, 0], ['#f5f6f8', -54, 180], ['#ff7a59', -72, 0], ['#7c8796', 72, 0]]) { const g = S.sedan(scene, c); g.position.set(x, 0, 0); g.rotation.y = ry * D; }
    // the cars: Kevin's backed into the middle space, nose out; the generic ones clean and plain, a mix of nose-in and backed in
    const kevinsCar = SETS.kevins_car.car(scene); kevinsCar.root.position.x = S.SPACES[2];
    const cars = [['#e0464e', -18, 0], ['#f5f6f8', 9, 180], ['#7c8796', 18, 0]].map(([c, x, ry]) => { const g = S.sedan(scene, c); g.position.set(x, 0, 0); g.rotation.y = ry * D; return g; });
    return { kevinsCar, cars };
  },
  stage: { sky: '#7cc6ff', shadow: [-30, 30, 24, -30] },
  cast: [[-6.2, 6.5], [7.6, 10.5]],                               // Kevin in the empty space by his driver's door, Daniel in front of the white car for scale
  orbit: { look: [0, 3.2, 2], dist: 36, y: 14, arc: 32 },
  shot: { pos: [0, 19, 44], look: [0, 2.4, 2] },
};
