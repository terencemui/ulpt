// 02: The Laundry Key. Kevin's basement laundry room at 3 AM; Daniel walks in; the landlord's locks escalate (the landlord is never shown).
// Every time comes from T, voiceover seconds of named words: timing.py writes it from audio/vo.words.json.
// New take: words.py on audio/vo.wav, then python3 timing.py, then rebuild. Nothing below needs hand re-timing.
// World: back wall z -9, a row of five coin washers along it (fronts at z -5.6), the hero washer in the middle (x 0).
// Daniel's door on the left wall (x -11). Phone inserts staged far off at INS.
// @@TIMING@@ written by timing.py from audio/vo.words.json: do not edit by hand
const T = {"you1": 1.98, "key1": 2.72, "cost": 3.02, "eight": 3.84, "havent": 4.62, "threeYears": 6.0, "everyone": 6.86, "likeAnimals": 9.1, "but": 10.22, "threeAM": 11.62, "daniel": 12.38, "lifts": 14.24, "seesKey": 15.18, "nods": 16.62, "by": 17.58, "million": 19.12, "his": 20.8, "landlord": 21.58, "lock1": 22.8, "panel": 23.28, "buy1": 23.66, "twelve": 24.693, "so2": 25.5, "bigger": 26.24, "fLock": 26.56, "buy2": 27.98, "thirty": 29.333, "spent": 30.3, "fifty": 31.173, "payL": 33.74, "pay": 34.32, "likeAnimal": 35.52, "end": 37.57};
// @@END TIMING@@
const stage = makeStage({ sky: '#cfd8e3', sun: 1.5, hemi: 1.25, ground: '#b8c2cc', shadow: [-14, 14, 14, -14] }), { scene, camera } = stage;

// paint() at k times the pixels, drawn in the same w x h coordinates: text that fills the frame stays sharp
const paintHD = (w, h, k, draw) => paint(w * k, h * k, (c) => { c.scale(k, k); draw(c, w, h); });

