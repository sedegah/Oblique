import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700-italic.css';
import './styles/main.css';

import { APPS } from './data/apps.js';
import {
  renderAllAppSections,
  renderFloatMenu,
  renderFooterApps,
  renderFooterLinks,
  renderHeroDock,
} from './lib/seo-render.js';

const $ = (id) => document.getElementById(id);

// Hydrate pre-rendered sections (render on client only if not already pre-rendered)
if (!$('float-menu').children.length) {
  $('float-menu').innerHTML = renderFloatMenu();
}

if (!$('dock').children.length) {
  $('dock').innerHTML = renderHeroDock();
}

if (!$('apps').children.length) {
  $('apps').innerHTML = renderAllAppSections();
}

// Interactive preview tabs & before/after wipe slider
APPS.forEach((a) => {
  const sec = $(a.id);
  const btns = sec.querySelectorAll('.tabs button');
  const img = sec.querySelector('.stage');

  btns.forEach((b) => {
    b.addEventListener('click', () => {
      const s = a.shots[b.dataset.i];
      img.src = s[1];
      img.classList.remove('swap');
      void img.offsetWidth;
      img.classList.add('swap');
      img.alt = `${a.full || 'Oblique ' + a.name}: ${s[0]}`;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  });

  const wipeRange = sec.querySelector('.wipe input');
  if (wipeRange) {
    wipeRange.addEventListener('input', () => {
      wipeRange.parentNode.style.setProperty('--x', wipeRange.value);
    });
  }
});

// Footer links (hydrate only if not pre-rendered)
if (!$('footer-apps').children.length) {
  $('footer-apps').innerHTML = renderFooterApps();
}

if (!$('links').children.length) {
  $('links').innerHTML = renderFooterLinks();
}

// Scroll reveal & initial wipe demo sweep
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Subtle 2D pointer parallax on the Docs + Studio hero showcase (keeps text razor-sharp)
const heroStage = $('hero-stage');

if (heroStage && !calm) {
  const headerEl = document.querySelector('header');
  headerEl.addEventListener('pointermove', (e) => {
    const r = heroStage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    const dy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    heroStage.style.setProperty('--mx', `${(dx * -5).toFixed(1)}px`);
    heroStage.style.setProperty('--my', `${(dy * -4).toFixed(1)}px`);
    heroStage.style.setProperty('--fx', `${(dx * 10).toFixed(1)}px`);
    heroStage.style.setProperty('--fy', `${(dy * 8).toFixed(1)}px`);
  });

  headerEl.addEventListener('pointerleave', () => {
    heroStage.style.setProperty('--mx', '0px');
    heroStage.style.setProperty('--my', '0px');
    heroStage.style.setProperty('--fx', '0px');
    heroStage.style.setProperty('--fy', '0px');
  });
}

function sweep(w) {
  const r = w.querySelector('input');
  let t0;
  let stop = false;
  ['pointerdown', 'keydown'].forEach((n) =>
    r.addEventListener(n, () => {
      stop = true;
    })
  );
  requestAnimationFrame(function frame(t) {
    if (stop) return;
    t0 ??= t;
    const p = Math.min((t - t0) / 2600, 1);
    r.value = 50 + 40 * Math.sin(p * Math.PI * 2);
    w.style.setProperty('--x', r.value);
    if (p < 1) requestAnimationFrame(frame);
  });
}

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
        if (e.target.classList.contains('wipe') && !calm) sweep(e.target);
      }),
    { threshold: 0.15 }
  );
  document
    .querySelectorAll('.app h2,h3,.wipe,.stage,.feat,dl>div,details')
    .forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
}

// Scroll-linked motion: progress bar, sliding tool band, screenshots settling into place
const bar = document.querySelector('.bar');
const track = document.querySelector('.band div');
track.textContent =
  'Timetable / Check in / Verify / Encrypt / Vanish / Merge / Compress / Convert / Sign / Compare / Polish / Cut out / Develop / '.repeat(
    4
  );

let queued = false;
function move() {
  queued = false;
  const y = scrollY;
  const h = innerHeight;
  bar.style.transform = `scaleX(${
    y / Math.max(1, document.documentElement.scrollHeight - h)
  })`;
  if (calm) return;
  track.style.transform = `translateX(${-(y * 0.6) % (track.scrollWidth / 4)}px)`;
  document.querySelectorAll('.stage,.wipe').forEach((el) => {
    const p = Math.min(
      1,
      Math.max(0, (h - el.getBoundingClientRect().top) / (h * 0.7))
    );
    el.style.scale = 0.86 + 0.14 * p;
  });
}

const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(move);
  }
};

addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
move();

// Active navigation highlight & scroll-triggered bottom dock swap
const floatDock = $('float-dock');

function mark() {
  const scrolled = scrollY > 80;
  document.documentElement.classList.toggle('scrolled', scrolled);
  floatDock.setAttribute('aria-hidden', String(!scrolled));

  APPS.forEach((a, i) => {
    const r = $(a.id).getBoundingClientRect();
    const active = r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
    const dockLink = $('float-menu').children[i];

    if (active) {
      dockLink.setAttribute('aria-current', 'true');
    } else {
      dockLink.removeAttribute('aria-current');
    }
  });
}

addEventListener('scroll', mark, { passive: true });
mark();
