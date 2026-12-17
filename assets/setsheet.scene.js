// Set sheet: one Set or Prop (SPEC.set, registered by assets/sets/<name>.js) with Kevin and Daniel in it for scale.
// A slow orbit until ORBIT s, then the episode framing (9:16) to the end. Sheet length = 4.4 + the spec's hold
const SET = SETS[SPEC.set];
if (!SET) throw new Error(`Set sheet: no SETS.${SPEC.set}; add assets/sets/${SPEC.set}.js`);
const stage = makeStage(SET.stage), { scene, camera } = stage;
if (SET.prop) add(scene, shaded(new THREE.CircleGeometry(30, 48)), '#eee6d6', 0, 0, 0, -90).castShadow = false;
SET.make(scene);
const kevin = makeKevin(), daniel = makeDaniel(); scene.add(kevin.root, daniel.root);
const CAST = [{ K: kevin, face: 'deadpan', s: 0 }, { K: daniel, face: 'smirk', s: 1.7 }], spots = SET.cast || [[-3, 0], [3, 0]];
const O = { look: [0, 2.6, 0], dist: 16, y: 4.6, arc: SET.prop ? 180 : 28, ...SET.orbit }, shot = { pos: [0, 4.6, 17], look: [0, 3.4, 0], ...SET.shot };
const ORBIT = 6;
const title = caption(SPEC.set.toUpperCase(), { t0: 0, t1: ORBIT, y: 1760, size: 84 });

function renderAt(t) {
  CAST.forEach((c, i) => pose(c.K, { ...POSES.stand(t, c.s), x: spots[i][0], z: spots[i][1], face: c.face }));
  if (t < ORBIT) {
    const a = lerp(-O.arc, O.arc, smooth(0, ORBIT, t)) * D;
    camera.position.set(O.look[0] + O.dist * Math.sin(a), O.y, O.look[2] + O.dist * Math.cos(a)); camera.lookAt(...O.look);
  } else { camera.position.set(...shot.pos); camera.lookAt(...shot.look); }
  SET.sheet?.(t, { kevin, daniel, camera });   // optional: a Set re-poses the cast or moves the camera for its own sheet
  camera.updateMatrixWorld(); stage.render(); title(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