// ---------------------------------------------------------------- laundry room (episode-only Set)
makeRoom(scene, { w: 22, d: 34, h: 10, back: -9, wall: '#d7e1ea', ceiling: '#e8ecef', floor: null, lamps: 2 });
{ // floor: big pale grey tiles
  const tex = paint(512, 512, (c) => { const r = rng(4); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 196 + Math.floor(r() * 14); c.fillStyle = `rgb(${v},${v + 2},${v + 4})`; c.fillRect(i * 128, j * 128, 128, 128); } c.fillStyle = 'rgba(90,100,110,.35)'; for (let i = 0; i <= 4; i++) { c.fillRect(i * 128 - 2, 0, 4, 512); c.fillRect(0, i * 128 - 2, 512, 4); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(22 / 8, 34 / 8);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(22, 34), new THREE.MeshStandardMaterial({ map: tex, roughness: .85 })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0, 8); f.receiveShadow = true; scene.add(f);
}
// pipes along the top of the back wall: it's a basement
add(scene, tube(.22, 22), '#9aa6b2', 0, 9.2, -8.7, 0, 0, 90); add(scene, tube(.14, 22), '#b8865a', 0, 8.6, -8.75, 0, 0, 90);
PROPS.clock(scene, -4.8, 7.4, -8.85, 3, 0);
// the "$2.50 / LOAD" sign
const SIGN = [3.6, 7.3, -8.85];
const signArt = (c, w, h) => {
  c.fillStyle = '#fff8e6'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#d6342c'; c.font = `900 ${Math.round(h * .46)}px "Helvetica Neue", Arial, sans-serif`; c.fillText('$2.50', w / 2, h * .38);
  c.fillStyle = '#1d2230'; c.font = `900 ${Math.round(h * .2)}px "Helvetica Neue", Arial, sans-serif`; c.fillText('PER LOAD', w / 2, h * .76);
};
{ // the kit's poster is painted 256 px wide, too soft for the punch-in: swap in a sharp one
  const m = PROPS.poster(scene, ...SIGN, 0, signArt, 4.6, 2.5).children.at(-1).material;
  m.map.dispose(); m.map = paintHD(256, Math.round(256 * 2.26 / 4.36), 6, signArt);
}
// laundry basket and a bottle of detergent by the end washer
add(scene, block(2, 1.4, 1.4, { r: .2 }), '#f2b84b', -9.0, .7, -3.6); add(scene, tube(.35, 1.1), '#3b82f6', 9.4, .55, -4.2); add(scene, tube(.18, .25), '#ffffff', 9.4, 1.2, -4.2);

// displays: a little dark screen with glowing words. Painted once per text + colour
const dispMat = (s, col = '#ffb347', k = 1) => once('disp' + s + col + k, () => new THREE.MeshBasicMaterial({ map: paintHD(320, 112, 4, (c, w, h) => {
  c.fillStyle = '#10161c'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = s.split('\n'), px = lines.length > 1 ? 44 : 62; c.font = `900 ${px}px "Helvetica Neue", Arial, sans-serif`;
  c.fillStyle = new THREE.Color(col).multiplyScalar(k).getStyle();
  lines.forEach((l, i) => c.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * px * 1.05));
}) }));
// a key: bow (a ring) at the origin, blade along -y. s scales it
const makeKey = (s = 1, col = '#e2b33c') => {
  const g = new THREE.Group();
  add(g, once('keybow', () => shaded(new THREE.TorusGeometry(.2, .075, 10, 24), .1)), col, 0, 0, 0);
  add(g, block(.11, .62, .06, { r: .02 }), col, 0, -.5, 0);
  add(g, block(.14, .07, .06, { r: .02 }), col, .1, -.62, 0); add(g, block(.12, .07, .06, { r: .02 }), col, .09, -.76, 0);
  g.scale.setScalar(s); return g;
};
// a load of laundry: a loose heap of soft, folded-looking clothes that tumbles round the drum (sits in the lower half at rest)
const makeLoad = () => {
  const g = new THREE.Group();
  for (const [w, h, x, y, rz, col] of [[.95, .5, -.32, -.5, 24, '#4ca6ff'], [.9, .46, .36, -.48, -28, '#f2f4f7'], [.8, .44, .02, -.2, 8, '#8fa58c'], [.55, .38, -.5, -.12, -36, '#ffc928'], [.5, .36, .5, -.08, 40, '#e8384f']])
    add(g, block(w, h, .16, { r: .08 }), col, x, y, 0, 0, 0, rz);
  return g;
};

