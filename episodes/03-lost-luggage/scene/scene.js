// 03: Lost Luggage. Kevin's bag is late, so he shops on the airline's "reasonable expenses", then wears it all home.
// Every time comes from T, voiceover seconds of named words: timing.py writes it from audio/vo.words.json. Nothing below needs hand re-timing.
// Three places share the origin and are switched by visibility (so all sit in the shadow box): AIR (episode-only baggage claim), SHOP, OFFICE.
// AIR: the belt runs along x at z -5, moving +x, out of the left chute (mouth x -5) and into the right one (mouth x 6). The desk replaces the belt in desk shots.
// @@TIMING@@ written by timing.py from audio/vo.words.json: do not edit by hand
const T = {"finally": 2.06, "desk": 3.18, "ask": 5.74, "because": 7.1, "covers": 8.08, "nobody": 9.58, "defined": 10.72, "havent": 11.98, "so1": 14.22, "shirt": 15.31, "shoesL": 16.54, "shoes": 16.99, "ski": 18.3, "goggles": 19.07, "conf": 21.1, "but": 22.78, "lands": 24.03, "so2": 25.18, "hatL": 27.58, "hat": 28.11, "backupL": 28.62, "backup": 29.12, "keep": 29.9, "four": 31.24, "pays": 33.34, "none": 35.5, "fits": 36.24, "second": 37.24, "forty": 38.45, "wear": 39.66, "allOf": 40.94, "check": 41.74, "hope": 43.13, "end": 44.91};
// @@END TIMING@@
const stage = makeStage({ sky: '#dbe7f2', sun: 1.55, hemi: 1.25, ground: '#c4ccd4', shadow: [-14, 14, 14, -14] }), { scene, camera } = stage;

// paint() at k times the pixels, drawn in the same w x h coordinates: text that fills the frame stays sharp
const paintHD = (w, h, k, draw) => paint(w * k, h * k, (c) => { c.scale(k, k); draw(c, w, h); });
const FONT = (px, wt = 900) => `${wt} ${px}px "Helvetica Neue", Arial, sans-serif`;
const write = (c, s, x, y, px, col, align = 'center', wt = 900) => { c.font = FONT(px, wt); c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
// a printed board: white-edged panel, lines of [text, size, colour]
const board = (parent, x, y, z, w, h, bg, lines, k = 4) => {
  const g = group(parent, x, y, z), pw = 400, ph = Math.round(400 * h / w);
  add(g, block(w + .24, h + .24, .14, { r: .06, shade: .05 }), '#ffffff');
  const m = add(g, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ roughness: .7, map: paintHD(pw, ph, k, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, pw, ph);
    const tot = lines.reduce((a, l) => a + l[1] * 1.15, 0); let y0 = (ph - tot) / 2;
    for (const [s, px, col] of lines) { write(c, s, pw / 2, y0 + px * .6, px, col); y0 += px * 1.15; }
  }) }), 0, 0, .08); m.castShadow = false; return g;
};

