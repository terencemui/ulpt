// Phone Prop (T06): a plain generic phone for a Grip, with screens a scene switches by name. No emoji, no real app branding.
//   const phone = hold(kevin.gripR, SETS.phone.makePhone('incoming', { caller: 'AUNTIE' }));   phone.setScreen('call_failed');
// Screen words: the optional second argument overrides SETS.phone.TEXT (caller, timer, missed, chat...); the phone keeps it for later
// setScreen calls, and setScreen(name, text) swaps it. Each distinct screen + text is painted once and shared.
// The screen is on the phone's -z face, so it faces the holder when the forearm points forwards (it faces him in every Grip).
// SETS.phone.SCREENS lists the names. make(scene) is the Set sheet's showcase (Kevin with it in hand, at his ear and at arm's length,
// plus a board of every screen); episodes call makePhone. Tested holds (the showcase below; tilt = the phone's rotation in degrees, at = its position, both in the Grip):
//   showing it to camera: armR [24, 8, 62], rotation [0, 180, 0].
//   arm's length, held up in front of his face, screen to him: armL [100, -24, 4], lean -8, head [-4, 0, 0], rotation [28, -50, 10], position [-.05, .37, .14].
//   at the ear, screen flat against the side of his head: armR [87, -15, 123], head [0, 0, -6], rotation [-57, 75, 163], position [-.42, -.09, -.06].
SETS.phone = {
  SCREENS: ['off', 'incoming', 'in_call', 'call_ended', 'call_failed', 'airplane_off', 'airplane_on', 'missed_calls', 'notification', 'chat'],
  // the default words; an episode overrides any of them per phone. chat: [text, mine] bubbles, top to bottom, '\n' for a second line
  TEXT: {
    caller: 'UNKNOWN', clock: '12:47', timer: '47:00', day: 'TUESDAY', missed: '40', missedRow: 'MISSED CALL', note: ['ONE MORE', 'THING...'],
    chat: [['ONE LAST THING', 0], ['HELLO??', 0], ['ARE YOU THERE', 0], ['NO SIGNAL', 1], ['CALL ME BACK', 0]],
  },
  SIZE: [.62, 1.18, .12],   // width, height, depth in world units (a fist is .82 wide)

  makePhone(screen = 'off', text = {}) {
    const P = SETS.phone, [w, h, d] = P.SIZE, g = new THREE.Group();
    add(g, block(w, h, d, { r: .08 }), '#2b2e36');
    add(g, block(.2, .2, .03, { r: .05 }), '#3d414b', -.15, .4, d / 2 + .01);   // camera bump on the back
    const scr = add(g, once('phone-glass', () => new THREE.PlaneGeometry(w - .07, h - .08)), P.screen(screen, text), 0, 0, -d / 2 - .006, 0, 180, 0);
    scr.castShadow = false;
    g.text = text;
    g.setScreen = (name, txt = g.text) => { g.text = txt; scr.material = P.screen(name, txt); return g; };
    return g;
  },

  // the material for one screen, painted once and shared by every phone
  screen(name, text = {}) {
    if (!SETS.phone.SCREENS.includes(name)) throw new Error(`phone: no screen '${name}'. Screens: ${SETS.phone.SCREENS.join(', ')}`);
    const T = { ...SETS.phone.TEXT, ...text };
    return once('phone-screen-' + name + JSON.stringify(T), () => new THREE.MeshBasicMaterial({ map: paint(480, 920, (c, W, H) => SETS.phone.draw(c, W, H, name, T)) }));
  },

  draw(c, W, H, name, T = SETS.phone.TEXT) {
    const font = (px, wt = 800) => `${wt} ${px}px "Helvetica Neue", Arial, sans-serif`;
    const text = (s, x, y, px, col = '#ffffff', wt, align = 'center') => { c.font = font(px, wt); c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
    const rr = (x, y, w, h, r, col) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); };
    const circle = (x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
    const bg = (a, b) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(0, 0, W, H); };
    const plane = (x, y, s, col) => {   // a simple airplane glyph, nose up
      c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath();
      c.moveTo(0, -1); c.quadraticCurveTo(.12, -.95, .12, -.6); c.lineTo(.12, -.2); c.lineTo(1, .25); c.lineTo(1, .42); c.lineTo(.12, .18); c.lineTo(.1, .62);
      c.lineTo(.36, .82); c.lineTo(.36, .95); c.lineTo(0, .86); c.lineTo(-.36, .95); c.lineTo(-.36, .82); c.lineTo(-.1, .62); c.lineTo(-.12, .18);
      c.lineTo(-1, .42); c.lineTo(-1, .25); c.lineTo(-.12, -.2); c.lineTo(-.12, -.6); c.quadraticCurveTo(-.12, -.95, 0, -1); c.fill(); c.restore();
    };
    const handset = (x, y, s, col, down = false) => {   // a chunky phone-handset glyph; down = hang up
      c.save(); c.translate(x, y + (down ? .22 * s : 0)); c.rotate(down ? 0 : -45 * D); c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = .4 * s;   // down (hang up): lying flat, ends down
      c.beginPath(); c.arc(0, 0, .62 * s, 205 * D, 335 * D); c.stroke();
      for (const k of [-1, 1]) { c.save(); c.rotate(k * 64 * D); rr(-.24 * s, -.86 * s, .48 * s, .36 * s, .12 * s, col); c.restore(); }
      c.restore();
    };
    const status = (airplane = false, col = '#ffffff') => {   // time, signal bars (or a plane), battery
      text(T.clock, 44, 40, 30, col, 700, 'left');
      if (airplane) plane(W - 140, 40, 15, col);
      else for (let i = 0; i < 4; i++) rr(W - 156 + i * 11, 50 - 8 - i * 5, 7, 8 + i * 5, 2, col);
      c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.roundRect(W - 96, 28, 50, 24, 6); c.stroke(); rr(W - 92, 32, 30, 16, 3, col);
    };
    const avatar = (y, r = 92, col = '#8a93a6') => { circle(W / 2, y, r, col); circle(W / 2, y - r * .22, r * .36, '#dfe4ee'); c.save(); c.beginPath(); c.arc(W / 2, y, r, 0, TAU); c.clip(); circle(W / 2, y + r * .82, r * .62, '#dfe4ee'); c.restore(); };
    const tiles = (y0) => { const cols = ['#ff8a4c', '#4ca6ff', '#5ccf7a', '#b07cff', '#ffcf4c', '#ff6b8a', '#4cd6c9', '#8a93a6']; for (let i = 0; i < 16; i++) rr(44 + (i % 4) * 102, y0 + Math.floor(i / 4) * 116, 82, 82, 22, cols[i % 8]); };

    switch (name) {
      case 'off': bg('#121318', '#1b1d24'); c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.moveTo(W * .55, 0); c.lineTo(W, 0); c.lineTo(W, H * .35); c.fill(); break;
      case 'incoming':
        bg('#2a3d66', '#141c30'); status();
        text('INCOMING CALL', W / 2, 150, 34, '#b9c6e4', 700); avatar(320); text(T.caller, W / 2, 480, 64);
        circle(130, 760, 70, '#ef4444'); handset(130, 760, 56, '#ffffff', true); circle(W - 130, 760, 70, '#22c55e'); handset(W - 130, 760, 56, '#ffffff');
        text('DECLINE', 130, 862, 26, '#ffffff', 700); text('ACCEPT', W - 130, 862, 26, '#ffffff', 700); break;
      case 'in_call': {
        bg('#1f3b3a', '#0f1c1f'); status(); avatar(230, 86, '#5f8a86'); text(T.caller, W / 2, 380, 58); text(T.timer, W / 2, 448, 44, '#a7d8cf', 700);
        [['MUTE', 110], ['KEYPAD', W / 2], ['SPEAKER', W - 110]].forEach(([s, x]) => { circle(x, 580, 52, '#33504e'); text(s, x, 660, 22, '#c9dcd8', 700); });
        circle(W / 2, 800, 70, '#ef4444'); handset(W / 2, 800, 56, '#ffffff', true); break; }
      case 'call_ended':
        bg('#2b2f3a', '#16181f'); status(); avatar(250, 80, '#6b7280'); text(T.caller, W / 2, 380, 50, '#d1d5db');
        rr(40, 470, W - 80, 150, 30, '#ffffff'); text('CALL', W / 2, 515, 64, '#1d2230'); text('ENDED', W / 2, 578, 64, '#1d2230');
        text(T.timer, W / 2, 690, 54, '#9ca3af', 700); circle(W / 2, 810, 62, '#6b7280'); handset(W / 2, 810, 50, '#d1d5db', true); break;
      case 'call_failed':
        bg('#3a1d24', '#1a0e12'); status(); avatar(250, 80, '#7a5a62'); text(T.caller, W / 2, 380, 50, '#e5c7cd');
        rr(40, 470, W - 80, 150, 30, '#ef4444'); text('CALL', W / 2, 515, 64); text('FAILED', W / 2, 578, 64);
        text('NO SIGNAL', W / 2, 690, 40, '#fca5a5', 700); rr(110, 770, W - 220, 84, 42, '#4b2a31'); text('TRY AGAIN', W / 2, 812, 32, '#ffffff', 700); break;
      case 'airplane_off': case 'airplane_on': {
        const on = name === 'airplane_on';
        bg('#3a4152', '#1f2430'); status(on);
        rr(36, 110, W - 72, 300, 44, on ? '#ff9f1c' : '#59627a'); circle(W / 2, 220, 82, on ? '#ffffff' : '#7a849c'); plane(W / 2, 220, 52, on ? '#ff9f1c' : '#ffffff');
        text('AIRPLANE MODE', W / 2, 340, 38, '#ffffff'); text(on ? 'ON' : 'OFF', W / 2, 382, 30, on ? '#ffffff' : '#c3cad8', 800);
        const small = [['WI-FI', '#4ca6ff'], ['DATA', '#5ccf7a'], ['LIGHT', '#59627a'], ['SOUND', '#59627a']];
        small.forEach(([s, col], i) => { const x = 36 + (i % 2) * ((W - 88) / 2 + 16), y = 440 + Math.floor(i / 2) * 200; rr(x, y, (W - 88) / 2, 180, 36, on && i < 2 ? '#59627a' : col); text(s, x + (W - 88) / 4, y + 90, 32, '#ffffff', 800); });
        break; }
      case 'missed_calls':
        bg('#4a5a88', '#1f2740'); status(); text(T.clock, W / 2, 165, 120, '#ffffff', 300); text(T.day, W / 2, 250, 30, '#d7def0', 700);
        rr(28, 300, W - 56, 170, 30, '#ef4444'); text(T.missed, W / 2, 365, 84); text('MISSED CALLS', W / 2, 430, 36, '#ffffff', 800);
        for (let i = 0; i < 4; i++) rr(28, 495 + i * 104, W - 56, 92, 26, `rgba(255,255,255,${.92 - i * .14})`);
        for (let i = 0; i < 4; i++) { text(T.missedRow, 56, 541 + i * 104, 32, '#1d2230', 800, 'left'); text(['NOW', '1M', '2M', '3M'][i], W - 56, 541 + i * 104, 24, '#6b7280', 700, 'right'); } break;
      case 'notification':
        bg('#6fa8dc', '#3c6e9e'); status(); tiles(330);
        c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(28, 92, W - 56, 196, 30); c.fill();
        rr(24, 84, W - 48, 196, 30, '#ffffff'); rr(52, 112, 44, 44, 12, '#22c55e'); text('MESSAGE', 112, 134, 26, '#6b7280', 700, 'left'); text('NOW', W - 52, 134, 24, '#9ca3af', 700, 'right');
        text(T.note[0], 52, 196, 48, '#1d2230', 800, 'left'); text(T.note[1] || '', 52, 248, 48, '#1d2230', 800, 'left'); break;
      case 'chat': {
        bg('#f3f4f6', '#e5e7eb'); rr(0, 0, W, 170, 0, '#ffffff'); status(false, '#1d2230'); circle(80, 118, 34, '#8a93a6'); text(T.caller, 132, 118, 36, '#1d2230', 800, 'left');
        // one bubble per [text, mine]; '\n' splits a bubble into lines. Returns the y under it
        const bubble = (y, s, mine) => {
          const lines = s.split('\n'); c.font = font(36); const bw = Math.max(...lines.map((l) => c.measureText(l).width)) + 56, bh = 78 + (lines.length - 1) * 46, x = mine ? W - 28 - bw : 28;
          rr(x, y, bw, bh, 39, mine ? '#3b82f6' : '#ffffff'); lines.forEach((l, i) => text(l, x + bw / 2, y + 40 + i * 46, 36, mine ? '#ffffff' : '#1d2230'));
          return y + bh + 22;
        };
        T.chat.reduce((y, [s, mine]) => bubble(y, s, mine), 210);
        rr(28, H - 110, W - 56, 76, 38, '#ffffff'); text('Message', 64, H - 72, 30, '#9ca3af', 500, 'left'); break; }
    }
  },

  // ---- Set sheet showcase: three Kevins with the phone (in hand showing it, at arm's length, at his ear) in front, the sheet's
  // Kevin and Daniel behind them, and up behind everyone a board of every screen, which the sheet's close-up ends on
  make(scene) {
    const P = SETS.phone, LIFT = 4.6;   // the board's grid sits above everyone's heads
    const showcase = [
      { x: -4.6, screen: 'incoming', grip: 'gripR', pose: { armR: [24, 8, 62], face: 'smug' }, tilt: [0, 180, 0] },                         // screen turned to us
      { x: 0, screen: 'call_failed', grip: 'gripL', pose: { armL: [100, -24, 4], lean: -8, head: [-4, 0, 0], face: 'squint' }, tilt: [28, -50, 10], at: [-.05, .37, .14] },   // up in front of his face, screen to him
      { x: 4.6, screen: 'call_ended', grip: 'gripR', pose: { armR: [87, -15, 123], head: [0, 0, -6], face: 'frozen' }, tilt: [-57, 75, 163], at: [-.42, -.09, -.06] },   // flat against his ear
    ];
    for (const s of showcase) {
      const K = makeKevin(); scene.add(K.root);
      const phone = hold(K[s.grip], P.makePhone(s.screen)); if (s.tilt) phone.rotation.set(...s.tilt.map((a) => a * D)); if (s.at) phone.position.set(...s.at);
      pose(K, { ...POSES.stand(0), ...s.pose, x: s.x, z: 1 });
    }
    const board = group(scene, 0, LIFT, -7), gx = .95, gy = 1.62;
    add(board, block(3.3, 6.7, .2, { r: .1 }), '#ffffff', 0, 3.0, -.2);   // four rows of three
    for (const x of [-1.2, 1.2]) add(board, block(.22, 1.4 + LIFT, .22, { r: .06 }), '#d6d0c4', x, (1.4 - LIFT) / 2, -.2);
    P.SCREENS.forEach((name, i) => {
      const ph = P.makePhone(name); ph.rotation.y = Math.PI;   // screen to the front
      ph.position.set((i % 3 - 1) * gx, 5.55 - Math.floor(i / 3) * gy, 0); board.add(ph);
      const label = add(board, once('phone-label-geo', () => new THREE.PlaneGeometry(.9, .2)), once('phone-label-' + name, () => new THREE.MeshBasicMaterial({ map: paint(360, 80, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.font = '800 34px "Helvetica Neue", Arial, sans-serif'; c.fillStyle = '#1d2230'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name.toUpperCase().replace('_', ' '), W / 2, H / 2); }) })), ph.position.x, ph.position.y - .72, -.08);
      label.castShadow = false;
    });
  },
  prop: true,
  cast: [[-2.3, -3], [2.3, -3]],
  orbit: { look: [0, 5, -2], dist: 25, y: 7, arc: 40 },
  shot: { pos: [0, 7.6, 2.2], look: [0, 7.6, -7] },
};