// the washers. Front at z FRONT; panel strip across the top front: display (left), keyhole, coin slot (right)
const FRONT = -5.6, PANEL_Y = 3.45, PZ = FRONT + .15, DISP_X = -.75, KEY_X = .55, SLOT_X = 1.45;
const WASHERS = [-8, -4, 0, 4, 8].map((x, i) => {
  const g = group(scene, x, 0, FRONT - 1.6);
  add(g, block(3.7, 4.0, 3.2, { r: .2 }), '#f3f5f7', 0, 2.1, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, tube(.14, .2), '#5b6270', sx * 1.5, .1, sz * 1.3);
  add(g, block(3.5, .9, .16, { r: .06 }), '#d9e0e8', 0, PANEL_Y, 1.6 + .02);
  const disp = add(g, new THREE.PlaneGeometry(1.5, .52), dispMat('INSERT\n$2.50'), DISP_X, PANEL_Y, 1.6 + .115); disp.castShadow = false;
  add(g, tube(.13, .06), '#2a2f37', KEY_X, PANEL_Y, 1.6 + .1, 90, 0, 0);                              // keyhole
  add(g, block(.045, .14, .02, { r: .01 }), '#0c0e12', KEY_X, PANEL_Y - .02, 1.6 + .135);
  add(g, block(.5, .64, .1, { r: .06 }), '#aeb6c1', SLOT_X, PANEL_Y, 1.6 + .1);                          // coin slot plate
  add(g, block(.07, .34, .04, { r: .02 }), '#0c0e12', SLOT_X, PANEL_Y + .02, 1.6 + .16);
  // door: ring, glass, dark drum behind; only the hero washer has Kevin's load in it
  const door = group(g, 0, 1.72, 1.6);
  add(door, once('doorring', () => shaded(new THREE.TorusGeometry(1.12, .17, 12, 40), .1)), '#c9d1da', 0, 0, .26);
  add(door, new THREE.CircleGeometry(1.08, 40), '#26303c', 0, 0, .02).castShadow = false;
  const glass = add(door, new THREE.CircleGeometry(1.05, 40), new THREE.MeshStandardMaterial({ color: '#bfe3ff', transparent: true, opacity: .22, roughness: .1 }), 0, 0, .3);
  glass.castShadow = false; glass.renderOrder = 3;
  const load = i === 2 ? makeLoad() : null; if (load) { load.position.z = .14; door.add(load); }
  return { g, disp, load };
});
const HERO = WASHERS[2];
// the key in the hero washer's keyhole (blade into the panel)
const keyIn = makeKey(.7); keyIn.rotation.x = 90 * D; keyIn.position.set(KEY_X, PANEL_Y, PZ + .55); scene.add(keyIn);
// lock 1: a small padlock hung on the keyhole. lock 2: a huge brass one hung over it, its shackle over the panel's top
const lock1 = group(scene, KEY_X, PANEL_Y, PZ + .2);
add(lock1, once('shackle1', () => shaded(new THREE.TorusGeometry(.2, .05, 8, 20, Math.PI), .1)), '#cfd6de', 0, -.2, 0);
add(lock1, block(.62, .56, .26, { r: .08 }), '#7d8794', 0, -.48, 0); add(lock1, tube(.06, .03), '#1a1d22', 0, -.5, .14, 90, 0, 0);
const lock2 = group(scene, KEY_X, PANEL_Y, PZ + .55);
add(lock2, once('shackle2', () => shaded(new THREE.TorusGeometry(.5, .16, 12, 32, Math.PI), .1)), '#cfd6de', 0, -.3, 0);   // hooked through the keyhole, clear of the display and coin slot
add(lock2, block(3.0, 2.8, .8, { r: .3 }), '#e0a92e', 0, -1.7, 0);
add(lock2, tube(.22, .1), '#1a1d22', 0, -1.5, .41, 90, 0, 0); add(lock2, block(.13, .55, .08, { r: .03 }), '#1a1d22', 0, -1.9, .41);

// Daniel's door, on the left wall, opening into the room (hinge at the back edge)
const doorG = group(scene, -10.9, 0, -1.2); doorG.rotation.y = 90 * D;
add(doorG, block(4.2, 7.8, .3, { r: .06 }), '#ffffff', 0, 3.9, -.05);
const leaf = group(doorG, 1.7, 0, .12); add(leaf, block(3.4, 7.3, .22, { r: .05 }), '#7b8794', -1.7, 3.65, 0); add(leaf, ball(.17), '#ffd667', -3, 3.5, .2);
const doorLeafOpen = (k) => { leaf.rotation.y = 163 * D * k; };   // folds back along the wall: at 80 it cut through Daniel's arm and shaker; past 165 it meets the end washer
add(doorG, block(3.4, 7.3, .05), '#2b3038', 0, 3.65, .1).castShadow = false;   // dark stairwell, just proud of the white frame, behind the leaf

// ---------------------------------------------------------------- cast
const kevin = makeKevin(); scene.add(kevin.root);
const daniel = makeDaniel(); scene.add(daniel.root);
// keys on Kevin's lanyard, under the badge: the $8 one, then $12, then the huge $30 one
const LKEYS = [makeKey(.55), makeKey(.6, '#c9d1da'), makeKey(2.4, '#e0a92e')];
LKEYS.forEach((k, i) => { kevin.trunk.add(k); k.position.set([-.12, .14, 0][i], [.62, .6, .64][i], .62); });
const handKey = makeKey(1.3);   // the medal