// ---------------------------------------------------------------- places
const AIR = group(scene), SHOP = group(scene), OFFICE = group(scene);
makeRoom(AIR, { w: 26, d: 40, h: 12, back: -9, wall: '#d3e2ee', ceiling: '#eef2f5', floor: null, lamps: 2 });
{ const tex = paint(256, 256, (c) => { c.fillStyle = '#e3e7eb'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#d7dde3'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(26 / 5, 40 / 5);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(26, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: .5 })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0, 11); f.receiveShadow = true; AIR.add(f); }
add(AIR, block(26, .5, .1, { r: .03 }), '#2f6fd0', 0, 5.2, -8.92);
// the belt
const BELT = group(AIR), BY = 1.7, BZ = -5, INX = -5, OUTX = 6;
add(BELT, block(17, 1.25, 3.0, { r: .1 }), '#aeb9c4', .5, .72, BZ);
add(BELT, block(17, .3, .3, { r: .1 }), '#e6ebf0', .5, 1.55, BZ + 1.45); add(BELT, block(17, .3, .3, { r: .1 }), '#e6ebf0', .5, 1.55, BZ - 1.45);
add(BELT, block(17, .3, .06, { r: .02 }), '#ffc928', .5, .9, BZ + 1.52);
const SLATS = [...Array(26)].map((_, i) => add(BELT, block(.68, .12, 2.6, { r: .04 }), i % 2 ? '#3a404a' : '#454c57', 0, BY - .08, BZ));
const chute = (mouth, side) => {   // side -1: the bag comes out of it, +1: it goes in. Housing beyond the mouth, rubber flaps in it
  const g = group(BELT, mouth, 0, BZ), W2 = 5.2;
  add(g, block(3.6, 1.6, W2, { r: .15 }), '#2f6fd0', side * 1.8, 7.0, .4);
  add(g, block(3.6, 6.6, .5, { r: .12 }), '#2f6fd0', side * 1.8, 3.3, -1.95); add(g, block(3.6, 6.6, .5, { r: .12 }), '#2f6fd0', side * 1.8, 3.3, 2.75);
  add(g, block(.12, 6.3, 4.5), '#171b22', side * 3.3, 3.2, .4).castShadow = false;
  const flaps = [...Array(7)].map((_, i) => { const f = group(g, side * .15, 6.25, -1.4 + i * .6); add(f, block(.08, 4.3, .54, { r: .03 }), i % 2 ? '#20252d' : '#2b313b', 0, -2.15, 0); return f; });
  return (x, half, lift, until, t) => flaps.forEach((f, i) => {   // x: where the thing going through is. The flaps lift (degrees) as its front arrives and ride over it until it is 'until' past the mouth
    const d = x - mouth, k = smooth(-half - .35, -half, d) * (1 - smooth(until, until + .7, d));
    f.rotation.z = (lift * k + 1.5 * Math.sin(t * 3 + i * .9)) * D; });
};
const flapsL = chute(INX, -1), flapsR = chute(OUTX, 1);
board(BELT, -.9, 8.3, -8.8, 5.2, 1.8, '#16304f', [['BAGGAGE CLAIM', 45, '#ffd84a'], ['BELT 3', 34, '#ffffff']]);
// the baggage desk, seen from its end: customers on the left (-x)
const DESK = group(AIR);
{ const c = group(DESK, 2.9, 0, -4);
  add(c, block(2.2, .3, 6.4, { r: .1 }), '#ffffff', 0, 2.95, 0); add(c, block(1.9, 2.8, 6, { r: .12 }), '#2f6fd0', 0, 1.4, 0); add(c, block(.1, .34, 6.04, { r: .04 }), '#ffc928', -.95, 2.1, 0);
  add(c, tube(.4, .1), '#5b6270', .3, 3.15, -1.2); add(c, tube(.08, .7), '#5b6270', .3, 3.5, -1.2); add(c, block(.16, 1.3, 1.9, { r: .06 }), '#3a3f4a', .3, 4.3, -1.2);
  add(c, tube(.3, .1), '#3a3f4a', -.4, 3.15, .8); add(c, lathe('bell03', [[0, .42], [.18, .38], [.3, .2], [.34, 0], [0, 0]], 24), '#ffd667', -.4, 3.2, .8);
  board(DESK, .6, 7.9, -8.8, 6.0, 2.3, '#d6342c', [['LOST BAGGAGE', 46, '#ffffff'], ['PLEASE STAY CALM', 27, '#ffe9a8']]); }
// the bench where he packs
const BENCH = group(AIR); add(BENCH, block(5.4, .3, 2.6, { r: .1 }), '#3f7fd6', 0, 1.5, -2.2); for (const x of [-2, 2]) add(BENCH, block(.3, 1.4, 2, { r: .06 }), '#8f9bab', x, .7, -2.2);

SETS.store_counter.make(SHOP);
board(SHOP, 0, 7.2, -8.62, 7.6, 5.1, '#7a3fd0', [['CLOTHES', 74, '#ffffff'], ['& THINGS', 66, '#ffd84a']]);   // hides the set's RETURNS signs
{ const r = group(SHOP, 5.2, 0, -.6); for (const x of [-1.5, 1.5]) add(r, tube(.09, 4.6), '#8f9bab', x, 2.3, 0); add(r, tube(.09, 3.2), '#8f9bab', 0, 4.6, 0, 0, 0, 90);
  ['#e8384f', '#ffc928', '#22a06b', '#4ca6ff', '#ff8a4c', '#b07cff'].forEach((c, i) => add(r, block(.34, 2.1, 1.5, { r: .12 }), c, -1.2 + i * .48, 3.35, 0)); }

SETS.office.make(OFFICE);
board(OFFICE, -.5, 7.2, -8.6, 8.4, 3.6, '#ffffff', [['PRINTER', 70, '#2f5fd0'], ['CONFERENCE', 47, '#3a3f4a']]);
{ const p = group(OFFICE, 2.1, 2.36, -3.4);   // the guest of honour
  add(p, block(2.3, 1.1, 1.6, { r: .14 }), '#ddd8c8', 0, .56, 0); add(p, block(1.7, .3, 1.1, { r: .08 }), '#c9c3b1', 0, 1.2, -.1); add(p, block(1.6, .1, .8, { r: .03 }), '#5b6270', 0, .4, .95);
  add(p, block(1.2, .04, .9, { r: .01 }), '#ffffff', 0, .48, 1.05); add(p, block(1.2, 1.0, .04, { r: .01 }), '#ffffff', 0, 1.7, -.5, -14); add(p, ball(.08), '#5cff9a', .85, .85, .8); }

// ---------------------------------------------------------------- Kevin and everything he buys
const kevin = makeKevin(); scene.add(kevin.root);
const tag = (parent, x, y, z) => { const g = group(parent, x, y, z); add(g, block(.02, .26, .02), '#ffffff', 0, -.12, 0); add(g, block(.34, .48, .04, { r: .04 }), '#ffffff', 0, -.46, 0); add(g, block(.2, .06, .05, { r: .02 }), '#d6342c', 0, -.46, .005); return g; };
const SHIRT_COL = '#ff7a2f', SHIRT = [], TAGS = [];
{ const g = group(kevin.trunk, 0, 1.05, 0), S = (geo, col, x, y, z, rx, ry, rz) => add(g, geo, col, x, y - 1.05, z, rx, ry, rz);
  S(block(2.26, 1.84, 1.34, { r: .15, prof: [[0, .06], [.1, 0], [1, 0]] }), SHIRT_COL, 0, .98, 0);
  for (const s of [-1, 1]) S(block(.5, .3, .1, { r: .04 }), '#ffd9a8', s * .34, 1.72, .66, 0, 0, s * 24);
  for (const y of [.4, .75]) S(ball(.06), '#ffffff', .0, y, .68);
  for (const s of [-1, 1]) S(block(.09, .82, .03, { r: .012 }), '#2f7de1', s * .33, 1.5, .71, 0, 0, -s * 26);
  S(block(.44, .58, .04, { r: .04 }), '#ffffff', 0, 1.0, .74); S(block(.44, .15, .05, { r: .03 }), '#2f7de1', 0, 1.2, .745); S(block(.3, .06, .05, { r: .02 }), '#9aa3b4', 0, .94, .745);
  SHIRT.push(g); TAGS.push(tag(g, .82, -.35, .72));
  for (const a of [kevin.armL, kevin.armR]) { const s = group(a, 0, -.02, 0); add(s, block(1.16, .98, 1.2, { r: .15, prof: [[0, .08], [.12, 0], [1, 0]] }), SHIRT_COL); SHIRT.push(s); } }
const SHOES = [kevin.kneeL, kevin.kneeR].map((k) => { const g = group(k, 0, -.8, .06); add(g, block(1.18, .46, 1.34, { r: .15 }), '#e8283f', 0, .04, 0); add(g, block(1.24, .17, 1.42, { r: .07 }), '#ffffff', 0, -.16, 0); add(g, block(.5, .05, .5, { r: .02 }), '#ffffff', 0, .28, .3); for (const s of [-1, 1]) add(g, block(.04, .14, .8, { r: .02 }), '#ffe14d', s * .6, .06, .05, -14); return g; });
const makeGoggles = () => {
  const g = new THREE.Group(), P2 = (a) => a.map((p) => new THREE.Vector2(...p));
  add(g, once('gogframe', () => shaded(new THREE.LatheGeometry(P2([[.76, -.38], [.92, -.35], [.98, -.26], [.98, .26], [.92, .35], [.76, .38]]), 40, -62 * D, 124 * D), .1)), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .5, side: THREE.DoubleSide }));
  add(g, once('goglens', () => new THREE.CylinderGeometry(1.0, 1.0, .5, 40, 1, true, -54 * D, 108 * D)), new THREE.MeshBasicMaterial({ map: paint(512, 160, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#ff3d8b'); gr.addColorStop(.45, '#ff9a2f'); gr.addColorStop(1, '#5a35e0'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.55)'; for (const [x, k] of [[100, 40], [165, 16]]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + k, 0); c.lineTo(x + k - 60, h); c.lineTo(x - 60, h); c.fill(); } }) }));
  return g;
};
const gogEyes = group(kevin.head, 0, .06, 0); gogEyes.add(makeGoggles()); add(gogEyes, lathe('gogstrap', [[.84, -.13], [.89, -.1], [.89, .1], [.84, .13]]), '#22c08b');
const gogNeck = group(kevin.trunk, 0, 1.86, -.12); gogNeck.rotation.x = 16 * D; gogNeck.add(makeGoggles()); gogNeck.scale.setScalar(.98);
const cap = group(kevin.head); HATS.cap(cap, plastic('#2f6bff', { rough: .7 })); add(cap, tube(.85, .04), '#1d3f9a', 0, .4, 0);   // a lining, so it isn't hollow from below
const makeCowboy = () => { const g = new THREE.Group(), col = '#b9793b';
  add(g, once('cowbrim', () => { const geo = new THREE.LatheGeometry([[.5, .1], [1.0, .1], [1.75, .06], [1.86, 0], [1.75, -.06], [.5, -.06]].map((p) => new THREE.Vector2(...p)), 60), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, p.getY(i) + .62 * (Math.abs(x) / 1.86) ** 2.4 - .16 * (Math.abs(z) / 1.86) ** 2); } geo.computeVertexNormals(); return shaded(geo, .2); }), new THREE.MeshStandardMaterial({ color: col, roughness: .8, vertexColors: true, side: THREE.DoubleSide }));
  add(g, once('cowcrown', () => { const geo = new THREE.LatheGeometry([[1.0, 0], [.96, .5], [.86, 1.05], [.66, 1.25], [.3, 1.2], [0, 1.1]].map((p) => new THREE.Vector2(...p)), 60), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), up = clamp((y - .5) / .7); p.setX(i, x * (1 - .16 * up * (z > 0 ? 1 : .3))); p.setY(i, y - .3 * up * Math.exp(-((x / .24) ** 2))); } geo.computeVertexNormals(); return shaded(geo, .15); }), plastic(col, { rough: .8 }));
  add(g, lathe('cowband', [[1.0, .08], [1.05, .1], [1.03, .32], [.96, .34]]), '#5a2f16'); add(g, block(.3, .26, .1, { r: .05 }), '#ffd667', 0, .22, 1.03); add(g, tube(.92, .04), '#4a2a14', 0, .3, 0); return g; };
const cowboy = group(kevin.head, 0, .72, 0); cowboy.add(makeCowboy()); TAGS.push(tag(cowboy, 1.25, .1, .9));
const sweat = [0, 1, 2].map((i) => { const m = add(kevin.head, ball(.075), new THREE.MeshStandardMaterial({ color: '#9fdcff', roughness: .1 })); m.scale.set(.8, 1.3, .8); m.castShadow = false; return m; });
// wear({ shirt, shoes, eyes, neck, cap, cowboy }): each 0..1 is a pop-in scale
const show = (o, k) => { o.visible = k > .01; if (o.visible) o.scale.setScalar(k); };
function wear(w, t) {
  SHIRT.forEach((g) => show(g, w.shirt || 0)); SHOES.forEach((g) => show(g, w.shoes || 0));
  gogEyes.visible = !!w.eyes; if (w.eyes) gogEyes.position.y = lerp(1.5, .06, w.eyes);
  gogNeck.visible = !!w.neck; cap.visible = !!w.cap; if (w.cap) cap.position.y = lerp(3, 0, w.cap);
  cowboy.visible = !!w.cowboy; if (w.cowboy) cowboy.position.y = lerp(3.6, .72, w.cowboy);
  TAGS.forEach((g, i) => { g.rotation.z = .22 * Math.sin(t * 5 + i * 2); });
}
const ALL = { shirt: 1, shoes: 1, neck: 1, cap: 1, cowboy: 1 };

// ---------------------------------------------------------------- the old suitcase: base + lid hinged on its left side, taped up
function makeCase() {
  const g = new THREE.Group(), col = '#8a6a4f';
  add(g, block(2.9, .75, 1.9, { r: .14 }), col, 0, .4, 0); add(g, block(2.6, .06, 1.6, { r: .02 }), '#4d3a2b', 0, .77, 0);
  const lid = group(g, -1.45, .78, 0); add(lid, block(2.9, .42, 1.9, { r: .14 }), '#96755a', 1.45, .2, 0);
  add(lid, block(.34, .46, 1.94, { r: .04 }), '#c3c9cf', .75, .2, 0); add(lid, block(.34, .46, 1.94, { r: .04 }), '#c3c9cf', 1.95, .2, 0, 0, 9);
  add(g, block(.9, .14, .16, { r: .06 }), '#3a2a1e', 0, .6, 1.06); for (const s of [-1, 1]) add(g, block(.14, .14, .24, { r: .04 }), '#3a2a1e', s * .4, .6, .98);
  g.lid = lid; return g;
}
const beltCase = makeCase(); BELT.add(beltCase);
const packCase = makeCase(); BENCH.add(packCase); packCase.position.set(.2, 1.65, -2.2);
const pile = group(packCase, 0, .8, 0);
add(pile, block(2.0, .7, 1.4, { r: .25 }), SHIRT_COL, -.1, .3, 0, 0, 8, 4); add(pile, block(1.2, .46, .7, { r: .15 }), '#e8283f', .6, .8, .4, 0, 30, 14); add(pile, block(1.24, .17, .74, { r: .07 }), '#ffffff', .64, .6, .4, 0, 30, 14);
{ const h = makeCowboy(); h.scale.setScalar(.5); h.position.set(.0, .72, .2); h.rotation.set(.12, .4, .22); pile.add(h); const gg = makeGoggles(); gg.scale.setScalar(.7); gg.position.set(.75, 1.05, .15); pile.add(gg); }

// ---------------------------------------------------------------- inserts, far off: slip, phone, receipt, fee sign
const IX = 400, INS = group(scene, IX, 0, 0);
{ const bg = add(INS, new THREE.PlaneGeometry(14, 18), new THREE.MeshBasicMaterial({ map: paint(280, 360, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5aa2ea'); g.addColorStop(1, '#23508f'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc((i * 83) % w, (i * 127) % h, 24 + (i % 4) * 14, 0, TAU); c.fill(); } }) }), 0, 0, -2.6); bg.castShadow = false; }
const makeFist = (parent, x, y, z, s, rz = 0, sleeve = '#8fa58c') => { const g = group(parent, x, y, z); add(g, block(.82, .9, .84, { r: .14 }), '#e9c09a'); add(g, block(.96, 1.8, .98, { r: .13 }), sleeve, 0, -1.25, 0); g.scale.setScalar(s); g.rotation.z = rz * D; return g; };
const paper = (parent, w, h, pw, ph, k, draw) => { const m = add(parent, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: paintHD(pw, ph, k, draw) })); m.castShadow = false; return m; };
const slip = group(INS);
paper(slip, 1.5, 1.05, 400, 280, 4, (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); c.fillStyle = '#d6342c'; c.fillRect(0, 0, w, 62); write(c, 'DELAYED BAG', w / 2, 33, 36, '#ffffff'); write(c, 'CASE NO.', w / 2, 112, 38, '#5b6270'); write(c, '0412', w / 2, 198, 108, '#1d2230'); });
makeFist(slip, 0, -.68, .12, .42);
const phoneG = group(INS), bigPhone = SETS.phone.makePhone('off'); phoneG.add(bigPhone); bigPhone.rotation.y = Math.PI; makeFist(phoneG, .05, -.72, .02, .4);
const phoneMat = (name, draw) => once('ep03' + name, () => new THREE.MeshBasicMaterial({ map: paintHD(480, 920, 3, draw) }));
const rr = (c, x, y, w, h, r, col) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); };
const POLICY = phoneMat('policy', (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#16304f'; c.fillRect(0, 0, w, 130); write(c, 'BAGGAGE POLICY', w / 2, 78, 44, '#ffffff');
  write(c, 'If your bag is late,', 40, 200, 38, '#3a3f4a', 'left', 700); write(c, 'we will cover', 40, 254, 38, '#3a3f4a', 'left', 700); rr(c, 24, 296, w - 48, 190, 18, '#ffe14d'); write(c, 'REASONABLE', w / 2, 350, 56, '#1d2230'); write(c, 'EXPENSES', w / 2, 428, 56, '#1d2230');
  for (let i = 0; i < 6; i++) { c.fillStyle = '#d5dae0'; c.fillRect(40, 540 + i * 50, i % 3 === 2 ? 240 : 400, 18); } });
const FOUND = phoneMat('found', (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a3d66'); g.addColorStop(1, '#141c30'); c.fillStyle = g; c.fillRect(0, 0, w, h); write(c, '4:00', w / 2, 170, 130, '#ffffff', 'center', 700);
  rr(c, 24, 290, w - 48, 330, 34, '#ffffff'); write(c, 'GOOD NEWS!', w / 2, 346, 42, '#22a06b'); write(c, 'BAG FOUND', w / 2, 428, 62, '#1d2230'); write(c, 'ARRIVES 6:00 PM', w / 2, 530, 42, '#d6342c'); });
const PAID = phoneMat('paid', (c, w, h) => { c.fillStyle = '#22a06b'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, 230, 110, 0, TAU); c.fill(); c.strokeStyle = '#22a06b'; c.lineWidth = 28; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(190, 232); c.lineTo(228, 272); c.lineTo(294, 192); c.stroke();
  write(c, 'CLAIM', w / 2, 450, 112, '#ffffff'); write(c, 'PAID', w / 2, 570, 130, '#ffffff'); write(c, '$412', w / 2, 740, 150, '#ffe14d'); });
