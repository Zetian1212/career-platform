// First-visit case: spot the killer to enter the site. Built from prototypes/killer-gate-PROTOTYPE.html.
// Solving or skipping is remembered in localStorage, so visitors see it once. Without JavaScript the site shows normally.
(function () {
  var KEY = 'case-closed';
  var root = document.documentElement;

// ---- Sprite: 16x24, letters map to a per-suspect palette ----
const BODY = [
  '......HHHH......',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HSSSSSSH....',
  '....SSESSESS....',
  '....SSSSSSSS....',
  '.....SSMMSS.....',
  '......SSSS......',
  '....CCCWWCCC....',
  '...CCCCWWCCCC...',
  '..CCCCCWWCCCCC..',
  '..CCDCCCCCCDCC..',
  '..CCDCCCCCCDCC..',
  '..SSDCCCCCCDSS..',
  '..SS.CCCCCC.SS..',
  '....CCCCCCCC....',
  '....PPPPPPPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '...BBBB..BBBB...',
  '...BBBB..BBBB...',
];
// Overlays: [x, y, color]. Subtle on purpose: two or three pixels.
// Weapon shapes, relative to their own top-left corner. Warm, slightly dull steel so they sit in the scene.
const STEEL = '#c9ced4', SHINE = '#f4f6f8', EDGE = '#8a9098', GUARD = '#6f6a62', HANDLE = '#1c1410', RIVET = '#c9a24a', BLOOD = '#9e1414';
const WOOD = '#6b3e1f', WOOD_D = '#4a2a14';
// Small knife held point-down in a fist: the hand covers the handle, so you see the guard, the blade and a bloody tip.
const KNIFE_HELD = [
  [0,0,HANDLE],[1,0,HANDLE],[0,1,HANDLE],[1,1,RIVET],
  [-1,2,GUARD],[0,2,GUARD],[1,2,GUARD],[2,2,GUARD],
  [0,3,SHINE],[1,3,STEEL],
  [0,4,STEEL],[1,4,EDGE],
  [0,5,BLOOD],
];
// Revolver held pointing straight down beside the leg, arm relaxed: grip butt behind the wrist,
// cylinder bulge under the fist, barrel along the leg. Coordinates are in the sprite's own space.
const GM = '#7b8390', GM_HI = '#dde2e9', GM_D = '#4d535d';  // lighter steel
const G = GM, GH = GM_HI, GD = GM_D, W = WOOD, WD = WOOD_D;
const REVOLVER_R = [
  [13,12,W],[14,12,WD],                                  // grip butt behind the wrist
  [12,15,GH],[13,15,G],[12,16,G],[13,16,GD],             // cylinder
  [14,15,GD],                                            // trigger guard
  [12,17,GH],[12,18,G],[12,19,G],[13,19,G],              // barrel + front sight
  [12,20,GD],                                            // muzzle
];
const REVOLVER_L = REVOLVER_R.map(([x, y, c]) => [15 - x, y, c]);  // mirrored for the left hand
// Each spot: shape, offset from the sprite, whether the body is drawn over it, and where the glint sits.
const HINTS = {
  blood: { spots: [{ shape: [[12,13,'#8b0f0f'],[13,14,'#a31212']], at: [0,0], behind: false, drip: true }] },
  knife: { spots: [
    { shape: KNIFE_HELD, at: [12,13], behind: true, glint: [0,3] },  // in the right hand
    { shape: KNIFE_HELD, at: [2,13],  behind: true, glint: [0,3] },  // in the left hand
  ] },
  gun: { spots: [
    { shape: REVOLVER_R, at: [0,0], behind: false, glint: [12,17], smoke: [14,20] },  // right hand
    { shape: REVOLVER_L, at: [0,0], behind: false, glint: [3,17],  smoke: [1,20] },   // left hand
  ] },
};
// Red herrings so "anything red" isn't the answer.
const DECOYS = {
  tie:  [[7,9,'#c0392b'],[8,9,'#c0392b'],[7,10,'#a93226'],[8,10,'#a93226']],
  rose: [[3,9,'#e74c3c'],[3,10,'#2e7d32']],
  wine: [[13,12,'#6d1b3b'],[13,11,'#e8e8f0']],
};

const SCENES = {
  lineup: {
    title: 'Police lineup', sub: 'Three suspects. One of them did it. Look closely, then click the killer to get in.',
    hint: 'blood', decoy: 'tie',
    suspects: [
      { name: 'The Accountant', H:'#3b2a1a', S:'#f1c27d', C:'#4a5a7a', D:'#36425c', P:'#2b2b38', B:'#111', W:'#ddd' },
      { name: 'The Chef',       H:'#111',    S:'#c68642', C:'#e8e4da', D:'#c9c3b5', P:'#3a3a48', B:'#222', W:'#fff' },
      { name: 'The Banker',     H:'#a0522d', S:'#ffdbac', C:'#2f4f3f', D:'#213a2e', P:'#1e1e26', B:'#0b0b0b', W:'#eee' },
    ],
  },
  dinner: {
    title: 'Murder at dinner', sub: 'The host is gone. Three guests stayed for dessert. Click the one who did it.',
    hint: 'knife', decoy: 'wine',
    suspects: [
      { name: 'The Heiress',  H:'#e6c35c', S:'#ffdbac', C:'#6a2c70', D:'#4e1f53', P:'#2a1630', B:'#111', W:'#f5e6ff' },
      { name: 'The Butler',   H:'#555',    S:'#f1c27d', C:'#1b1b22', D:'#0f0f14', P:'#1b1b22', B:'#000', W:'#fff' },
      { name: 'The Gardener', H:'#6b3e1f', S:'#8d5524', C:'#4f7a3a', D:'#3b5c2b', P:'#5a4a2e', B:'#2a1d10', W:'#c9e3a8' },
    ],
  },
  street: {
    title: 'Last call', sub: 'Shots near the docks at 2 a.m. Three people under the streetlight. Click the shooter.',
    hint: 'gun', decoy: 'rose',
    suspects: [
      { name: 'The Sailor',   H:'#222',    S:'#c68642', C:'#2b3f66', D:'#1f2e4d', P:'#22263a', B:'#111', W:'#eee' },
      { name: 'The Singer',   H:'#b03a2e', S:'#ffdbac', C:'#7a1f3d', D:'#5a172d', P:'#2a1020', B:'#111', W:'#f7d6e0' },
      { name: 'The Detective',H:'#4a3424', S:'#f1c27d', C:'#8a7350', D:'#6b5a3d', P:'#3a3328', B:'#1a140e', W:'#e8dcc0' },
    ],
  },
};

const SLOTS = [24, 68, 112];   // left edge of each suspect, in scenery pixels (160x100 scene)
const FLOOR_Y = 70;            // feet line (sprite space; suspects are drawn 1.5x the scenery scale)
const BG = 2, FG = 3;          // canvas px per scenery pixel / per character pixel

const randomScene = () => { const k = Object.keys(SCENES); return k[Math.floor(Math.random() * k.length)]; };
let state = { variant: randomScene(), killer: 0, decoyOn: 1, misses: 0, solved: false, reveal: false };
let open = false, gate, lastFocus;
let cv, ctx;
const px = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };

function shuffle() {
  state.killer = Math.floor(Math.random() * 3);
  state.decoyOn = (state.killer + 1 + Math.floor(Math.random() * 2)) % 3; // decoy always on an innocent
  state.spot = Math.floor(Math.random() * 3);
  state.misses = 0; state.solved = false; state.reveal = false;
}

function drawBackground(v, t) {
  if (v === 'lineup') {
    px(0, 0, 160, 100, '#000'); px(0, 0, 160, 68, '#cfc8b4');
    for (let y = 10; y < 68; y += 8) { px(0, y, 160, 1, '#8f8874'); }
    for (let y = 10; y < 68; y += 8) px(2, y - 3, 4, 2, '#8f8874'); // height ticks
    px(0, 68, 160, 32, '#4a463d'); px(0, 68, 160, 1, '#24221e'); for (let x = 0; x < 160; x += 20) px(x, 69, 1, 31, '#413d35');
    SLOTS.forEach((x, i) => { px(x + 4, 80, 8, 6, '#111'); for (let k = 0; k <= i; k++) px(x + 5 + k * 2, 82, 1, 2, '#eee'); }); // tally-mark placards
    if (Math.floor(t / 900) % 7 === 0) px(0, 0, 160, 68, 'rgba(255,255,255,.06)'); // fluorescent flicker
  } else if (v === 'dinner') {
    px(0, 0, 160, 100, '#3b1d24');
    for (let x = 0; x < 160; x += 10) for (let y = 0; y < 60; y += 10) px(x + 4, y + 4, 2, 2, '#4f2a32');
    px(0, 58, 160, 2, '#c9a24a');
    px(64, 6, 32, 20, '#1b0f12'); px(66, 8, 28, 16, '#5c3b6b'); px(76, 12, 8, 8, '#e0c07a'); // portrait
    [ [18, 30], [142, 30] ].forEach(([x, y]) => {
      px(x, y, 2, 8, '#efe6cf');
      const f = Math.sin(t / 120 + x) > 0 ? '#ffd36b' : '#ff9e3d'; px(x, y - 3, 2, 3, f);
      ctx.fillStyle = 'rgba(255,200,100,.08)'; ctx.beginPath(); ctx.arc(x + 1, y - 2, 14, 0, 7); ctx.fill();
    });
    px(0, 64, 160, 4, '#2a1418');                                           // skirting board
    px(0, 68, 160, 32, '#5a3a24');                                          // wooden floor
    for (let y = 68; y < 100; y += 5) { px(0, y, 160, 1, '#4a2f1c'); for (let x = (y % 10 ? 7 : 23); x < 160; x += 32) px(x, y, 1, 5, '#4a2f1c'); }
    ctx.fillStyle = 'rgba(255,190,110,.06)'; ctx.fillRect(0, 68, 160, 32);  // candlelight on the boards
  } else {
    px(0, 0, 160, 100, '#0a0f24');
    for (let i = 0; i < 40; i++) { const sx = (i * 37) % 160, sy = (i * 23) % 40; if ((i + Math.floor(t / 500)) % 9) px(sx, sy, 1, 1, '#c9d3ff'); }
    px(0, 40, 160, 28, '#2a1f2a');
    for (let y = 42; y < 68; y += 4) for (let x = (y % 8 ? 0 : 4); x < 160; x += 8) px(x, y, 7, 3, '#3a2a33');
    px(150, 10, 2, 60, '#222'); px(140, 8, 14, 3, '#333');
    ctx.fillStyle = 'rgba(255,230,140,.12)'; ctx.beginPath(); ctx.moveTo(140, 11); ctx.lineTo(50, 84); ctx.lineTo(160, 84); ctx.fill();
    px(0, 68, 160, 14, '#34343c'); for (let x = 0; x < 160; x += 12) px(x, 68, 1, 14, '#2a2a31');   // sidewalk
    px(0, 82, 160, 2, '#4a4a52'); px(0, 84, 160, 16, '#15151c');                                      // curb + road
    for (let x = 0; x < 160; x += 16) px(x + 2, 92, 8, 1, '#262632');
  }
}

function drawSuspect(s, x, i, t, scene) {
  x = 0;  // drawn in its own transform, see frame()
  const bob = Math.floor((t / 500 + i * 0.7) % 2);       // idle breathing
  const blink = (Math.floor(t / 100) + i * 13) % 40 === 0;
  const y = FLOOR_Y - 24 + 2 - bob;
  const hint = HINTS[scene.hint].spots, spot = i === state.killer ? hint[state.spot % hint.length] : null;
  const fy = FLOOR_Y - 24 + 2;  // floor items don't bob with the body
  const drawSpot = () => {
    const onFloor = spot.at[1] >= 20, oy = onFloor ? fy : y;
    if (onFloor) {  // a soft shadow so the item rests on the floor instead of floating
      const w = Math.max(...spot.shape.map(p => p[0])) + 1, h = Math.max(...spot.shape.map(p => p[1])) + 1;
      px(x + spot.at[0], oy + spot.at[1] + h, w, 1, 'rgba(0,0,0,.35)');
    }
    spot.shape.forEach(([ox, oy2, c]) => px(x + spot.at[0] + ox, oy + spot.at[1] + oy2, 1, 1, c));
    if (spot.smoke) {  // four puffs rising from the muzzle, growing and fading as they drift up
      for (let k = 0; k < 4; k++) {
        const ph = ((t / 1600) + k / 4) % 1, size = 1 + Math.floor(ph * 3);
        const sx = x + spot.smoke[0] + Math.round(Math.sin(ph * 5 + k) * 1.5) - Math.floor(size / 2);
        const sy = oy + spot.smoke[1] - Math.round(ph * 12);
        ctx.fillStyle = `rgba(228,228,236,${(0.85 * (1 - ph)).toFixed(2)})`;
        ctx.fillRect(sx, sy, size, size);
      }
    }
    if (spot.drip) {  // a drop falls from the cuff to a small pool by the right shoe, over and over
      const p = (t % 1100) / 1100, top = y + 15, floor = fy + 23;
      const dy = top + p * p * (floor - top);
      px(x + 13, Math.floor(dy), 1, 2, '#b01414');
      px(x + 12, fy + 24, 4, 1, '#7a0c0c'); px(x + 13, fy + 24, 2, 1, '#9e1414');
      if (p > .9) { px(x + 12, fy + 23, 1, 1, '#b01414'); px(x + 15, fy + 23, 1, 1, '#b01414'); }  // splash
    }
    if (spot.glint && (t % 3200) < 180) {  // a brief glint every few seconds
      const gx = x + spot.at[0] + spot.glint[0], gy = oy + spot.at[1] + spot.glint[1];
      px(gx, gy - 1, 1, 1, '#fffbe0'); px(gx - 1, gy, 1, 1, '#fffbe0'); px(gx + 1, gy, 1, 1, '#fffbe0');
    }
  };
  px(x + 2, fy + 24, 12, 1, 'rgba(0,0,0,.28)');  // feet shadow
  if (spot && spot.behind) drawSpot();
  BODY.forEach((row, ry) => [...row].forEach((ch, rx) => {
    if (ch === '.') return;
    let c = { M: '#7a3b2e', E: blink ? s.S : '#1a1a1a' }[ch] || s[ch];
    px(x + rx, y + ry, 1, 1, c);
  }));
  if (spot && !spot.behind) drawSpot();
  if (i === state.decoyOn) DECOYS[scene.decoy].forEach(([ox, oy, c]) => px(x + ox, y + oy, 1, 1, c));
  if (state.reveal && i === state.killer) { ctx.strokeStyle = '#ff5c5c'; ctx.lineWidth = 1; ctx.strokeRect(x - 1.5, y - 1.5, 19, 27); }
}

function frame(t) {
  const scene = SCENES[state.variant];
  ctx.setTransform(BG, 0, 0, BG, 0, 0);
  drawBackground(state.variant, t);
  scene.suspects.forEach((s, i) => {
    // sprite pixel (0,0) of a resting suspect; feet (sprite row 23) end on scenery row 71
    ctx.setTransform(FG, 0, 0, FG, SLOTS[i] * BG, 72 * BG - 24 * FG - (FLOOR_Y - 22) * FG);
    drawSuspect(s, SLOTS[i], i, t, scene);
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (open) requestAnimationFrame(frame);
}


function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }

function close() {
  remember();
  open = false;
  root.classList.remove('gate-pending', 'gate-open');
  if (gate) { gate.remove(); gate = null; }
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function accuse(i) {
  if (state.solved) return;
  const scene = SCENES[state.variant], msg = gate.querySelector('.gate-msg');
  if (i === state.killer) {
    state.solved = true;
    const clue = { blood: 'the blood on the cuff', gun: 'the smoking gun', knife: 'the knife in their hand' }[scene.hint];
    msg.innerHTML = '<span class="good">Case closed.</span> It was ' + scene.suspects[i].name + '. You spotted ' + clue + '.';
  } else {
    state.misses++;
    if (state.misses < 2) {
      msg.innerHTML = '<span class="bad">' + scene.suspects[i].name + ' has an alibi.</span> Look for something small that shouldn\'t be there. One more guess.';
      return;
    }
    state.reveal = true; state.solved = true;
    msg.innerHTML = '<span class="bad">Wrong again.</span> It was ' + scene.suspects[state.killer].name + ' (circled). Come in anyway.';
  }
  remember();
  const enter = document.createElement('button');
  enter.type = 'button'; enter.className = 'btn btn-primary gate-enter'; enter.textContent = 'Enter the site';
  enter.onclick = close;
  msg.appendChild(document.createElement('br')); msg.appendChild(enter);
  enter.focus();
}

function show() {
  if (gate) return;
  lastFocus = document.activeElement;
  shuffle();
  const scene = SCENES[state.variant];
  gate = document.createElement('div');
  gate.id = 'case-gate'; gate.className = 'gate';
  gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-modal', 'true'); gate.setAttribute('aria-labelledby', 'gate-title');
  gate.innerHTML =
    '<div class="gate-inner">' +
      '<h1 id="gate-title"></h1><p class="gate-sub"></p>' +
      '<p class="gate-skip">Just here for the resume? <button type="button" class="btn btn-primary">Skip the case</button></p>' +
      '<div class="gate-stage"><canvas width="320" height="200" aria-hidden="true"></canvas></div>' +
      '<div class="gate-msg" aria-live="polite"></div>' +
    '</div>';
  gate.querySelector('h1').textContent = scene.title;
  gate.querySelector('.gate-sub').textContent = scene.sub;
  gate.querySelector('.gate-skip button').onclick = close;
  const stage = gate.querySelector('.gate-stage');
  scene.suspects.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'suspect';
    b.setAttribute('aria-label', 'Accuse ' + s.name);
    Object.assign(b.style, { left: ((SLOTS[i] - 4) / 160 * 100) + '%', top: '34%', width: (32 / 160 * 100) + '%', height: '39%' });
    const label = document.createElement('span'); label.className = 'label'; label.textContent = s.name;
    b.appendChild(label);
    b.onclick = () => accuse(i);
    stage.appendChild(b);
  });
  document.body.appendChild(gate);
  cv = gate.querySelector('canvas'); ctx = cv.getContext('2d');
  root.classList.add('gate-open'); root.classList.remove('gate-pending');
  open = true; requestAnimationFrame(frame);
  stage.querySelector('.suspect').focus({ preventScroll: true });
}

document.addEventListener('keydown', e => {
  if (!gate) return;
  if (e.key === 'Escape') close();
  if (e.key === 'Tab') {  // keep focus inside the case
    const f = gate.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

function start() {
  const replay = document.getElementById('replay-case');
  if (replay) { replay.hidden = false; replay.onclick = show; }
  let solved = null;
  try { solved = localStorage.getItem(KEY); } catch (e) { solved = '1'; }
  if (!solved) show(); else root.classList.remove('gate-pending');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
