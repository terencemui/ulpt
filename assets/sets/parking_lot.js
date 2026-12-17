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
    flat(add(scene, block(200, 1, 200, { r: .02, shade: 0 }), '#5fbf4f', 0, -.62, 0));          // grass beyond
    flat(add(scene, block(70, 1, 70, { r: .02, shade: 0 }), '#6b707b', 0, -.5, 25));                        // asphalt, z -10 to 60
    // painted spaces: white lines between them, a wheel stop at the back of each
    for (const x of [...S.SPACES.map((c) => c - 4.5), S.SPACES.at(-1) + 4.5]) flat(add(scene, block(.28, .04, 15, { r: .01, shade: 0 }), '#ffffff', x, .02, 0));   // spaces 9 wide
    for (const x of S.SPACES) add(scene, block(4.2, .35, .55, { r: .14 }), '#d9d6ce', x, .18, -6.1);
    for (let x = -33; x <= 33; x += 6) flat(add(scene, block(3, .04, .28, { r: .01, shade: 0 }), '#ffd23f', x, .02, 16));   // dashed yellow lane centre
    // curb, sidewalk and a strip of grass with trees, bushes and a lamp post behind the row
    add(scene, block(70, .55, .6, { r: .12 }), '#e9e6de', 0, .28, -8.2);
    flat(add(scene, block(70, .4, 4, { r: .08, shade: 0 }), '#d9d6ce', 0, .2, -10.5));
    for (const [x, z, s] of [[-14, -15, 1.1], [3, -16, 1.2], [16, -14.5, 1]]) PROPS.tree(scene, x, z, s);
    for (const x of [-21, -6, 9.5, 24]) PROPS.bush(scene, x, -13);
    const lamp = group(scene, -4.5, 0, -10.5); add(lamp, tube(.16, 11), '#8b93a1', 0, 5.5, 0); add(lamp, block(.3, .3, 2.2, { r: .1 }), '#8b93a1', 0, 10.9, .9); add(lamp, block(.8, .3, 1.1, { r: .12 }), glowing('#fff3c4', .8), 0, 10.7, 1.7);
    // a blue P sign on a post by the curb
    const sign = group(scene, 5.5, 0, -9.6); add(sign, tube(.1, 5.2), '#8b93a1', 0, 2.6, 0); add(sign, block(1.9, 1.9, .12, { r: .2 }), '#ffffff', 0, 5.6, 0);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial({ roughness: .6, map: paint(128, 128, (c) => { c.fillStyle = '#2f6fd6'; c.fillRect(0, 0, 128, 128); chalk(c, 'P', 64, 22, 84, '#ffffff', 2); }) }));
    p.position.set(0, 5.6, .07); sign.add(p);
    PROPS.cloud(scene, -10, 20, -45, 1.4); PROPS.cloud(scene, 14, 24, -50, 1.2);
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