const paidPhone = SETS.phone.makePhone('off'); paidPhone.children[2].material = PAID; paidPhone.scale.setScalar(1.7); paidPhone.rotation.y = Math.PI; paidPhone.position.y = .75;
const RL = 4.6, receipt = group(INS);
paper(receipt, 1.25, RL, 400, Math.round(400 * RL / 1.25), 2.5, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); write(c, 'CLOTHES & THINGS', w / 2, 120, 36, '#3a3f4a');
  [['SHIRT', 58], ['SNEAKERS', 120], ['SKI GOGGLES', 149], ['HAT', 25], ['HAT (BACKUP)', 60]].forEach(([n, p], i) => { const y = 330 + i * 150; write(c, n, 26, y, 35, '#1d2230', 'left', 800); write(c, '$' + p, w - 26, y, 35, '#1d2230', 'right', 800); c.fillStyle = '#d5dae0'; c.fillRect(30, y + 60, w - 60, 4); });
  c.fillStyle = '#1d2230'; c.fillRect(24, h - 390, w - 48, 8); write(c, 'TOTAL', w / 2, h - 320, 62, '#1d2230'); write(c, '$412', w / 2, h - 205, 150, '#d6342c'); write(c, 'THANK YOU', w / 2, h - 75, 34, '#5b6270'); });
