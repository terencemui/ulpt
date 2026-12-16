// Character sheet: Kevin and Daniel turn around and run through their faces.
const stage = makeStage({ sky: '#bfe3ff' }), { scene, camera } = stage;
const ground = add(scene, shaded(new THREE.CircleGeometry(30, 48)), '#eee6d6', 0, 0, 0, -90); ground.castShadow = false;
const kevin = makeKevin(), daniel = makeDaniel(); scene.add(kevin.root, daniel.root);
// every series face: 0.4 s each from the front, then the last two again in the 3/4 hold (see faceStep)
const CAST = [{ K: kevin, x: -2.2, faces: ['deadpan', 'smug', 'panicked', 'frozen', 'angry', 'squint'], s: 0 }, { K: daniel, x: 2.0, faces: ['smirk', 'annoyed', 'smirk', 'annoyed', 'smirk', 'annoyed'], s: 1.7 }];
const faceStep = (t) => t >= 4.8 && t < 5.3 ? 4 : Math.min(5, Math.floor(t / .4));
const CLOSE = { t0: 5.8, each: 1.2 };   // profile close-ups: Kevin, then Daniel. then the Grips segment (3.2 s). Sheet length = 4.4 + the spec's hold
const names = [caption('KEVIN', { t0: 0, t1: CLOSE.t0, x: 300, y: 1500, size: 84 }), caption('DANIEL', { t0: 0, t1: CLOSE.t0, x: 770, y: 1500, size: 84 })];
const yawAt = (t) => track(t, [[0, 0], [2.4, 0], [2.7, 35], [3.0, 35], [3.3, 90], [3.6, 90], [3.95, 180], [4.4, 180], [4.8, 325], [CLOSE.t0, 325]]);
// after the turnaround: a 3/4 hold (yawAt), then a profile close-up of each head. Returns the close-up's CAST index, or -1
function placeCamera(t) {
  const i = t < CLOSE.t0 ? -1 : t < CLOSE.t0 + CLOSE.each ? 0 : 1;
  if (i < 0) { camera.position.set(0, 3.8, 15); camera.lookAt(0, 2.6, 0); }
  else { const x = CAST[i].x; camera.position.set(x, 4.6, 4.8); camera.lookAt(x, 4.25, 0); }
  camera.updateMatrixWorld(); return i;
}

// ---- Grips: from 8.2 s each Rig holds a test block (white tip = the item's +y) in each Grip, pointing (looping), then jogging (travelling)
const GRIP_T = CLOSE.t0 + 2 * CLOSE.each;   // after the profile close-ups
const testBlock = (color) => { const g = new THREE.Group(); add(g, block(.32, .9, .32, { r: .06 }), color); add(g, block(.34, .2, .34, { r: .06 }), '#ffffff', 0, .5, 0); return g; };
const GRIP_BLOCKS = CAST.map(() => [testBlock('#ff8a1f'), testBlock('#7a4dff')]);
function gripsAt(t) {
  const k = t - GRIP_T;
  camera.position.set(0, 3.8, 15); camera.lookAt(0, 2.6, 0); camera.updateMatrixWorld();
  CAST.forEach((c, i) => {
    hold(c.K.gripL, GRIP_BLOCKS[i][0]); hold(c.K.gripR, GRIP_BLOCKS[i][1]);
    const p = k < 1.6 ? POSES.point(t, c.s) : POSES.run(t * 11 + c.s);
    const z = k < 1.6 ? 0 : .8 * Math.sin((k - 1.6) * 2.1);   // jog towards the camera and back
    pose(c.K, { ...p, x: c.x, z, yaw: 0, face: c.faces[0] });
  });
  stage.render(); names.forEach((f) => f(t));
}

function renderAt(t) {
  if (t >= GRIP_T) return gripsAt(t);
  hold(daniel.gripL, null); hold(daniel.gripR, daniel.shaker); hold(kevin.gripL, null); hold(kevin.gripR, null);
  const step = faceStep(t), close = placeCamera(t);
  for (const c of CAST) {
    const p = POSES.stand(t, c.s);
    if (c.K === daniel) p.armR = [10, 8, 80];                     // shaker up in front of him
    const yaw = close >= 0 ? 90 : yawAt(t);
    pose(c.K, { ...p, x: c.x, yaw: c.x < 0 ? yaw : -yaw, face: c.faces[step] });
  }
  stage.render(); names.forEach((f) => f(t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
