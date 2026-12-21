// 01: Airplane Mode ("Rule One, Two, Three"). Kevin in his parked car, his aunt on the phone (never shown: her phone only).
// Every time comes from T, voiceover seconds of named words: timing.py writes it from audio/vo.words.json.
// New take: words.py on audio/vo.wav, then python3 timing.py, then rebuild. Nothing below needs hand re-timing.
// World: Kevin's car at the origin (nose +z), Kevin at the wheel (car-local), inserts staged far off at INS.
// @@TIMING@@ written by timing.py from audio/vo.words.json: do not edit by hand
const T = {"that": 1.36, "twenty": 1.84, "rule1": 3.36, "callEnded": 5.28, "yourAunt": 7.04, "fMinutes": 10.4, "rule2": 11.44, "tap": 13.52, "her": 14.0, "callFailed": 15.04, "failedMeans": 16.56, "theWeather": 18.56, "yell": 19.22, "nobody": 20.64, "noOne": 21.92, "fYapping": 22.32, "but": 23.52, "amateurs": 25.76, "rule3": 26.96, "four": 28.96, "notThree": 29.84, "planned": 31.12, "airOff": 31.68, "forty": 32.68, "text": 34.16, "terrible": 35.12, "look": 36.16, "owes": 37.12, "shake": 38.0, "theClouds": 38.64, "there": 39.52, "noClouds": 39.76, "shell": 40.96, "nextWeek": 41.6, "next2": 42.32, "tunnel": 43.52, "youre": 44.08, "yourSignal": 45.12, "end": 46.08};
// @@END TIMING@@
const stage = makeStage({ sky: '#7cc6ff', shadow: [-24, 24, 24, -30] }), { scene, camera } = stage;
makeStreet(scene);   // no clouds anywhere: the clear sky is the plant for "There are no f*cking clouds"
PROPS.house(scene, -15, -16, 90); PROPS.house(scene, -15, 2, 90, '#9fd3c7', '#5a6b8c'); PROPS.house(scene, 15, -10, -90, '#f2a7a0');
PROPS.tree(scene, -10, -6, 1.1); PROPS.tree(scene, 11, 16, 1); PROPS.bush(scene, -9, 8); PROPS.bush(scene, 9.5, -18);
const sunDisc = add(scene, ball(6, { shade: 0 }), glowing('#fff6c8', 2.2), 60, 120, -110); sunDisc.castShadow = false;
const car = SETS.kevins_car.car(scene), CAR = SETS.kevins_car;
const kevin = makeKevin(); car.root.add(kevin.root);
// the car's see-through glass reads as nothing in the wide shots, but its reflection washes Kevin out when a close-up looks through it: hide it here
car.root.traverse((m) => { if (m.isMesh && m.material.transparent && m.material.opacity < .1) m.visible = false; });

// ---- names on screens. Kevin's phone shows AUNTIE; hers shows KEVIN
const KEV = { caller: 'AUNTIE', timer: '47:12', clock: '12:47', missedRow: 'AUNTIE', chat: [['ONE LAST THING', 0]] };
const HER = { caller: 'KEVIN', timer: '48:01', clock: '12:47' };
const LATER = { ...KEV, clock: '12:51' };
const phone = SETS.phone.makePhone('in_call', KEV);

// ---- dashboard clock (episode-only Prop): a little digital readout on the dash, facing the driver
const clockFace = (s) => once('dashclock' + s, () => new THREE.MeshBasicMaterial({ map: paint(320, 140, (c, w, h) => {
  c.fillStyle = '#0e1512'; c.fillRect(0, 0, w, h); c.font = '800 104px "Helvetica Neue", Arial, sans-serif'; c.fillStyle = '#7dffb0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, w / 2, h / 2 + 4);
}) }));
const clock = group(car.root, -1.25, 4.42, 1.72); clock.rotation.x = -14 * D;
add(clock, block(1.15, .58, .3, { r: .08 }), '#3b3f48');
const clockScr = add(clock, new THREE.PlaneGeometry(.98, .43), clockFace('12:47'), 0, 0, -.16, 0, 180, 0); clockScr.castShadow = false;
// "You wait four minutes. Not three. Three looks planned." ticks 12:47 -> 12:51
const clockAt = (t) => t < T.four ? '12:47' : t < T.notThree ? '12:48' : t < T.notThree + .4 ? '12:49' : t < T.planned ? '12:50' : '12:51';