const printer = group(INS);   // the till printer it comes out of: plain, so the captions sit on it
add(printer, block(2.0, 1.8, .9, { r: .14 }), '#5b6270', 0, -1.52, .2); add(printer, block(1.5, .1, .1, { r: .03 }), '#2b3038', 0, -.68, .66); add(printer, ball(.05), '#5cff9a', .8, -.75, .65);
const fee = group(INS); board(fee, 0, .3, 0, 2.3, 2.1, '#16304f', [['SECOND', 58, '#ffffff'], ['BAG', 58, '#ffffff'], ['$40', 175, '#ffd84a']], 5); add(fee, block(6, .5, 1.4, { r: .08 }), '#ffffff', 0, -1.15, .2); add(fee, block(6, 3, 1.2, { r: .08 }), '#2f6fd0', 0, -2.85, .2);
add(fee, block(.24, .3, .2, { r: .04 }), '#8f9bab', 0, -.88, 0);

// ---------------------------------------------------------------- shots, numbered as in script.md: [start, camera(k, t) -> [pos, look], place, flags]
const P = (x, y, z) => [x, y, z];
const CASE_V = 2.3;
const rideX = (t) => -4.5 + 1.15 * t;                        // Kevin on the belt
const caseX = (t) => 2.4 + CASE_V * (t - T.check);              // the suitcase, off to the right chute
const HOOK = [P(-1.0, 3.0, 7.4), P(-2.6, 4.2, BZ)];
const SHOTS = [
  /* 1 */ [0, (k) => [P(-1.0, 3.0, 7.4 - .8 * k), P(-2.6 + .3 * k, 4.2, BZ)], AIR, { belt: 1 }],
  /* 2 */ [T.finally, (k, t) => [P(rideX(t) + 1.0, 5.0, .6 - .5 * k), P(rideX(t), 4.7, -4)], AIR, { belt: 1 }],
  /* 3 */ [T.desk, (k) => [P(-1.4 + .3 * k, 5.0, 7.6 - .7 * k), P(.7, 4.7, -3)], AIR, { desk: 1 }],
  /* 4 */ [T.ask, null, INS, { slip: 1 }],
  /* 5 */ [T.because, null, INS, { policy: 1 }],
  /* 6 */ [T.nobody, (k) => [P(-.5, 4.9, 1.25 - .5 * k), P(-.4, 4.6, -2.4)], AIR, { desk: 1 }],
  /* 7 */ [T.havent, (k) => [P(-.6, 3.6, 10.2 - .6 * k), P(-.6, 2.7, -.2)], AIR, { desk: 1 }],
  /* 8 */ [T.so1, (k) => [P(-1.6, 4.6, 6.2 - .5 * k), P(-1.8, 3.6, -1)], SHOP, {}],
  /* 9 */ [T.shoesL, (k) => [P(-.6, 1.6, 3.6 - .3 * k), P(-1.8, .7, -1)], SHOP, {}],
  /* 10 */ [T.ski, (k) => [P(-1.4, 5.0, 2.8 - .4 * k), P(-1.8, 4.6, -1)], SHOP, {}],
  /* 11 */ [T.conf, (k) => [P(-.6, 5.0, 6.6 - .5 * k), P(-.6, 4.7, -6)], OFFICE, {}],
  /* 12 */ [T.but, null, INS, { found: 1 }],
  /* 13 */ [T.so2, (k) => [P(-1.9, 4.8, -1.9 - .5 * k), P(-2.2, 4.4, -6)], OFFICE, {}],
  /* 14 */ [T.hatL, (k) => [P(1.4, 3.8, 4.4 - .3 * k), P(-1.4, 4.5, -1)], SHOP, {}],
  /* 15 */ [T.backupL, (k) => [P(-1.8, 4.2, 3.5 - .3 * k), P(-1.8, 4.9, -1)], SHOP, {}],
  /* 16 */ [T.keep, null, INS, { receipt: 1 }],
  /* 17 */ [T.pays, (k) => [P(-.2, 4.4, 5.4 - .5 * k), P(-.2, 3.9, -2.4)], AIR, { desk: 1 }],
  /* 18 */ [T.none, (k) => [P(1.6, 6.8, 4.2 - .3 * k), P(.3, 3.2, -2.8)], AIR, { bench: 1 }],
  /* 19 */ [T.second, null, INS, { fee: 1 }],
  /* 20 */ [T.wear, (k) => [P(0, 3.2, 8.6), P(0, 3.4, -1)], AIR, { belt: 1 }],
  /* 21 */ [T.allOf, (k) => [P(.4, 4.5, 3.7 - .4 * k), P(0, 4.9, -1)], AIR, { belt: 1 }],
  /* 22 */ [T.check, (k) => [P(1.6, 4.6, 5.6), P(4.0, 3.0, BZ)], AIR, { belt: 1, noK: 1 }],
  /* 23 */ [T.hope, (k) => [P(-.6 + .1 * k, 4.6, 3.6 - .4 * k), P(1.6, 4.7, -2.2)], AIR, { belt: 1 }],
  /* loop */ [DUR - .3, () => HOOK, AIR, { belt: 1, loop: 1 }],
];
function shotAt(t) { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : DUR; return { n: i + 1, s, k: clamp((t - s[0]) / (t1 - s[0])), a: t - s[0] }; }

