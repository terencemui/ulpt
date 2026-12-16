// Character sheet: Kevin and Daniel turn around and run through their faces.
const stage = makeStage({ sky: '#bfe3ff' }), { scene, camera } = stage;
const ground = add(scene, shaded(new THREE.CircleGeometry(30, 48)), '#eee6d6', 0, 0, 0, -90); ground.castShadow = false;
const kevin = makeKevin(), daniel = makeDaniel(); scene.add(kevin.root, daniel.root);
const CAST = [{ K: kevin, x: -2.2, faces: ['deadpan', 'smug', 'panicked', 'frozen'], s: 0 }, { K: daniel, x: 2.0, faces: ['smirk', 'smirk', 'smirk', 'smirk'], s: 1.7 }];
const CLOSE = { t0: 5.8, each: 1.2 };   // profile close-ups: Kevin, then Daniel (sheet length = t0 + 2 * each)
const names = [caption('KEVIN', { t0: 0, t1: CLOSE.t0, x: 300, y: 1500, size: 84 }), caption('DANIEL', { t0: 0, t1: CLOSE.t0, x: 770, y: 1500, size: 84 })];
const yawAt = (t) => track(t, [[0, 0], [2.4, 0], [2.7, 35], [3.0, 35], [3.3, 90], [3.6, 90], [3.95, 180], [4.4, 180], [4.8, 325], [CLOSE.t0, 325]]);
// ---- views added for the face-edge check: a 3/4 hold (above), then a profile close-up of each head
function CLOSE_cam(t) {
  const i = t < CLOSE.t0 ? -1 : t < CLOSE.t0 + CLOSE.each ? 0 : 1;
  if (i < 0) { camera.position.set(0, 3.8, 15); camera.lookAt(0, 2.6, 0); }
  else { const x = CAST[i].x; camera.position.set(x, 4.6, 4.8); camera.lookAt(x, 4.25, 0); }
  camera.updateMatrixWorld(); return i;
}
// ---- end of face-edge views

function renderAt(t) {
  const step = Math.min(3, Math.floor(t / .6)), close = CLOSE_cam(t);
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