// ---------------------------------------------------------------- inserts staged far off: the hook's swinging key, Daniel's phone, Kevin's fist with quarters
const swing = group(scene, KEY_X - .45, 5.6, PZ + 1.0);   // pivot above frame: a blue strap down to the key
add(swing, block(.09, 1.6, .03, { r: .012 }), '#2f7de1', 0, -.8, 0); const swingKey = makeKey(.7); swingKey.position.y = -1.75; swing.add(swingKey);
const fist = group(scene); add(fist, block(.82, .9, .84, { r: .14 }), '#e9c09a'); add(fist, block(.93, 1.4, .98, { r: .13 }), '#8fa58c', 0, -1.1, -.04); fist.scale.setScalar(.42);
const quarter = add(scene, tube(.17, .04, { seg: 24 }), '#d4d8de', 0, 0, 0);

const INS = [400, 0, 0], insG = group(scene, ...INS);
{ const bg = add(insG, new THREE.PlaneGeometry(9, 16), new THREE.MeshBasicMaterial({ map: paint(270, 480, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a2d4a'); g.addColorStop(1, '#16121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(232,56,79,${.08 + (i % 3) * .04})`; c.beginPath(); c.arc((i * 71) % w, (i * 131) % h, 30 + (i % 4) * 14, 0, TAU); c.fill(); } }) }), 0, 0, -2.4); bg.castShadow = false; }
const dPhone = SETS.phone.makePhone('off'); insG.add(dPhone); dPhone.rotation.y = Math.PI;
const dScreen = dPhone.children[2];
const dFist = group(insG, .05, -.74, .02); add(dFist, block(.82, .9, .84, { r: .14 }), '#ddb08a'); dFist.scale.setScalar(.4);
const VIEWS = ['0', '1,204', '38K', '212K', '790K', '1.4M', '2.1M'];
const postMat = (views) => once('post' + views, () => new THREE.MeshBasicMaterial({ map: paintHD(480, 920, 3, (c, W, H) => {
  const text = (s, x, y, px, col, align = 'center', wt = 900) => { c.font = `${wt} ${px}px "Helvetica Neue", Arial, sans-serif`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const rr = (x, y, w, h, r, col) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); };
  c.fillStyle = '#0f1115'; c.fillRect(0, 0, W, H);
  text('3:07', 40, 38, 28, '#ffffff', 'left', 700);
  c.fillStyle = '#e8384f'; c.beginPath(); c.arc(70, 108, 32, 0, TAU); c.fill(); text('D', 70, 110, 34, '#ffffff');
  text('DANIEL', 118, 100, 34, '#ffffff', 'left'); text('FOLLOWING', 118, 132, 20, '#9ca3af', 'left', 700);
  // the video: a washer with a key in it, and the hack's title on top
  const g = c.createLinearGradient(0, 160, 0, 660); g.addColorStop(0, '#6d8fb3'); g.addColorStop(1, '#2c3e55'); c.fillStyle = g; c.fillRect(24, 160, W - 48, 500);
  rr(110, 330, 260, 300, 24, '#f3f5f7'); rr(124, 344, 232, 56, 10, '#d9e0e8');
  c.fillStyle = '#c9d1da'; c.beginPath(); c.arc(240, 510, 92, 0, TAU); c.fill(); c.fillStyle = '#26303c'; c.beginPath(); c.arc(240, 510, 72, 0, TAU); c.fill();
  c.fillStyle = '#e2b33c'; c.beginPath(); c.arc(300, 372, 16, 0, TAU); c.fill(); c.fillRect(296, 372, 46, 9);
  c.lineJoin = 'round'; c.font = '900 64px "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'center'; c.lineWidth = 14; c.strokeStyle = '#111'; c.strokeText('LAUNDRY', W / 2, 220); c.strokeText('HACK', W / 2, 284);
  c.fillStyle = '#ffe14d'; c.fillText('LAUNDRY', W / 2, 220); c.fillText('HACK', W / 2, 284);
  c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(220, 600); c.lineTo(220, 640); c.lineTo(254, 620); c.fill();   // play
  text('MY LAUNDRY HACK', 36, 712, 38, '#ffffff', 'left');
  text(views, 36, 790, 76, '#ffffff', 'left'); c.font = '900 76px "Helvetica Neue", Arial, sans-serif'; const vw = c.measureText(views).width; text('VIEWS', 52 + vw, 800, 34, '#9ca3af', 'left');
  c.fillStyle = '#ff4d6d'; c.beginPath(); c.arc(W - 96, 860, 18, Math.PI, 0); c.arc(W - 60, 860, 18, Math.PI, 0); c.lineTo(W - 78, 900); c.closePath(); c.fill();
}) }));

// ---------------------------------------------------------------- shots: [start, camera(k, t) -> [pos, look], flags]
const P = (x, y, z) => [x, y, z];
const HOOK = [P(.1, 3.0, PZ + 5.6), P(.1, 2.7, PZ)];     // display, keyhole and coin slot, close
const SHOTS = [   // numbered as in script.md
  /* 1 */ [0, () => HOOK, { hideK: 1, swing: 1 }],
  /* 2 */ [T.you1, (k) => [P(4.9, 2.6 + .2 * k, -2.4 - .3 * k), P(.7, 3.6, -4.9)], {}],                              // low angle: key goes in
  /* 3 */ [T.cost, (k) => [P(1.8, 5.0, 4.6 - .5 * k), P(1.8, 4.9, -3)], {}],                                // medal
  /* 4 */ [T.havent, (k) => [P(0, 5.6, 15.5 - 1.2 * k), P(0, 4.4, -5)], {}],                                // wide: 3:00, alone, running
  /* 5 */ [T.everyone, (k) => [P(SIGN[0], SIGN[1] - .2, SIGN[2] + 6 - .8 * k), P(SIGN[0], SIGN[1] - .5, SIGN[2])], {}],   // the sign
  /* 6 */ [T.likeAnimals, (k) => [P(1.6, 4.6, 3.2 - .3 * k), P(1.4, 4.4, -3)], {}],                         // head shake
  /* 7 */ [T.but, (k) => [P(1.0, 5.0, .9 - .4 * k), P(1.2, 4.9, -3)], {}],                                  // door creaks: punch-in, frozen
  /* 8 */ [T.threeAM, (k) => [P(-4.8, 7.4, -5.6 + .4 * k), P(-4.8, 7.4, -9)], { hideK: 1 }],               // the clock
  /* 9 */ [T.daniel, (k) => [P(-3.2, 4.3, 4.6 - .5 * k), P(-9.0, 3.9, -1.4)], {}],                          // Daniel in the doorway
  /* 10 */ [T.seesKey, (k) => [P(-8.6, 4.6, 0), P(lerp(-2, KEY_X, k), 3.5, PZ)].map((v, i) => i ? v : P(lerp(-8.6, -4, k), 4.6, lerp(0, -2.6, k))), {}],   // his POV: the key
  /* 11 */ [T.nods, (k) => [P(-1.7, 4.4, 11.5 - .8 * k), P(-1.7, 3.4, -2.4)], {}],                             // two-shot: the nod
  /* 12-13 */ [T.by, null, { ins: 1 }],                                                                          // his phone
  /* 14 */ [T.landlord, (k) => [P(.5, 3.1, PZ + 3.4 - .4 * k), P(.5, 3.0, PZ)], { hideK: 1 }],               // the small lock
  /* 15 */ [T.panel, (k) => [P(2.4, 4.4, 2.6 - .3 * k), P(1.6, 4.2, -3.4)], {}],                             // squint
  /* 16 */ [T.buy1, (k) => [P(1.6, 4.2, 2.2 - .3 * k), P(1.5, 3.9, -3.4)], {}],                              // key two on the lanyard
  /* 17 */ [T.so2, (k) => [P(-2.2, 3.4, 6.8 - .6 * k), P(1.4, 3.3, -4.4)], {}],                               // the bigger lock lands
  /* 18 */ [T.buy2, (k) => [P(1.8, 3.4, 6.2 - .5 * k), P(1.4, 2.9, -3.4)], {}],                              // key three: the hunch
  /* 19 */ [T.spent, (k) => [P(1.7, 4.6, 1.2 - .5 * k), P(1.6, 4.5, -3.4)], {}],                             // face: $50
  /* 20 */ [T.payL, () => HOOK, { hideK: 1, fist: 1 }],                                                       // quarters
  /* 21 */ [DUR - .3, () => HOOK, { hideK: 1, swing: 1, loop: 1 }],                                           // back to the first frame: the loop
];
function shotAt(t) { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : DUR; return { s, k: clamp((t - s[0]) / (t1 - s[0])) }; }

// ---------------------------------------------------------------- Kevin by time
const KX = 1.3, KZ = -3.2;   // his spot in front of the hero washer, a step to the right of the panel
function kevinAt(t) {
  const st = POSES.stand(t);
  hold(kevin.gripR, null);
  let p = { ...st, x: KX, z: KZ, yaw: 0, face: 'deadpan' };
  if (t < T.cost) {   // reaching to the keyhole, turns the key on "key"
    const turn = smooth(T.key1, T.key1 + .15, t);
    p = { ...st, x: .95, z: -3.2, yaw: 150, armR: [84, -2, 8 + 6 * turn], head: [6, 18, 0], face: 'deadpan' };
  } else if (t < T.havent) { hold(kevin.gripR, handKey); handKey.position.set(0, 1.15, 0); handKey.rotation.set(0, 0, 0); p = { ...st, x: KX, z: KZ, yaw: 8, armR: [128, 18, 34], head: [-4, 0, 0], face: t < T.eight ? 'deadpan' : 'smug' }; }
  else if (t < T.everyone) p = { ...st, x: KX, z: KZ, yaw: 0, face: 'smug' };
  else if (t < T.but) p = { ...st, x: KX, z: KZ, yaw: 0, head: [6, 16 * Math.sin((t - T.likeAnimals) * 7), 0], face: 'smug' };   // shakes his head, sorry for everyone
  else if (t < T.nods) p = { ...st, x: KX, z: KZ, yaw: -10, head: [0, -48, 0], lean: 0, armL: [0, 8, 6], armR: [0, 8, 6], face: 'frozen' };   // turned to the door
  else if (t < T.by) p = { x: KX, z: KZ, yaw: -40, head: [0, -20, 0], armL: [0, 8, 6], armR: [0, 8, 6], face: 'frozen' };
  else if (t < T.buy1) p = { ...st, x: KX, z: KZ, yaw: -20, head: [16, -16, 0], face: 'squint' };
  else if (t < T.so2) { const a = smooth(T.buy1, T.buy1 + .3, t) * (1 - smooth(T.buy1 + .6, T.buy1 + .9, t)); p = { ...st, x: KX, z: KZ, armR: [lerp(0, 60, a), 6, lerp(8, 110, a)], head: [8, 0, 0], face: t < T.twelve ? 'deadpan' : 'smug' }; }
  else if (t < T.buy2) p = { ...st, x: 3.4, z: -2.4, yaw: -40, head: [-24, -10, 0], face: t < T.fLock ? 'squint' : 'angry' };     // looks up at the big lock
  else if (t < T.spent) { const h = smooth(T.buy2 + .3, T.buy2 + .8, t); p = { ...st, x: KX, z: KZ, lean: 20 * h, head: [10 * h, 0, 0], armL: [4, 4, 10], armR: [4, 4, 10], face: t < T.thirty ? 'deadpan' : 'squint' }; }
  else p = { ...st, x: KX, z: KZ, lean: 14, head: [-6, 0, 0], face: t < T.fifty ? 'panicked' : 'deadpan' };
  // lanyard keys: the $12 one from "you buy a key", the $30 one from "you buy a bigger key". Each pops on
  const pop = (t0) => t < t0 ? 0 : back((t - t0) / .25);
  LKEYS[0].scale.setScalar(.55); LKEYS[1].scale.setScalar(.6 * pop(T.buy1 + .45)); LKEYS[2].scale.setScalar(2.4 * pop(T.buy2 + .35));
  LKEYS[2].rotation.z = .08 * Math.sin(t * 3);
  pose(kevin, p);
}
// ---------------------------------------------------------------- Daniel by time
function danielAt(t) {
  daniel.root.visible = t >= T.daniel && t < T.by;
  if (!daniel.root.visible) return;
  hold(daniel.gripR, daniel.shaker);
  if (t < T.nods) { const curl = t > T.lifts ? .5 + .5 * Math.sin((t - T.lifts) * 9) : 0; pose(daniel, { ...POSES.stand(t, 1), x: -9.2, z: -1.2, yaw: 90, armR: [10 + 20 * curl, 8, 80 + 40 * curl], face: 'smirk' }); }
  else { const nod = smooth(T.nods + .1, T.nods + .4, t) - smooth(T.nods + .4, T.nods + .75, t); pose(daniel, { ...POSES.stand(t, 1), x: -4.6, z: -1.0, yaw: 62, armR: [10, 8, 80], head: [18 * nod, 0, 0], face: 'smirk' }); }
}

// ---------------------------------------------------------------- the machines by time
function machinesAt(t) {
  const blink = Math.floor(t * 2.6) % 2 ? .45 : 1;
  WASHERS.forEach((w, i) => {
    const run = i === 2 && t >= T.key1 && t < T.by;   // Kevin's one load; the others sit idle
    w.disp.material = run ? dispMat(t < T.havent ? 'START' : `RUNNING\n0:${38 + i}`, '#5cff9a') : dispMat('INSERT\n$2.50', '#ffb347', i === 2 ? blink : .7);
    if (w.load) { w.load.rotation.z = run ? -t * 5.5 : 0; w.load.visible = run; }
  });
  keyIn.visible = t >= T.key1 && t < T.landlord;
  lock1.visible = t >= T.landlord && t < DUR - .3;
  // the last .3 s is the first frame again (the loop): no locks
  lock2.visible = t >= T.bigger && t < DUR - .3; const drop = t < T.bigger + .18 ? 1 - easeOut((t - T.bigger) / .18) : 0;
  lock2.position.y = PANEL_Y + 6 * drop; lock2.rotation.z = .06 * wobble(t - T.bigger - .18, 26, 6);
  // Daniel's door: creaks open on "but"
  leaf.rotation.y = 0;
  doorLeafOpen(smooth(T.but, T.but + 1.2, t));
}

// ---------------------------------------------------------------- captions: every spoken word, 1-3 at a time, censored. [from, text, until]
// @@CAPTIONS@@ written by timing.py from audio/vo.words.json: do not edit by hand
const CAPS = [
  [0, "THE WASHER", 0.64],
  [0.64, "WANTS $2.50", 2.08],
  [2.08, "YOU GIVE", 2.4],
  [2.4, "IT A KEY", 3.12],
  [3.12, "IT COST $8", 4.56],
  [4.56, "YOU HAVEN'T", 4.96],
  [4.96, "PAID FOR LAUNDRY", 5.76],
  [5.76, "IN THREE YEARS", 6.96],
  [6.96, "EVERYONE", 7.36],
  [7.36, "ELSE PAYS", 7.893],
  [7.893, "$2.50 A LOAD", 9.2],
  [9.2, "LIKE ANIMALS", 10.32],
  [10.32, "BUT YOU'RE NOT", 10.8],
  [10.8, "THE ONLY ONE", 11.36],
  [11.36, "UP AT 3 AM", 12.48],
  [12.48, "DANIEL DOES", 13.04],
  [13.04, "LAUNDRY AT THREE", 14.08],
  [14.08, "HE LIFTS", 14.64],
  [14.64, "AT FOUR", 15.28],
  [15.28, "HE SEES", 15.68],
  [15.68, "THE KEY", 16.72],
  [16.72, "HE NODS", 17.68],
  [17.68, "BY MORNING", 18.4],
  [18.4, "IT HAS TWO", 19.12],
  [19.12, "MILLION VIEWS", 20.24],
  [20.24, "HE CALLS", 20.64],
  [20.64, "IT HIS HACK", 21.68],
  [21.68, "SO THE LANDLORD", 22.48],
  [22.48, "PUTS A LOCK", 23.04],
  [23.04, "ON THE PANEL", 23.76],
  [23.76, "YOU BUY", 24.08],
  [24.08, "A KEY", 24.693],
  [24.693, "$12", 25.6],
  [25.6, "SO HE PUTS", 26.08],
  [26.08, "A BIGGER", 26.56],
  [26.56, "F*CKING LOCK", 27.28],
  [27.28, "ON THE LOCK", 28.08],
  [28.08, "YOU BUY A", 28.56],
  [28.56, "BIGGER KEY", 29.333],
  [29.333, "$30", 30.4],
  [30.4, "YOU'VE SPENT $50", 32.08],
  [32.08, "TO SAVE $2.50", 33.84],
  [33.84, "SO YOU", 34.32],
  [34.32, "PAY $2.50", 35.52],
  [35.52, "LIKE A", 35.92],
  [35.92, "F*CKING ANIMAL", 37.62],
];
// @@END CAPTIONS@@
// Sharp: no shadow, and still after a quick pop (the kit's caption() keeps wobbling, which softens the edges)
const CAP_Y = 1500, CAP_SIZE = 84;
const capFns = CAPS.map(([t0, text, t1]) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  el.textContent = text; el.style.fontSize = CAP_SIZE + 'px'; el.style.strokeWidth = CAP_SIZE * .2 + 'px'; el.style.letterSpacing = '.02em'; svg.append(el);
  return (t) => {
    const a = t - t0, on = a >= 0 && t < Math.min(t1, DUR - .3);
    el.style.display = on ? '' : 'none';
    if (on) el.setAttribute('transform', `translate(540 ${CAP_Y}) scale(${lerp(.88, 1, clamp(a / .1)).toFixed(3)}) translate(0 ${Math.round(CAP_SIZE * .35)})`);
  };
});

function renderAt(t) {
  const { s, k } = shotAt(t), [t0, cam, f] = s;
  kevinAt(t); danielAt(t); machinesAt(t);
  kevin.root.visible = !f.hideK && !f.ins;
  // the hook's swinging key, and its loop copy
  swing.visible = !!f.swing; swing.rotation.z = 22 * D * Math.sin((f.loop ? 0 : t) * 4.2 + .6);
  // quarters: one every .3 s from "pay"; the display counts down
  fist.visible = quarter.visible = !!f.fist;
  if (f.fist) {
    const a = Math.max(0, t - T.pay), n = Math.min(10, Math.floor(a / .3)), ph = (a % .3) / .3, come = easeOut((t - t0) / .35);
    fist.position.set(SLOT_X + .05, lerp(5.6, PANEL_Y + .95, come), PZ + .35); fist.rotation.z = 180 * D;   // down from above the slot, sleeve up out of frame
    quarter.position.set(SLOT_X, PANEL_Y + lerp(.55, .05, ph), PZ + lerp(.3, .06, ph)); quarter.rotation.set(90 * D, 0, lerp(0, 90, ph) * D); quarter.scale.setScalar(lerp(1.3, .9, ph));
    quarter.visible = n < 10;
    HERO.disp.material = n < 10 ? dispMat('INSERT\n$' + (2.5 - .25 * n).toFixed(2), '#ffb347') : dispMat('START', '#5cff9a');
  }
  if (f.loop) HERO.disp.material = dispMat('INSERT\n$2.50', '#ffb347');
  if (f.ins) {
    dPhone.visible = true;
    const v = VIEWS[Math.min(VIEWS.length - 1, Math.floor(clamp((t - T.by) / Math.max(.4, T.million + .3 - T.by)) * (VIEWS.length - 1)))];
    dScreen.material = postMat(v);
    const z = t < T.his ? lerp(1.75, 1.6, k) : 1.15, y = t < T.his ? -.02 : -.3;   // "his hack": punch in on the title
    camera.position.set(INS[0], INS[1] + y, INS[2] + z); camera.lookAt(INS[0], INS[1] + y, INS[2]);
  } else {
    const [pos, look] = cam(smooth(0, 1, k), t);
    camera.position.set(...pos); camera.lookAt(...look);
  }
  camera.updateMatrixWorld();
  stage.render();
  for (const fn of capFns) fn(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
