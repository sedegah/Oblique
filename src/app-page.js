import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700-italic.css';
import './styles/main.css';

import { APPS } from './data/apps.js';

const appId = document.body.dataset.app;
const app = APPS.find((a) => a.id === appId);
const sec = app ? document.getElementById(app.id) : null;

if (app && sec) {
  const btns = sec.querySelectorAll('.tabs button');
  const img = sec.querySelector('.stage');

  btns.forEach((b) => {
    b.addEventListener('click', () => {
      const s = app.shots[b.dataset.i];
      if (!s || !img) return;
      img.src = s[1];
      img.classList.remove('swap');
      void img.offsetWidth;
      img.classList.add('swap');
      img.alt = `${app.full || 'Oblique ' + app.name}: ${s[0]}`;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  });

  const wipeRange = sec.querySelector('.wipe input');
  if (wipeRange) {
    wipeRange.addEventListener('input', () => {
      wipeRange.parentNode.style.setProperty('--x', wipeRange.value);
    });
  }
}

const bar = document.querySelector('.bar');
if (bar) {
  const update = () => {
    const h = innerHeight;
    bar.style.transform = `scaleX(${
      scrollY / Math.max(1, document.documentElement.scrollHeight - h)
    })`;
    document.documentElement.classList.toggle('scrolled', scrollY > 80);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
