// Café counter Set (T12): an order counter with a till and a drink fountain, a menu board on the back wall, and a condiment
// station out front (napkins, ketchup and mustard pumps, straws, lids and a row of cups). For free-refill and condiment tips. No brands.
// make(scene) returns { counter, fountain, station, cups }: hide one of the station's cups (visible = false) when Kevin takes it.
// Take a cup: hold(kevin.gripL, SETS.cafe_counter.cup()).position.y = SETS.cafe_counter.CUP_GRIP (the fist closes round its middle).
// The cup works on its own, so any episode can put it in a Grip. The station's top is at STATION_Y; the order counter's at COUNTER_Y.
SETS.cafe_counter = {
  STATION_Y: 2.4,                            // top of the condiment station (at make().station)
  COUNTER_Y: 2.7,                            // top of the order counter
  CUP_GRIP: -.4,                             // cup offset in a Grip, so the fist holds it round the middle
  // a paper soda cup with a domed lid and a striped straw. Origin at the cup's base, +y up, so it stands upright in a Grip
  cup(parent = null) {
    const g = group(parent);
    add(g, tube(.19, .8, { top: .25 }), '#ffffff', 0, .4, 0);
    add(g, tube(.235, .26, { top: .245 }), '#e8384f', 0, .45, 0);                  // a colour band round the middle
    add(g, tube(.27, .07), '#f1f1ee', 0, .83, 0); add(g, tube(.24, .1, { top: .16 }), '#f1f1ee', 0, .91, 0);
    add(g, tube(.035, .7, { seg: 8 }), '#ffd23f', .05, 1.15, 0, 0, 0, -8);
    return g;
  },
  make(scene) {
    const S = SETS.cafe_counter, BACK = -10;
    // a flat picture (a painted canvas) on a parent, facing +z unless turned by ry degrees
    const decal = (parent, tex, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .7 })); m.position.set(x, y, z); m.rotation.y = ry * D; m.receiveShadow = true; parent.add(m); return m; };
    makeRoom(scene, { w: 24, d: 40, h: 11, back: BACK, wall: '#fff1dc', ceiling: '#f3f1ea', floor: null, lamps: 2 });
    // floor: red and cream checks
    const checks = paint(256, 256, (c) => { c.fillStyle = '#fbf3e4'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#e86a5c'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); });
    checks.wrapS = checks.wrapT = THREE.RepeatWrapping; checks.repeat.set(24 / 4, 40 / 4);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 40), new THREE.MeshStandardMaterial({ map: checks, roughness: .55 })); fl.rotation.x = -90 * D; fl.position.z = BACK + 20; fl.receiveShadow = true; scene.add(fl);
    // a red stripe along the back wall at counter height
    add(scene, block(24, .5, .1, { r: .03, shade: 0 }), '#e8384f', 0, 3.6, BACK + .06);

    // order counter: red front, white top, a till on the left and a drink fountain on the right
    const counter = group(scene, 0, 0, -4.6), Y = S.COUNTER_Y;
    add(counter, block(14, Y - .15, 2.2, { r: .1 }), '#e8384f', 0, (Y - .15) / 2, 0);
    add(counter, block(14.3, .3, 2.5, { r: .1 }), '#ffffff', 0, Y - .15, 0);
    add(counter, block(14, .25, .06, { r: .02, shade: 0 }), '#ffd23f', 0, 1.6, 1.11);           // yellow trim along the front
    const till = group(counter, -3.2, Y, .2);
    add(till, block(1.4, .5, 1.1, { r: .08 }), '#5b6270', 0, .25, 0);
    add(till, block(1.2, .8, .12, { r: .05 }), '#3c414c', 0, .95, -.2, -18);
    const tillScreen = new THREE.Mesh(new THREE.PlaneGeometry(1, .6), glowing('#9fe3c2', 1)); tillScreen.position.set(0, .97, -.13); tillScreen.rotation.x = -18 * D; till.add(tillScreen);
    const fountain = group(counter, 3.6, Y, -.1);
    add(fountain, block(3.2, 2.4, 1.3, { r: .12 }), '#c9d1da', 0, 1.2, -.1);
    add(fountain, block(3.3, .2, 1.4, { r: .05 }), '#9aa3b4', 0, .1, .1);                      // drip tray
    ['#e8384f', '#ffb400', '#22a06b', '#2f7be0'].forEach((c, i) => { const x = -1.17 + i * .78;
      add(fountain, block(.62, .8, .08, { r: .05, shade: 0 }), c, x, 1.75, .59);                 // flavour panels
      add(fountain, block(.22, .3, .22, { r: .05 }), '#5b6270', x, .95, .5); });                 // nozzles
    const refill = paint(512, 224, (c) => { c.fillStyle = '#22a06b'; c.fillRect(0, 0, 512, 224); chalk(c, 'FREE', 256, 22, 76, '#ffd23f', 5); chalk(c, 'REFILLS', 256, 124, 76, '#ffffff', 6); });
    add(fountain, block(2.6, 1.24, .1, { r: .05 }), '#ffffff', 0, 3.05, -.1); decal(fountain, refill, 2.4, 1.05, 0, 3.05, -.04);
    add(fountain, tube(.05, .4), '#9aa3b4', 0, 2.45, -.15);

    // menu board on the back wall: three dark panels, a simple picture and a price on each
    const menu = (draw, price, x) => { const t = paint(256, 256, (c) => { c.fillStyle = '#2b2f38'; c.fillRect(0, 0, 256, 256); draw(c); chalk(c, price, 128, 186, 48, '#ffd23f', 3); });
      add(scene, block(3.4, 3.4, .12, { r: .06 }), '#ffffff', x, 8.1, BACK + .1); decal(scene, t, 3.2, 3.2, x, 8.1, BACK + .18); };
    menu((c) => { c.fillStyle = '#f2a33a'; c.beginPath(); c.ellipse(128, 92, 70, 40, 0, Math.PI, 0); c.fill(); c.fillRect(58, 92, 140, 10);   // burger
      c.fillStyle = '#59b84a'; c.fillRect(54, 104, 148, 10); c.fillStyle = '#7a4326'; c.fillRect(58, 114, 140, 22); c.fillStyle = '#f2a33a'; c.fillRect(58, 138, 140, 18); }, '5', -4.2);
    menu((c) => { c.fillStyle = '#ffd23f'; for (let i = 0; i < 6; i++) c.fillRect(80 + i * 17, 40 + (i % 3) * 8, 11, 70);          // fries
      c.fillStyle = '#e8384f'; c.beginPath(); c.moveTo(70, 90); c.lineTo(186, 90); c.lineTo(170, 160); c.lineTo(86, 160); c.closePath(); c.fill(); }, '3', 0);
    menu((c) => { c.fillStyle = '#ffd23f'; c.fillRect(132, 26, 8, 40);                                                                  // soda
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(88, 60); c.lineTo(168, 60); c.lineTo(156, 162); c.lineTo(100, 162); c.closePath(); c.fill();
      c.fillStyle = '#e8384f'; c.fillRect(94, 100, 68, 24); }, '2', 4.2);
    const head = paint(512, 96, (c) => { c.fillStyle = '#e8384f'; c.fillRect(0, 0, 512, 96); chalk(c, 'MENU', 256, 16, 64, '#ffffff', 4); });
    add(scene, block(4.6, 1, .12, { r: .05 }), '#ffffff', 0, 10.4, BACK + .1); decal(scene, head, 4.4, .82, 0, 10.4, BACK + .18);

    // condiment station: a small white counter out front with napkins, ketchup and mustard pumps, straws, lids and cups
    const station = group(scene, -3.8, 0, 1.6), SY = S.STATION_Y;
    add(station, block(3.4, SY - .12, 1.5, { r: .08 }), '#ffffff', 0, (SY - .12) / 2, 0);
    add(station, block(3.6, .24, 1.7, { r: .08 }), '#ffd23f', 0, SY - .12, 0);
    add(station, block(3.4, .2, .06, { r: .02, shade: 0 }), '#e8384f', 0, 1.2, .76);
    const napkins = group(station, -1.25, SY, -.15);
    add(napkins, block(.8, .6, .55, { r: .06 }), '#c9d1da', 0, .3, 0); add(napkins, block(.6, .14, .04, { r: .02, shade: 0 }), '#ffffff', 0, .66, 0);
    for (const [x, c] of [[-.45, '#e8384f'], [.25, '#ffd23f']]) {                                // pump bottles: ketchup, mustard
      const p = group(station, x, SY, -.3);
      add(p, tube(.28, .8), c, 0, .4, 0); add(p, tube(.1, .3), '#ffffff', 0, .95, 0); add(p, block(.35, .1, .1, { r: .03 }), '#ffffff', .12, 1.1, 0); }
    add(station, tube(.18, .55), plastic('#cfe8e8', { rough: .2 }), 1.05, SY + .28, -.35);       // straw holder
    ['#ffd23f', '#e8384f', '#2f7be0', '#22a06b'].forEach((c, i) => add(station, tube(.03, .55, { seg: 6 }), c, 1.0 + (i % 2) * .1, SY + .65, -.4 + (i >> 1) * .1, (i - 1.5) * 4, 0, (i - 1.5) * 5));
    add(station, tube(.27, .45), '#f1f1ee', .65, SY + .23, -.45);                                // a stack of lids
    add(station, tube(.25, 1.3, { top: .19 }), '#ffffff', 1.4, SY + .65, -.4);                   // a stack of cups, upside down
    const cups = [-.6, -.1, .4, .9].map((x) => { const c = S.cup(station); c.position.set(x, SY, .35); return c; });
    S._cups = cups;                          // for the sheet hook
    return { counter, fountain, station, cups };
  },
  // the Set sheet: from 9 s a close-up of Kevin at the condiment station, reaching for the nearest cup; at 10.5 s it's in his left Grip (the station side)
  sheet(t, { kevin, daniel, camera }) {
    if (t < 9) return;
    const S = SETS.cafe_counter, got = t >= 10.5, cup = S._cups.at(-1);   // the cup nearest Kevin
    cup.visible = !got;
    if (got && !kevin.gripL.children.length) hold(kevin.gripL, S.cup()).position.y = S.CUP_GRIP;
    if (!got) hold(kevin.gripL, null);
    pose(kevin, { ...POSES.stand(t, 0), x: -1.9, z: 3.1, yaw: got ? 15 : 45, armL: got ? [40, 0, 50] : [60, 50, 10], face: got ? 'smug' : 'deadpan' });
    pose(daniel, { ...POSES.stand(t, 1.7), x: 3.4, z: 3.8, face: 'smirk' });   // out of the close-up
    camera.position.set(-3.4, 5, 13.5); camera.lookAt(-3, 3.3, 1.8);
  },
  cast: [[-1.2, 3.6], [1.5, 3.8]],              // Kevin by the condiment station, Daniel in front of the counter
  orbit: { look: [0, 3.6, -3], dist: 20, y: 6.5, arc: 28 },
  shot: { pos: [0, 6.4, 25], look: [0, 4.4, -3] },
};
