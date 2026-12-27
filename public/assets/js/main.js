'use strict';

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 800px)');

function syncMenu() {
  toggle.hidden = !mobile.matches;
  nav.hidden = mobile.matches;
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = !open;
});
nav.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) {
    nav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    nav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});
mobile.addEventListener('change', syncMenu);
syncMenu();

document.querySelector('#year').textContent = new Date().getFullYear();