// ---------------------------------------------------------------- Kevin by shot
const pop = (t, t0) => t < t0 ? 0 : back((t - t0) / .25), drop = (t, t0) => t < t0 ? 0 : Math.max(.001, easeIn((t - t0) / .16));
function kevinAt(n, t, a) {
  const st = POSES.stand(t); hold(kevin.gripR, null);
  sweat.forEach((m) => { m.visible = false; });
  let p, w = {};
  const ride = (x) => ({ ...POSES.sit(t), x, y: BY - 1.5, z: BZ + 1.05, armL: [36, 0, 40], armR: [36, 0, 40], lean: 0, head: [0, 0, 0], face: 'deadpan' });
  if (n === 1 || n === 24) p = ride(rideX(n === 24 ? 0 : t));
  else if (n === 2) p = { ...ride(rideX(t)), head: [-4, 10 * smooth(0, .4, a), 0], face: a > .15 ? 'smug' : 'deadpan' };
  else if (n === 3) p = { x: -.1, z: -2.6, yaw: 58, armL: [58, 0, 14], armR: [58, 0, 14], head: [0, -8, 0], face: 'deadpan' };
  else if (n === 6) p = { ...st, x: -.4, z: -2.4, head: [lerp(20, 0, smooth(.1, .5, a)), 0, 0], face: t < T.defined ? 'deadpan' : 'smug' };
  else if (n === 7) { const o = smooth(.1, .45, a); p = { ...st, x: -.6, z: -.1, armL: [10, 8 + 48 * o, 10], armR: [10, 8 + 48 * o, 10], head: [10 * o, 0, 0], face: 'deadpan' }; }
  else if (n === 8) { w = { shirt: pop(t, T.shirt) }; const j = wobble(t - T.shirt, 20, 6); p = { ...st, x: -1.8, z: -1, yaw: 8, armL: [4, 14 + 10 * j, 8], armR: [4, 14 + 10 * j, 8], sq: 1 + .05 * j, face: t < T.shirt + .35 ? 'deadpan' : 'smug' }; }
  else if (n === 9) { w = { shirt: 1, shoes: pop(t, T.shoes) }; const tap = Math.max(0, Math.sin((t - T.shoes - .4) * 9)) * (t > T.shoes + .4 ? 1 : 0); p = { x: -1.8, z: -1, yaw: 24, legR: [10 * tap, 3, 0], legL: [0, 3, 0], face: 'smug' }; }
  else if (n === 10) { w = { shirt: 1, shoes: 1, eyes: drop(t, T.goggles) }; p = { ...st, x: -1.8, z: -1, head: [6 * wobble(t - T.goggles - .16, 22, 7), 0, 0], face: 'deadpan' }; }
  else if (n === 11) { w = { shirt: 1, shoes: 1, eyes: 1 }; p = { ...SETS.office.sit(t, 0), head: [2, 0, 0], lean: 0, face: 'deadpan' }; }
  else if (n === 13) { w = { shirt: 1, shoes: 1, neck: 1 }; p = { ...SETS.office.sit(t, 0), head: [-3, 5 * Math.sin(t * 15), 0], face: 'panicked' }; }
  else if (n === 14 || n === 15) { w = { shirt: 1, shoes: 1, neck: 1, cap: drop(t, T.hat), cowboy: drop(t, T.backup) }; const j = Math.max(0, wobble(t - T.hat - .16, 20, 7)) + 1.6 * Math.max(0, wobble(t - T.backup - .16, 20, 7)); p = { ...st, x: -1.8, z: -1, yaw: n === 14 ? 16 : 0, sq: 1 - .07 * j, head: [0, 0, 0], face: n === 14 && t > T.hat + .3 ? 'smug' : 'deadpan' }; }
  else if (n === 17) { w = ALL; hold(kevin.gripR, paidPhone); p = { ...st, x: -.8, z: -2.4, yaw: 0, armR: [34, 10, 76], head: [0, 0, 0], face: 'smug' }; }
  else if (n === 18) { const q = pressAt(t); p = { x: .95, z: -4.95, lean: 2 + 5 * q, armL: [lerp(40, 88, q), 16, 6], armR: [10, 12, 20], head: [8, -14 * q, 3 * Math.sin(t * 30) * q], face: t > T.fits + .5 ? 'annoyed' : 'angry' }; }
  else if (n === 20) { w = ALL; const f = a * 7.5, s = Math.sin(f); p = { x: -1.9 + 1.5 * a, z: -1, yaw: 38, roll: 0, side: 9 * s, armL: [8 * s, 58, 6], armR: [-8 * s, 58, 6], legL: [16 * s, 6, 0], legR: [-16 * s, 6, 0], head: [0, -20, -5 * s], face: 'deadpan' }; }
  else if (n === 21) { w = ALL; p = { ...st, x: 0, z: -1, armL: [0, 50, 6], armR: [0, 50, 6], head: [0, 0, 0], face: 'deadpan' };
    sweat.forEach((m, i) => { const q = (a * .7 + i * .37) % 1, th = [-50, 44, 58][i] * D; m.visible = true; m.position.set(.8 * Math.sin(th), lerp(.25, -.5, q), .8 * Math.cos(th)); }); }
  else if (n === 23) { w = ALL; p = { ...st, x: 1.4, z: -2.0, yaw: 6, armL: [0, 40, 6], armR: [0, 40, 6], head: [0, lerp(38, 0, smooth(.5, .9, a)), 0], face: a < .75 ? 'deadpan' : 'smug' }; }
  else p = { ...st };
  wear(w, t); pose(kevin, p);
}
const pressAt = (t) => smooth(T.none + .05, T.fits - .05, t) * (1 - smooth(T.fits + .25, T.fits + .37, t));   // 1: lid pushed down as far as it goes

