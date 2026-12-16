// Character sheet: Kevin and Daniel turn around and run through their faces.
const stage = makeStage({ sky: '#bfe3ff' }), { scene, camera } = stage;
const ground = add(scene, shaded(new THREE.CircleGeometry(30, 48)), '#eee6d6', 0, 0, 0, -90); ground.castShadow = false;
const kevin = makeKevin(), daniel = makeDaniel(); scene.add(kevin.root, daniel.root);
const CAST = [{ K: kevin, x: -2.2, faces: ['deadpan', 'smug', 'panicked', 'frozen'], s: 0 }, { K: daniel, x: 2.0, faces: ['smirk', 'smirk', 'smirk', 'smirk'], s: 1.7 }];
camera.position.set(0, 3.8, 15); camera.lookAt(0, 2.6, 0); camera.updateMatrixWorld();
const names = [caption('KEVIN', { t0: 0, x: 300, y: 1500, size: 84 }), caption('DANIEL', { t0: 0, x: 770, y: 1500, size: 84 })];
const yawAt = (t) => track(t, [[0, 0], [2.4, 0], [2.7, 35], [3.0, 35], [3.3, 90], [3.6, 90], [3.95, 180], [4.4, 180]]);

// ---- Grips: from 4.4 s each Rig holds a test block (white tip = the item's +y) in each Grip, pointing (looping), then jogging (travelling)
const GRIP_T = 4.4;
const testBlock = (color) => { const g = new THREE.Group(); add(g, block(.32, .9, .32, { r: .06 }), color); add(g, block(.34, .2, .34, { r: .06 }), '#ffffff', 0, .5, 0); return g; };
const GRIP_BLOCKS = CAST.map(() => [testBlock('#ff8a1f'), testBlock('#7a4dff')]);
function gripsAt(t) {
  const k = t - GRIP_T;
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
  const step = Math.min(3, Math.floor(t / .6));
  for (const c of CAST) {
    const p = POSES.stand(t, c.s);
    if (c.K === daniel) p.armR = [10, 8, 80];                     // shaker up in front of him
    pose(c.K, { ...p, x: c.x, yaw: c.x < 0 ? yawAt(t) : -yawAt(t), face: c.faces[step] });
  }
  stage.render(); names.forEach((f) => f(t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
