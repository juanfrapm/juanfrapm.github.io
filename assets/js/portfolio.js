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