// ---- inserts: phone close-ups staged far from the car. One backdrop each for Kevin's side (car interior blur) and hers (warm wallpaper)
const INS = [400, 0, 0], insG = group(scene, ...INS);
const backdrop = (key, draw) => { const m = add(insG, new THREE.PlaneGeometry(9, 16), new THREE.MeshBasicMaterial({ map: paint(270, 480, draw) }), 0, 0, -2.4); m.castShadow = false; return m; };
const bgKevin = backdrop('k', (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fd6ff'); g.addColorStop(.45, '#c9e7f7'); g.addColorStop(.52, '#6a6f7c'); g.addColorStop(1, '#4a4e58'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const bgHer = backdrop('h', (c, w, h) => { c.fillStyle = '#f6c9cf'; c.fillRect(0, 0, w, h); for (let y = 10; y < h; y += 44) for (let x = (y / 44 % 2) * 22 + 10; x < w; x += 44) { c.fillStyle = '#ee9aa8'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + 6 * Math.cos(k * 1.26), y + 6 * Math.sin(k * 1.26), 5, 0, TAU); c.fill(); } c.fillStyle = '#ffe28a'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); } });
const insPhone = SETS.phone.makePhone('in_call', KEV); insG.add(insPhone); insPhone.rotation.y = Math.PI;   // screen to camera
const herPhone = SETS.phone.makePhone('in_call', HER); insG.add(herPhone); herPhone.rotation.y = Math.PI;
// Kevin's hand: the Rig's plain block fist (no finger) on a sage sleeve, leaning in from the lower right. It taps with the top of the fist.
// TIP is the middle of the fist's top face, in the (tilted) group; the group is placed so TIP lands on the screen target
const thumb = group(insG), LEAN = 24;
add(thumb, block(.82, .9, .84, { r: .14 }), '#e9c09a', 0, 0, 0);                       // the fist, as on the Rig
add(thumb, block(.93, 1.4, .98, { r: .13 }), '#8fa58c', 0, -1.1, -.04);                 // hoodie sleeve
thumb.rotation.z = LEAN * D;
const scr = (px, py) => [(px / 480 - .5) * .55, (.5 - py / 920) * 1.1];   // phone canvas px -> phone-local x, y
const OUT = [.75, -1.1], TS = .3, TIP = [-.45 * Math.sin(LEAN * D), .45 * Math.cos(LEAN * D)]; thumb.scale.setScalar(TS);

// ---- the shot list: [start, kind, ...]. kind: 'car' (camera car-local pos/look, a punch-in from a to b), 'ins' (Kevin's or her phone), 'sky'
const S = (t0, kind, o) => ({ t0, kind, ...o });
const SD = CAR.shots.side;
// straight-on framings through the windshield, clear of the A-pillar (the Set's 3/4 windshield shot puts it across a close-up)
const CLOSE = { pos: [2.6, 6.5, 6.5], look: [1.5, 6.1, -.9] }, MED = { pos: [2.4, 6.8, 9.5], look: [1.0, 5.6, -.9] }, WIDE = { pos: [.6, 7.6, 13.5], look: [0, 5.4, -1] };
const near = (s, k) => ({ pos: s.pos.map((v, i) => lerp(v, s.look[i], k)), look: s.look });   // a punch-in on a framing
const SHOTS = [
  S(0, 'car', { a: CLOSE, b: near(CLOSE, .06) }),                                       // ONE LAST THING: close on dead eyes
  S(T.that, 'car', { a: near(CLOSE, .3), b: near(CLOSE, .34) }),                        // punch-in, eye twitch
  S(T.rule1, 'ins', { side: 'k', z: [1.95, 1.75] }),                                    // RULE ONE: fist over hang-up
  S(T.callEnded, 'ins', { side: 'h', z: [2.2, 1.6] }),                                  // CALL ENDED on her screen, slow push
  S(T.yourAunt, 'car', { a: MED, b: near(MED, .2) }),                                   // she calls back, panic
  S(T.rule2, 'ins', { side: 'k', z: [1.95, 1.85] }),                                    // RULE TWO: airplane tile
  S(T.her, 'ins', { side: 'h', z: [2.0, 1.9] }),                                        // her screen... CALL FAILED
  S(T.failedMeans, 'car', { a: near(SD, .3), b: near(SD, .36) }),                       // leans back in the sun
  S(T.yell, 'car', { a: near(SD, .5), b: near(SD, .54) }),                              // punch-in
  S(T.nobody, 'car', { a: { pos: [-.4, 6.4, -.2], look: [.1, 4.25, 2.1] }, b: { pos: [-.35, 6.2, .1], look: [.1, 4.25, 2.1] } }),   // phone dark on the dash
  S(T.noOne, 'car', { a: WIDE, b: near(WIDE, .05) }),                                   // at peace
  S(T.but, 'car', { a: MED, b: near(MED, .15) }),                                       // eyes snap open
  S(T.rule3, 'car', { a: near(SD, .45), b: near(SD, .52) }),                            // RULE THREE: squints at the dash
  S(T.four - .44, 'car', { a: { pos: [-.9, 5.3, .1], look: [-1.25, 4.42, 1.72] }, b: { pos: [-1.05, 5.0, .55], look: [-1.25, 4.42, 1.72] } }),   // the clock
  S(T.airOff, 'ins', { side: 'k', z: [1.9, 1.8] }),                                     // airplane off, 40 missed
  S(T.text, 'ins', { side: 'k', z: [1.85, 1.75] }),                                     // you text first
  S(T.look, 'car', { a: MED, b: near(MED, .15) }),                                      // arm's length, owes you money
  S(T.shake, 'car', { a: near(MED, .1), b: near(MED, .25) }),                           // shakes it at the sky
  S(T.there, 'sky'),                                                                    // hard cut: perfectly clear sky
  S(T.shell, 'ins', { side: 'k', z: [1.85, 1.75] }),                                    // her reply
  S(T.next2, 'car', { a: MED, b: near(MED, .12) }),                                     // tunnel: smug nod
  S(T.youre, 'car', { a: CLOSE, b: near(CLOSE, .12) }),                                 // to camera, hard cut out on "is."
];
const END = DUR;
function shotAt(t) { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t0) i++; const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : END; return { s, k: clamp((t - s.t0) / (t1 - s.t0)) }; }
const carCam = (a, b, k) => { const e = smooth(0, 1, k), p = a.pos.map((v, i) => lerp(v, b.pos[i], e)), l = a.look.map((v, i) => lerp(v, b.look[i], e)); CAR.frame(camera, car, 'windshield'); camera.position.copy(car.root.localToWorld(new THREE.Vector3(...p))); camera.lookAt(car.root.localToWorld(new THREE.Vector3(...l))); };

// ---- Kevin: poses by time (car-local, seated). Phone holds are the phone Set's tested ones
const EAR = { pose: { armR: [87, -15, 123], head: [0, 0, -6] }, rot: [-57, 75, 163], at: [-.42, -.09, -.06], grip: 'gripR' };
const SHOW = { pose: { armR: [24, 8, 62] }, rot: [0, 180, 0], at: [0, 0, 0], grip: 'gripR' };
const ARMS = { pose: { armL: [100, -24, 4], lean: -8, head: [-4, 0, 0] }, rot: [28, -50, 10], at: [-.05, .37, .14], grip: 'gripL' };
const SKY = { pose: { armR: [132, 12, 24], lean: -6, head: [-24, 0, 0] }, rot: [0, 0, 0], at: [0, .1, 0], grip: 'gripR' };   // up at the sky through the windshield
const BEHIND_HEAD = { armL: [168, -30, 150], armR: [168, -30, 150], lean: -12, head: [-10, 0, 0] };
function holdPhone(h, t, shake = 0) {
  hold(kevin.gripL, null); hold(kevin.gripR, null);
  if (!h) { car.root.add(phone); phone.position.set(...CAR.phoneSpot); phone.position.y += .07; phone.rotation.set(90 * D, 0, 12 * D); return {}; }   // flat on the napkin, screen up
  hold(kevin[h.grip], phone); phone.position.set(...h.at); phone.rotation.set(...h.rot.map((a) => a * D));
  if (shake) phone.rotation.z += shake * 22 * D * Math.sin(t * 38);
  return h.pose;
}
function kevinAt(t) {
  const base = CAR.drive(t), tw = T.twenty + .3;   // the eye twitch, twice, on "twenty f*cking"
  let p, face = 'deadpan';
  if (t < T.rule1) { p = holdPhone(EAR, t); face = (t > tw && t < tw + .08) || (t > tw + .2 && t < tw + .28) ? 'squint' : 'deadpan'; phone.setScreen('in_call', KEV); }
  else if (t < T.rule2) { p = holdPhone(SHOW, t, t > T.yourAunt ? 1 : 0); face = 'panicked'; phone.setScreen(t > T.yourAunt ? 'incoming' : 'in_call', KEV); }
  else if (t < T.rule3) {
    p = holdPhone(null, t); phone.setScreen(t < T.failedMeans ? 'airplane_on' : 'off', KEV);
    face = 'smug';
    if (t >= T.failedMeans) p = { ...p, ...BEHIND_HEAD };
    if (t >= T.but) { p = holdPhone(null, t); face = t < T.amateurs ? 'frozen' : 'squint'; }   // eyes snap open
  } else if (t < T.airOff) { p = { ...holdPhone(null, t), head: [16, -10, 0] }; face = 'squint'; }
  else if (t < T.look) { p = holdPhone(SHOW, t); phone.setScreen(t < T.airOff + .25 ? 'airplane_on' : t < T.forty ? 'airplane_off' : 'missed_calls', LATER); }
  else if (t < T.shake) { p = holdPhone(ARMS, t); face = 'squint'; }
  else if (t < T.next2) { p = holdPhone(SKY, t, 1); face = 'angry'; }
  else if (t < T.youre) { p = { ...holdPhone(null, t), head: [6 + 8 * Math.sin((t - T.next2) * 3.2), -10, 0] }; face = 'smug'; }
  else { p = { ...holdPhone(null, t), head: [0, 14, 0] }; face = t < T.yourSignal ? 'deadpan' : 'smug'; }   // to camera: not rude (deadpan), your signal is (smug)
  pose(kevin, { ...base, ...p, face });
}

// ---- inserts by time
function insertAt(t, s, k) {
  const her = s.side === 'h'; insPhone.visible = !her; herPhone.visible = her; bgKevin.visible = !her; bgHer.visible = her; thumb.visible = false;
  const z = lerp(s.z[0], s.z[1], smooth(0, 1, k));
  let shake = [0, 0];
  if (her) {
    herPhone.setScreen(t < T.yourAunt ? 'call_ended' : t < T.callFailed ? 'in_call' : 'call_failed', HER);
    if (t >= T.callFailed) { const w = wobble(t - T.callFailed, 30, 7); shake = [.05 * w, .03 * w]; }
  } else {
    let target = null, press = 0, screen = 'in_call', txt = KEV;
    const tapA = T.airOff + .12;   // the second tap, airplane off
    if (t < T.callEnded) { target = scr(330, 915); txt = { ...KEV, timer: '48:02' }; }    // hovers over hang-up, never presses
    else if (t < T.her) { target = scr(240, 220); press = smooth(T.tap - .16, T.tap, t) * (1 - smooth(T.tap + .14, T.tap + .34, t)); screen = t < T.tap ? 'airplane_off' : 'airplane_on'; }
    else if (t < T.text) { target = t < tapA + .5 ? scr(240, 220) : null; press = smooth(tapA, tapA + .13, t) * (1 - smooth(tapA + .28, tapA + .48, t)); screen = t < tapA + .13 ? 'airplane_on' : t < T.forty ? 'airplane_off' : 'missed_calls'; txt = LATER; }
    else if (t < T.shell) { screen = 'chat'; txt = { ...LATER, chat: t < T.text + .5 ? KEV.chat : [...KEV.chat, ['SO SORRY!!\nTERRIBLE SIGNAL', 1]] }; }
    else { screen = 'chat'; txt = { ...KEV, clock: '12:52', chat: [...KEV.chat, ['SO SORRY!!\nTERRIBLE SIGNAL', 1], ...(t < T.shell + .3 ? [] : [['POOR THING!!\nCALL YOU\nNEXT WEEK', 0]])] }; }
    insPhone.setScreen(screen, txt);
    if (target) {
      const a = t - s.t0, come = easeOut(a / .5), hover = .02 * Math.sin(t * 7);
      thumb.visible = true; thumb.position.set(lerp(OUT[0], target[0] - TIP[0] * TS, come), lerp(OUT[1], target[1] - TIP[1] * TS, come) + hover, .12 - .08 * press);
    }
  }
  camera.position.set(INS[0] + shake[0], INS[1] + shake[1], INS[2] + z); camera.lookAt(INS[0] + shake[0], INS[1] - .22 + shake[1], INS[2]);   // phone sits high, clear of the captions
}

// ---- captions: 1-3 words, censored ('|' = second line), [from, text, until]
const CAPS = [
  [0, 'ONE LAST THING', T.twenty - .05], [T.twenty, '20 F*CKING|MINUTES', T.rule1], [T.rule1, 'RULE ONE', T.callEnded], [T.callEnded, 'CALL ENDED', T.yourAunt],
  [T.fMinutes, 'F*CKING|MINUTES', T.rule2], [T.rule2, 'RULE TWO', T.her], [T.callFailed, 'CALL FAILED', T.failedMeans], [T.theWeather, 'THE WEATHER', T.nobody],
  [T.nobody, 'NOBODY CALLS', T.fYapping], [T.fYapping, 'F*CKING|YAPPING', T.but], [T.amateurs, 'AMATEURS', T.rule3], [T.rule3, 'RULE THREE', T.four],
  [T.four, 'FOUR MINUTES', T.airOff], [T.forty, '40 MISSED', T.text], [T.terrible, 'TERRIBLE|SIGNAL', T.look], [T.owes, 'OWES YOU', T.shake],
  [T.theClouds, 'THE CLOUDS', T.there], [T.noClouds, 'NO F*CKING|CLOUDS', T.shell], [T.nextWeek, 'NEXT WEEK', T.next2], [T.tunnel, 'TUNNEL', T.youre],
  [T.yourSignal, 'YOUR SIGNAL', Infinity],
];
const CAP_Y = 1500, capFns = [];
for (const [t0, text, t1] of CAPS) {
  const lines = text.split('|'), longest = Math.max(...lines.map((l) => l.length)), size = Math.min(150, Math.floor(930 / (longest * .66)));
  lines.forEach((l, i) => capFns.push(caption(l, { t0, t1, y: CAP_Y + (i - (lines.length - 1) / 2) * size * 1.08, size })));
}

function renderAt(t) {
  const { s, k } = shotAt(t);
  kevinAt(t);
  clockScr.material = clockFace(clockAt(t));
  if (s.kind === 'car') carCam(s.a, s.b, k);
  else if (s.kind === 'sky') { const e = smooth(0, 1, k); camera.position.set(5.6, 5.2, 1.6); camera.lookAt(8.5, 15 + e, -7); }
  else insertAt(t, s, k);
  camera.updateMatrixWorld();
  stage.render();
  for (const f of capFns) f(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
