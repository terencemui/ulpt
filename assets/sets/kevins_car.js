// Kevin's car (T07), a Prop shown on a street: a faded, dented, slightly-worn-but-proud little boxy car, outside and inside. Faces +z, sits on y 0,
// left-hand drive (US): driver's seat on the car's left, +x (facing +z, +x is on your left). Kevin at the wheel: car.root.add(kevin.root); pose(kevin, SETS.kevins_car.drive(t)).
// Phone on the dash: put it at car.phoneSpot (a folded napkin on the dash, car-local). Camera: SETS.kevins_car.frame(camera, car, 'windshield' | 'side'); both look from the driver's side, so the wheel reads screen-left.
// Just the car, anywhere (e.g. a parking lot): const car = SETS.kevins_car.car(parent); car.root.position.set(x, 0, z).
SETS.kevins_car = {
  make(scene) { makeStreet(scene); PROPS.tree(scene, -9.5, -8, 1.1); PROPS.bush(scene, 9, -4); PROPS.cloud(scene, -8, 17, -40, 1.4); return this.car(scene); },
  stage: { sky: '#7cc6ff', shadow: [-24, 24, 24, -30] },
  DRIVER: [1.6, -.9],                                      // car-local [x, z] of the driver's seat
  cast: [[1.6, -.9], [-6.2, -3]],                          // Kevin in the driver's seat (the sheet sits him), Daniel beside the passenger door for scale
  orbit: { look: [0, 3.4, 0], dist: 21, y: 7, arc: -90 },  // from the driver's side round to the passenger's
  // the Set sheet (car at the origin): the windshield framing from 6 s, then the side window from 9.5 s, Kevin at the wheel throughout.
  // A test phone lies on the dash spot, then from 11.5 s Kevin holds it up in his window-side hand
  sheet(t, { kevin, camera }) {
    const scene = kevin.root.parent, phone = this._phone || (this._phone = add(scene, block(.5, .9, .1, { r: .08 }), '#2b2d33'));
    const up = t >= 11.5;
    pose(kevin, up ? { ...this.drive(t), armR: [30, 12, 80], face: 'smug' } : this.drive(t));
    if (up) { hold(kevin.gripR, phone); phone.position.set(0, .6, 0); phone.rotation.set(0, 90 * D, 0); }
    else { hold(kevin.gripR, null); scene.add(phone); phone.position.set(...this.phoneSpot); phone.rotation.set(-90 * D, 0, 12 * D); }
    if (t >= 9.5) this.frame(camera, { root: scene }, 'side');
  },

  // car-local camera framings for 9:16 (Kevin's head at about [1.6, 6.3, -.9]). Both sit on the driver's side (+x) looking across, so the wheel is screen-left and his face shows
  shots: {
    windshield: { pos: [7.5, 6.6, 13], look: [1.0, 5.2, -1] },   // 3/4 from the front driver's corner, over the hood, through the glass
    side: { pos: [13.5, 6.4, 4], look: [1.6, 5.3, -.4] },         // through the rolled-down driver's window, from slightly ahead
  },
  frame(camera, car, name) {
    const s = this.shots[name]; if (!s) throw new Error(`kevins_car.frame: no shot '${name}'`);
    const w = (p) => car.root.localToWorld(new THREE.Vector3(...p));
    car.root.updateMatrixWorld(); camera.position.copy(w(s.pos)); camera.lookAt(w(s.look));
  },
  // Kevin (or anyone) at the wheel, car-local: hands on the wheel. Spread over it to change the face or free a hand
  drive: (t, s = 0) => ({ ...POSES.sit(t, s), x: SETS.kevins_car.DRIVER[0], y: 1.15, z: SETS.kevins_car.DRIVER[1], armL: [56, -18, 34], armR: [56, -18, 34], lean: -2, head: [0, 3 * Math.sin(t * 1.3 + s), 0], face: 'deadpan' }),

  phoneSpot: [.1, 4.25, 2.1],                           // car-local: the top of the napkin on the dash
  // returns { root, wheel, phoneSpot }: the car alone, nose towards +z, on y 0
  car(parent) {
    const root = group(parent), DX = this.DRIVER[0], FLOOR = 1.15, BELT = 3.7, ROOF = 7.35;
    const faded = '#ecd385', door = '#9fb6cf', trim = '#5b5f6b', seat = '#c79a6a', dash = '#6a6f7c';   // faded: a sun-washed yellow
    const glass = once('kcarglass', () => new THREE.MeshStandardMaterial({ color: '#d8f1ff', transparent: true, opacity: .06, roughness: .35, depthWrite: false, side: THREE.DoubleSide }));
    const pane = (w, h, x, y, z, rx = 0, ry = 0) => { const m = add(root, new THREE.PlaneGeometry(w, h), glass, x, y, z, rx, ry); m.castShadow = false; return m; };

    // wheels (one hubcap missing)
    for (const [x, z, cap] of [[3.35, 4.3, 1], [-3.35, 4.3, 1], [3.35, -4.3, 0], [-3.35, -4.3, 1]]) {
      add(root, tube(1.05, .9, { seg: 24 }), '#2a2b30', x, 1.05, z, 0, 0, 90);
      add(root, tube(cap ? .62 : .34, .94, { seg: 20 }), cap ? '#d5d8de' : '#7a7d86', x, 1.05, z, 0, 0, 90);
    }
    // body tub: floor, sills, hood, trunk, firewall and back
    add(root, block(7, .4, 13.2, { r: .12 }), trim, 0, FLOOR - .2, 0);
    add(root, block(7, BELT - .9, 4.3, { r: .45 }), faded, 0, (BELT + .9) / 2 - .15, 4.55);           // hood block
    add(root, block(7, BELT - 1.1, 3.2, { r: .45 }), faded, 0, (BELT + 1.1) / 2 - .25, -5.0);         // trunk block
    for (const x of [-1, 1]) {
      add(root, block(.32, BELT - .9, 6.3, { r: .14 }), x > 0 ? door : faded, x * 3.34, (BELT + .9) / 2, -.75);   // doors: the driver's is a mismatched blue
      add(root, block(.08, .08, 1.0, { r: .03 }), trim, x * 3.53, BELT - .7, .6);                             // door handle
    }
    add(root, block(.02, BELT - 1.1, .06, { r: .01 }), '#7f93ab', 3.51, (BELT + .9) / 2, -.75 + 3.15 - .05);   // door seam
    // bumpers, grille, lights
    add(root, block(7.5, .7, .7, { r: .3 }), '#c9ccd3', 0, 1.25, 6.75); add(root, block(7.5, .7, .7, { r: .3 }), '#c9ccd3', 0, 1.25, -6.65, 0, 0, -3);   // the back one droops
    add(root, block(3.2, .9, .1, { r: .1 }), '#3e424c', 0, 2.25, 6.72);
    for (const x of [-1, 1]) { add(root, block(1.3, .8, .14, { r: .3 }), glowing('#fff3c4', 1.1), x * 2.45, 2.3, 6.72); add(root, block(1.2, .6, .14, { r: .2 }), glowing('#ff6b5a', .9), x * 2.5, 2.6, -6.62); }
    // the dent: a crumpled patch on the front passenger corner, with crease lines
    const dent = add(root, new THREE.PlaneGeometry(1.9, 1.3), new THREE.MeshStandardMaterial({ transparent: true, roughness: .6, map: once('kcardent', () => paint(128, 96, (g, w, h) => {
      const gr = g.createRadialGradient(64, 50, 4, 64, 48, 60); gr.addColorStop(0, 'rgba(120,80,20,.55)'); gr.addColorStop(.55, 'rgba(160,110,30,.28)'); gr.addColorStop(.8, 'rgba(255,250,220,.5)'); gr.addColorStop(1, 'rgba(255,250,220,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(64, 48, 62, 46, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(90,60,20,.7)'; g.lineWidth = 4; g.lineCap = 'round'; for (const [a, b, c, d] of [[34, 30, 70, 56], [62, 22, 84, 62], [44, 66, 92, 40]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
    })) }), -3.52, 2.5, 4.4, 0, -90);
    dent.castShadow = false;
    // dashboard, steering wheel, phone napkin, rear-view mirror with an air freshener
    add(root, block(6.5, 1.2, 1.5, { r: .3 }), dash, 0, BELT - .1, 2.2);
    add(root, block(1.9, .5, .7, { r: .2 }), '#4d515c', DX, BELT + .25, 1.75);                     // instrument hood
    const wheel = group(root, DX, 4.55, .3); wheel.rotation.x = -62 * D;
    add(wheel, once('kcarwheel', () => { const g = new THREE.TorusGeometry(.95, .13, 10, 32); g.rotateX(Math.PI / 2); return shaded(g, .15); }), '#2e3038');
    add(wheel, block(1.8, .12, .26, { r: .05 }), '#2e3038'); add(wheel, ball(.24), '#2e3038');
    add(root, tube(.12, 2.0), '#2e3038', DX, 4.08, 1.18, -62);
    const phoneSpot = this.phoneSpot;
    add(root, block(1.1, .06, .9, { r: .03 }), '#fbf7ec', phoneSpot[0], phoneSpot[1] - .03, phoneSpot[2], 0, 12);                  // the phone spot: a folded napkin
    add(root, block(.9, .3, .12, { r: .08 }), '#3e424c', -.2, ROOF - .5, 1.45); add(root, tube(.03, .7), '#3e424c', -.2, ROOF - .2, 1.5);
    add(root, tube(.01, .5), '#ffffff', .15, ROOF - .9, 1.45); add(root, block(.36, .5, .05, { r: .1 }), '#46b65a', .15, ROOF - 1.35, 1.45, 0, -20);
    // seats: two up front, a bench in the back
    for (const x of [DX, -DX]) { add(root, block(2.3, .75, 2.1, { r: .25 }), seat, x, FLOOR + 1.1, -.55); add(root, block(2.3, 3.0, .55, { r: .25 }), seat, x, FLOOR + 2.8, -1.9, -8); add(root, block(1.3, .7, .45, { r: .2 }), seat, x, FLOOR + 4.7, -2.15, -8); }
    add(root, block(1.2, .35, 3.2, { r: .12 }), dash, 0, FLOOR + .9, .2);                            // centre console
    add(root, block(6.4, .7, 1.8, { r: .25 }), seat, 0, FLOOR + 1.0, -3.2); add(root, block(6.4, 2.4, .5, { r: .25 }), seat, 0, FLOOR + 2.5, -4.0, -6);
    add(root, block(.55, .5, .1, { r: .06 }), '#d8d4c4', DX + .1, FLOOR + 2.3, -2.15, -8, 0, 10);               // duct-tape patch on the driver's seat
    // cabin: pillars and roof (open driver's window, glass elsewhere)
    for (const x of [-1, 1]) {
      add(root, block(.32, 3.8, .32, { r: .12 }), trim, x * 3.25, (BELT + ROOF) / 2 + .05, 2.15, -24);   // A pillars, raked back
      add(root, block(.32, ROOF - BELT, .4, { r: .12 }), trim, x * 3.25, (BELT + ROOF) / 2, -2.4);        // B pillars
      add(root, block(.32, ROOF - BELT + .2, .9, { r: .14 }), faded, x * 3.25, (BELT + ROOF) / 2, -3.55, 18);   // C pillars
    }
    add(root, block(7, .4, 5.0, { r: .18 }), faded, 0, ROOF + .2, -1.05);
    for (const x of [-1.6, 1.6]) add(root, block(2, .12, .9, { r: .04 }), '#3a3d45', x, ROOF + .44, -.6);   // roof rack bars, very proud
    add(root, block(6.2, .14, .14, { r: .05 }), '#3a3d45', 0, ROOF + .55, -.6);
    pane(6.2, 3.85, 0, (BELT + ROOF) / 2 + .1, 2.15, -24);                                              // windshield
    pane(6.2, 3.2, 0, (BELT + ROOF) / 2 - .1, -3.9, 18, 180);                                           // rear window
    pane(1.6, ROOF - BELT - .2, -3.3, (BELT + ROOF) / 2, -.1, 0, 90); pane(1.6, ROOF - BELT - .2, -3.3, (BELT + ROOF) / 2, -3.1, 0, 90);  // passenger side
    // a side mirror held on with tape (driver's side), and one on the passenger side
    add(root, block(.5, .7, .9, { r: .2 }), trim, 3.9, BELT + .4, 2.0); add(root, block(.56, .14, .5, { r: .03 }), '#d8d4c4', 3.9, BELT + .3, 2.0, 0, 0, 30);
    add(root, block(.5, .7, .9, { r: .2 }), trim, -3.9, BELT + .4, 2.0);
    return { root, wheel, phoneSpot };
  },
};
SETS.kevins_car.shot = SETS.kevins_car.shots.windshield;