// ---------------------------------------------------------------- captions: every spoken word, 1-3 at a time, censored. [from, text, until]
// @@CAPTIONS@@ written by timing.py from audio/vo.words.json: do not edit by hand
const CAPS = [
  [0, "THE AIRLINE", 0.8],
  [0.8, "LOST YOUR BAG", 2.16],
  [2.16, "FINALLY", 3.28],
  [3.28, "YOU GO TO", 3.68],
  [3.68, "THE BAGGAGE DESK", 4.8],
  [4.8, "YOU DON'T YELL", 5.84],
  [5.84, "YOU ASK FOR", 6.32],
  [6.32, "A CASE NUMBER", 7.2],
  [7.2, "BECAUSE THE", 7.52],
  [7.52, "AIRLINE COVERS", 8.4],
  [8.4, "REASONABLE", 8.88],
  [8.88, "EXPENSES", 9.68],
  [9.68, "AND NOBODY", 10.32],
  [10.32, "F*CKING DEFINED", 11.2],
  [11.2, "REASONABLE", 12.08],
  [12.08, "YOU HAVEN'T", 12.48],
  [12.48, "BOUGHT CLOTHES", 13.2],
  [13.2, "IN NINE YEARS", 14.32],
  [14.32, "SO TODAY", 14.96],
  [14.96, "YOU NEED", 15.28],
  [15.28, "A SHIRT", 15.92],
  [15.92, "REASONABLE", 16.64],
  [16.64, "YOU NEED SHOES", 17.68],
  [17.68, "REASONABLE", 18.4],
  [18.4, "YOU NEED", 18.72],
  [18.72, "SKI GOGGLES", 20.0],
  [20.0, "IN JUNE", 21.2],
  [21.2, "YOU'RE HERE", 21.6],
  [21.6, "FOR A PRINTER", 22.24],
  [22.24, "CONFERENCE", 22.88],
  [22.88, "BUT THEY", 23.2],
  [23.2, "FOUND YOUR BAG", 24.08],
  [24.08, "IT LANDS", 24.56],
  [24.56, "AT SIX", 25.28],
  [25.28, "SO YOU HAVE", 25.84],
  [25.84, "TWO HOURS TO", 26.64],
  [26.64, "NEED EVERYTHING", 27.68],
  [27.68, "YOU NEED", 28.0],
  [28.0, "A HAT", 28.72],
  [28.72, "YOU NEED A", 29.12],
  [29.12, "BACKUP HAT", 30.0],
  [30.0, "YOU KEEP", 30.48],
  [30.48, "EVERY RECEIPT", 31.24],
  [31.24, "$412", 33.44],
  [33.44, "THE AIRLINE PAYS", 34.64],
  [34.64, "ALL OF IT", 35.6],
  [35.6, "BUT NONE", 36.0],
  [36.0, "OF IT FITS", 36.48],
  [36.48, "IN YOUR BAG", 37.28],
  [37.28, "A SECOND", 37.76],
  [37.76, "BAG IS FORTY", 38.92],
  [38.92, "F*CKING DOLLARS", 39.76],
  [39.76, "SO YOU WEAR", 40.4],
  [40.4, "IT HOME", 41.04],
  [41.04, "ALL OF IT", 41.84],
  [41.84, "YOU CHECK", 42.24],
  [42.24, "THE OLD BAG", 43.28],
  [43.28, "AND YOU HOPE", 44.66],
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
  const { n, s, k, a } = shotAt(t), [, cam, place, f] = s;
  for (const g of [AIR, SHOP, OFFICE, INS]) g.visible = g === place;
  BELT.visible = !!f.belt; DESK.visible = !!f.desk; BENCH.visible = !!f.bench;
  kevin.root.visible = place !== INS && !f.noK;
  kevinAt(n, t, a);
  // the belt and what rides it
  const bt = f.loop ? 0 : t; SLATS.forEach((m, i) => { m.position.x = -8 + ((i * .7 + bt * (n === 22 || n === 23 ? CASE_V : 1.15)) % 18.2); });
  const rides = n === 1 || n === 2 || f.loop, leaving = n === 22 || n === 23, cx = caseX(t);
  flapsL(rides ? rideX(bt) : -99, 2, 84, 5.2, bt); flapsR(leaving ? cx : -99, 1.45, 50, 1.9, t);
  beltCase.visible = leaving && cx < OUTX + 1.85; beltCase.position.set(cx, BY, BZ + .1);
  // packing: the lid goes down on the pile, then springs back
  const q = pressAt(t), sp = wobble(t - T.fits - .37, 18, 4); packCase.lid.rotation.z = (112 - 48 * q + 14 * sp) * D; pile.scale.set(1 + .06 * q, 1 - .32 * q, 1 + .06 * q);
  // inserts
  slip.visible = !!f.slip; phoneG.visible = !!(f.policy || f.found); receipt.visible = printer.visible = !!f.receipt; fee.visible = !!f.fee;
  if (place === INS) {
    let y = -.1, z = 1.9;
    if (f.slip) { slip.position.y = lerp(-1.2, .15, back(a / .28)); z = 2.5 - .2 * k; }
    if (f.policy) { bigPhone.children[2].material = POLICY; z = lerp(1.6, 1.4, k); if (t > T.covers) { y = .08; z = lerp(1.15, 1.05, k); } }
    if (f.found) { bigPhone.children[2].material = FOUND; phoneG.position.x = .02 * wobble(a, 60, 5); z = t < T.lands ? 1.6 : 1.2; y = t < T.lands ? -.1 : -.05; } else phoneG.position.x = 0;
    if (f.receipt) { const r = smooth(T.four - .75, T.four + .1, t); receipt.position.y = lerp(-1.9, RL / 2 - .82, r); y = -.1; z = 2.35; }
    if (f.fee) { y = t < T.forty ? -.2 : -.35; z = t < T.forty ? 4.6 - .2 * k : 3.5 - .2 * k; }
    camera.position.set(IX, y, z); camera.lookAt(IX, y, 0);
  } else { const [pos, look] = cam(smooth(0, 1, k), t); camera.position.set(...pos); camera.lookAt(...look); }
  camera.updateMatrixWorld();
  stage.render();
  for (const fn of capFns) fn(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
