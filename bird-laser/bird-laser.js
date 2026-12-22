'use strict';

/* Page logic for the laser bird deterrent. All visible text stays in the HTML, so i18n.js can translate it. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- 3D stage ---------- */
  const stage = $('.bl-stage'), canvas = $('.bl-canvas'), modes = $('.bl-modes'), readout = $('.bl-readout'), hint = $('.bl-hint');
  const steps = $$('.bl-steps li'), out = name => $(`[data-out="${name}"]`);
  const deg = v => `${v < -.5 ? '−' : v >= .5 ? '+' : ''}${Math.abs(Math.round(v))}°`;
  let viewer = null, phase = '', firing = null;
  const onState = s => {
    out('pan').textContent = deg(s.pan); out('tilt').textContent = deg(s.tilt);
    if (s.laser !== firing) { firing = s.laser; out('on').hidden = !firing; out('off').hidden = firing; readout.classList.toggle('is-firing', firing); }
    if (s.phase !== phase) { phase = s.phase; steps.forEach(li => li.classList.toggle('is-now', li.dataset.phase === phase)); }
  };
  const setView = view => {
    if (!viewer) return;
    viewer.setMode(view);
    $$('button', modes).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    readout.hidden = view !== 'patrol';
    $('[data-hint="patrol"]').hidden = view !== 'patrol'; $('[data-hint="other"]').hidden = view === 'patrol';
  };
  // The poster stays if WebGL2 or the model are not available.
  canvas.hidden = false;
  BirdLaserViewer.create(canvas, { model: '../assets/models/bird-laser.bin?v=20261221a', labels: $$('.bl-labels span'), onState }).then(v => {
    viewer = v; stage.classList.add('is-live');
    modes.hidden = readout.hidden = hint.hidden = false;
  }).catch(error => { canvas.hidden = true; console.warn('3D model not available:', error.message); });
  modes.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) setView(b.dataset.view); });
  $$('[data-goto]').forEach(a => a.addEventListener('click', () => setView(a.dataset.goto)));

  /* ---------- How many pixels a pigeon gets ---------- */
  const PX = .30 * 6 / .00155;                                  // bird width × focal length / pixel size (m·mm / mm)
  const box = $('.bl-pixels'), pxCanvas = $('canvas', box), range = $('input', box), small = document.createElement('canvas');
  const pigeon = (c, k) => {                                    // drawn in a 160 × 100 frame; the bird is 100 wide
    c.setTransform(k, 0, 0, k, 0, 0);
    c.fillStyle = '#E4DDCF'; c.fillRect(0, 0, 160, 100); c.fillStyle = '#B9AE9A'; c.fillRect(0, 84, 160, 16);
    const shape = (color, d) => { c.fillStyle = color; c.fill(new Path2D(d)); };
    shape('#B4524A', 'M83 72h3v13h6v2h-9zM93 71h3v14h6v2h-9z');
    shape('#3B454E', 'M30 71 52 55 66 66 40 77Z');
    shape('#77858F', 'M46 60C58 42 82 38 98 43 106 34 107 24 114 20 121 17 127 21 127 28 126 42 122 58 108 68 94 78 66 78 46 60Z');
    shape('#3F6F60', 'M101 42C106 34 107 25 113 21 119 18 126 21 127 28 126 35 124 42 121 48 113 52 105 49 101 42Z');
    shape('#56636D', 'M40 66C54 48 76 44 94 50 98 60 84 70 64 70 54 70 46 69 40 66Z');
    shape('#2B333A', 'M58 66 78 52 84 53 66 68ZM72 68 88 55 92 58 80 68Z');
    shape('#D8D2C4', 'M126 25 130 28 126 31Z'); shape('#C8602F', 'M118 25h4v4h-4z');
  };
  const drawPigeon = () => {
    const m = +range.value, n = PX / m, k = n / 100;
    small.width = Math.max(2, Math.round(160 * k)); small.height = Math.max(2, Math.round(100 * k));
    pigeon(small.getContext('2d'), small.width / 160);
    const c = pxCanvas.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(small, 0, 0, pxCanvas.width, pxCanvas.height);
    $('[data-px="m"]').textContent = `${m} m`; $('[data-px="n"]').textContent = Math.round(n);
  };
  range.addEventListener('input', drawPigeon); drawPigeon();

  /* ---------- Laser safety chain ---------- */
  const chain = $('.bl-chain'), switches = $$('.bl-sw', chain), firstHint = $('[data-v="hint"]');
  const updateChain = () => {
    const on = switches.every(b => b.getAttribute('aria-pressed') === 'true');
    chain.dataset.on = on; $('[data-v="on"]').hidden = !on; $('[data-v="off"]').hidden = on;
    switches.forEach(b => $(`[data-w="${b.dataset.key}"]`).classList.toggle('is-on', b.getAttribute('aria-pressed') === 'true'));
  };
  chain.addEventListener('click', e => {
    const b = e.target.closest('.bl-sw'); if (!b) return;
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    firstHint.hidden = true; updateChain();
  });
  updateChain();

  /* ---------- Board map: component outlines from the layout, in millimetres, by schematic sheet ---------- */
  const PARTS = {
    entrada: [[0,24,13.1,21.4],[14,23.2,7.4,16.6],[22.1,28.1,6.8,9.8],[24.4,44.3,4.2,3.4],[24.6,40.9,1.5,3],[15.3,43.2,7.4,5.6],[3.2,47.2,10.6,10.6],[17.9,55.6,4.7,3.3],[17.9,59.1,4.7,3.3],[15.1,51.5,7.8,4],[23.9,56.7,6.2,3.6],[28,61.5,3,1.5],[0.5,62.5,7,7],[0.5,0.5,7,7],[84.5,0.5,7,7],[84.5,62.5,7,7]],
    fuentes: [[34,39.7,5,4.6],[35.6,35.7,4.7,2.4],[36.2,38.1,3.1,1.6],[35.6,45.9,4.7,2.4],[36.2,44.3,3.1,1.6],[34.2,48.5,3.1,1.5],[37.5,48.5,3,1.5],[33.2,44.6,1.6,3.1],[30.6,40.4,3.1,1.5],[30.6,38.7,3.1,1.5],[27.3,39.5,3.1,1.5],[34,36.3,1.6,3.1],[35,34,3,1.5],[40.4,37.7,8.2,8.6],[27.3,41.2,3.1,1.5],[30.6,42.1,3.1,1.5],[53.7,41.2,1.6,3.1],[28.7,42.7,1.6,3.1],[48.8,37.1,4.6,3.2],[48.8,40.4,4.6,3.2],[48.8,43.7,4.6,3.2],[33.3,53.4,9.4,7.2],[31.5,44,1.5,3],[44.8,49.7,7.4,4.6],[24.9,63.5,16.2,6.1],[87.1,40.8,3,1.5],[83.9,40.8,3,1.5],[85,26.5,3,3],[79.2,31.5,3.1,1.5],[79.7,24.7,1.6,3.1],[81.7,27.7,3.1,1.6],[88.3,26.7,3.1,1.6],[88.3,28.4,3.1,1.6],[81.6,25.4,3.1,1.6],[81.7,29.7,3.1,1.6],[83.7,9,8.3,10.8],[79.4,15.5,3.1,1.6],[79.4,13.8,3.1,1.6],[82.1,3.9,2.3,4.7],[79.4,12.1,3.1,1.6],[55.4,55.3,4.2,3.4],[54.9,51,1.5,3.1],[57.2,51,1.5,3.1],[58.9,50.2,2.3,4.7],[55.2,37.5,1.6,3],[61.3,52,3,1.6],[53.2,51.7,1.6,3.1]],
    servos: [[34.3,18.3,5.4,5.4],[29.3,17.5,4.7,3.3],[30.1,20.9,3.1,1.6],[30.1,22.6,3.1,1.6],[33.7,24,1.5,3.1],[37.1,24,1.5,3.1],[35.4,24,1.5,3.1],[38.8,24,1.5,3.1],[40,21,3.1,1.5],[44.1,13,7.8,4],[44.4,21.2,6.2,3.6],[48.8,25.1,1.6,3.1],[54.2,18.2,10.6,10.6],[50.9,21.2,3.2,4.6],[9,0,22,10.9],[32.5,0,29,10.9],[20.5,13.2,7,3.6],[55,12.7,7,3.6],[45.2,11.5,2.6,1.5],[12.9,19.3,4.2,3.4],[13.3,14.2,2.6,4.7],[16,15,1.6,3.1],[17.5,19.7,1.5,3.1],[3.7,8.4,2.6,3.3],[17.7,15,1.6,3.1],[76,45.5,3.1,1.5],[11.6,15,1.5,3.1],[2,12.1,8.5,6.8],[9.5,62.6,8.5,6.8],[19.8,63.5,3.4,4],[9.5,58,7,3.6],[18.5,67.5,3,1.5],[21.7,68,3.1,1.5]],
    mcu: [[65.3,41.8,10.4,10.4],[61.3,39.8,3,1.5],[74.3,52.5,1.5,3.1],[76,42.1,3.1,1.5],[66.9,38.4,1.5,3.1],[57.4,41.3,3,1.5],[67.5,52.5,1.5,3.1],[69.2,52.5,1.5,3.1],[70.9,52.5,1.5,3.1],[72.6,52.5,1.5,3.1],[57.4,45,3,1.5],[68.6,38.4,1.5,3.1],[60.7,41.5,4.2,3.5],[57.4,43.3,3,1.5],[61.3,45.2,3,1.6],[79,54,7,4],[44.9,59.5,34.1,10],[64.6,56.1,1.5,3],[62,56.1,1.6,3],[64.7,53,1.6,3],[61.5,54.5,3,1.5],[53.5,56,1.5,3],[59.7,56,1.6,3],[79.6,61.2,1.5,3],[81.3,61.2,1.5,3],[76,50.6,3.1,1.5],[81.1,58.8,2.4,2],[83.7,59.2,1.6,3.1],[61.3,46.9,3,1.6],[57.4,46.7,3,1.5],[61.3,48.6,3,1.6],[57.4,48.4,3,1.5],[61.3,50.3,3,1.6],[55.5,47.7,1.5,3.1],[87.1,45.9,3,1.5],[83.9,45.9,3,1.5],[87.1,48.5,3,1.5],[83.9,48.5,3,1.5],[87.1,43.3,3,1.6],[83.9,43.3,3,1.6]],
    laser: [[73.7,28.2,4.6,2.6],[70.2,33,3.1,1.5],[78.7,27.9,3,1.5],[78.7,29.6,3,1.5],[71,31.2,3,1.6],[73.2,15.6,5.6,7.8],[71.5,12.2,1.5,3.1],[71.2,23.7,1.5,3.1],[72.9,23.7,1.5,3.1],[76.3,23.7,1.5,3.1],[78,23.7,1.5,3.1],[76,48.9,3.1,1.5],[76,47.2,3.1,1.5],[76,43.8,3.1,1.5],[74.6,23.7,1.5,3.1],[73.5,33.6,8.5,6.8],[63,0,18.5,10.9],[73.2,11.2,1.5,3.1],[69.7,11.5,1.5,2.5],[66.5,19.3,4.6,2.4],[66.8,14.8,4,3.4],[67.1,11.4,1.5,3],[66.8,23.3,4,3.4],[66.8,27.8,4,3.4],[65.2,24.5,1.6,3],[65,27.7,1.5,3.1],[71.3,15.5,1.4,2.5],[72,28.5,1.5,2.5],[87.1,51,3,1.5],[83.9,51,3,1.5]]
  };
  const svg = $('.bl-board-view svg'), NS = 'http://www.w3.org/2000/svg';
  const add = (tag, attrs, parent = svg) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); parent.append(el); return el; };
  const mask = add('mask', { id: 'bl-mask' }); add('rect', { width: 92, height: 70, fill: '#fff' }, mask);
  const holes = add('g', { fill: '#000' }, mask);
  add('rect', { width: 92, height: 70, rx: 2, class: 'shade', mask: 'url(#bl-mask)' });
  const rings = add('g', { class: 'ring' }), hits = add('g', { class: 'hit' });
  const boxes = (list, pad, parent, extra = {}) => list.map(([x, y, w, h]) => add('rect', { x: x - pad, y: y - pad, width: w + 2 * pad, height: h + 2 * pad, ...extra }, parent));
  const setBlock = name => {
    holes.replaceChildren(); rings.replaceChildren();
    boxes(PARTS[name], .35, holes); boxes(PARTS[name], .35, rings);
    $$('.bl-blocks button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.block === name)));
    $$('.bl-block-text p').forEach(p => { p.hidden = p.dataset.text !== name; });
  };
  Object.entries(PARTS).forEach(([name, list]) => boxes(list, .6, hits, { 'data-block': name }));
  $('.bl-board').addEventListener('click', e => { const b = e.target.closest('[data-block]'); if (b) setBlock(b.dataset.block); });
  setBlock('laser');
})();
