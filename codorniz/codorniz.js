'use strict';

/*
 * Board comparison: highlights one function on the prototype photo and on the PCB render.
 * Each area is [x, y, width, height] in millimetres, measured from the top-left corner of the board.
 * Without JavaScript the page shows the six descriptions one after another.
 */
(() => {
  const figure = document.getElementById('compare');
  if (!figure) return;

  const AREAS = {
    cam:  { proto: [[43, 13, 31, 45]],                 pcb: [[94, 0.8, 45.2, 24], [56.3, 0.8, 18.7, 23.4]] },
    det:  { proto: [[22.5, 37, 15.5, 16]],             pcb: [[48, 83.4, 84.5, 16]] },
    door: { proto: [[25.5, 83, 48.5, 25]],             pcb: [[0.8, 56.5, 40, 15], [42.5, 0.8, 11, 5]] },
    snd:  { proto: [[37, 65.5, 19, 17]],               pcb: [[15, 81.5, 15.5, 17.8]] },
    net:  { proto: [[43, 13, 31, 45]],                 pcb: [[105, 39.7, 34.2, 26.3], [82, 48.5, 22.5, 17.5]] },
    pwr:  { proto: [[0.6, 5, 43, 13.5]],               pcb: [[0.8, 7.6, 55, 48]] }
  };
  const NS = 'http://www.w3.org/2000/svg';
  const make = (name, attrs, parent) => {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    parent.append(node);
    return node;
  };

  // One layer per function and board: a dimmed sheet with holes, plus the outline of each area.
  const layers = [];
  [['.cz-proto svg', 'proto', 90, 150], ['.cz-pcb svg', 'pcb', 140, 100]].forEach(([selector, board, w, h]) => {
    const svg = figure.querySelector(selector);
    Object.entries(AREAS).forEach(([fn, areas]) => {
      const layer = make('g', { class: 'cz-layer' }, svg);
      const radius = board === 'pcb' ? 3 : 0.6;
      const sheet = `M${radius} 0H${w - radius}A${radius} ${radius} 0 0 1 ${w} ${radius}V${h - radius}A${radius} ${radius} 0 0 1 ${w - radius} ${h}H${radius}A${radius} ${radius} 0 0 1 0 ${h - radius}V${radius}A${radius} ${radius} 0 0 1 ${radius} 0Z`;
      const holes = areas[board].map(([x, y, aw, ah]) => `M${x} ${y}h${aw}v${ah}h${-aw}z`).join('');
      make('path', { class: 'cz-dim', d: sheet + holes, 'fill-rule': 'evenodd' }, layer);
      areas[board].forEach(([x, y, width, height]) => make('rect', { class: 'cz-spot', x, y, width, height, rx: 0.8 }, layer));
      layers.push({ fn, layer });
    });
  });

  const buttons = [...figure.querySelectorAll('button[data-fn]')];
  const articles = [...figure.querySelectorAll('article[data-fn]')];
  const show = fn => {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.fn === fn)));
    articles.forEach(article => article.classList.toggle('on', article.dataset.fn === fn));
    layers.forEach(item => item.layer.classList.toggle('on', item.fn === fn));
  };
  buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.fn)));
  figure.classList.add('is-live');
  show('cam');
})();
