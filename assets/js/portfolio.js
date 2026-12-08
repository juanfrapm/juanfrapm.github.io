'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const setMenu = open => {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  menuToggle.querySelector('.menu-icon').textContent = open ? '−' : '+';
};
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) setMenu(false);
});
window.matchMedia('(min-width: 541px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.project-card')];
const projectCount = document.querySelector('.project-count');
let visible = cards.length;
const renderCount = () => {
  const spanish = document.documentElement.lang === 'es';
  const word = spanish ? (visible === 1 ? 'proyecto' : 'proyectos') : (visible === 1 ? 'project' : 'projects');
  projectCount.textContent = `${visible} ${word}`;
};
document.addEventListener('langchange', renderCount);
renderCount();
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  visible = 0;
  cards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
    if (!card.hidden) visible++;
  });
  renderCount();
});

const openers = new WeakMap();
document.querySelectorAll('[data-project-open]').forEach(link => {
  link.addEventListener('click', event => {
    const dialog = document.getElementById(`project-${link.dataset.projectOpen}`);
    if (!dialog || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    openers.set(dialog, link);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    dialog.querySelector('.dialog-close').focus({preventScroll:true});
  });
});
document.querySelectorAll('.project-dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    openers.get(dialog)?.focus({preventScroll:true});
  });
});

const openProjectFromHash = () => {
  if (!location.hash.startsWith('#project-')) return;
  const dialog = document.getElementById(location.hash.slice(1));
  if (dialog?.matches('.project-dialog') && !dialog.open && typeof dialog.showModal === 'function') {
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }
};
window.addEventListener('hashchange', openProjectFromHash);
openProjectFromHash();

if ('IntersectionObserver' in window) {
  const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    sectionLinks.forEach(link => {
      if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, {rootMargin:'-15% 0px -65% 0px', threshold:0});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

// Hero schematic: hovering (or tapping) a wire probes that net on the oscilloscope.
const schematic = document.querySelector('.schematic');
if (schematic) {
  const waves = [...schematic.querySelectorAll('.wave')];
  const wires = [...schematic.querySelectorAll('.circuit .w')];
  const sq = ch => schematic.querySelector(`.sq[data-ch="${ch}"]`);
  const txt = ch => schematic.querySelector(`text[data-ch="${ch}"]`);
  const defaults = { a: txt('a').textContent, b: txt('b').textContent, colorA: sq('a').getAttribute('fill') };
  let current = null;
  const show = net => {
    if (net === current) return;
    current = net;
    const wave = net && schematic.querySelector(`.wave[data-wave="${net}"]`);
    schematic.classList.toggle('probing', Boolean(wave));
    wires.forEach(w => w.classList.toggle('on', Boolean(wave) && w.dataset.net === net));
    waves.forEach(w => w.classList.toggle('is-on', wave ? w === wave : ['ch1', 'ch2'].includes(w.dataset.wave)));
    txt('a').textContent = wave ? `PROBE · ${wave.dataset.name}` : defaults.a;
    sq('a').setAttribute('fill', wave ? wave.dataset.color : defaults.colorA);
    txt('b').textContent = wave ? wave.dataset.range : defaults.b;
    sq('b').style.visibility = wave ? 'hidden' : '';
  };
  schematic.addEventListener('pointerover', event => {
    const hit = event.target.closest('.hits path');
    if (hit) show(hit.dataset.net);
  });
  schematic.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch') return; // a tap keeps the probe until the next tap
    if (event.target.closest('.hits path') && !event.relatedTarget?.closest?.('.hits path')) show(null);
  });
  schematic.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') show(null);
  });
  schematic.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && !event.target.closest('.hits path')) show(null);
  });
  if (window.matchMedia('(hover: none)').matches) {
    const hint = schematic.querySelector('.hint');
    const setHint = () => {
      hint.textContent = document.documentElement.lang === 'es' ? 'Toque un cable para medirlo' : 'Tap a wire to probe it';
    };
    document.addEventListener('langchange', setHint);
    setHint();
  }
}
