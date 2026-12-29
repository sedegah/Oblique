import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700-italic.css';
import './styles/main.css';

import { APPS } from './data/apps.js';

const $ = (id) => document.getElementById(id);
const vars = (app) => `style="--c:${app.c};--on:${app.on}"`;

// Navigation links (floating bottom dock)
$('float-menu').innerHTML = APPS.map(
  (a) =>
    `<a href="#${a.id}" ${vars(a)}><img src="${a.logo}" alt=""><span>${a.name}</span></a>`
).join('');

// Hero dock: staggered skewed app panels
$('dock').innerHTML = APPS.map(
  (a) =>
    `<a class="strip" href="#${a.id}" ${vars(a)}><img src="${a.logo}" alt=""><span><b>${a.name}</b><small>${a.heroTag || a.tag}</small></span></a>`
).join('');

// App showcase sections
$('apps').innerHTML = APPS.map((a, n) => {
  const tabs = `<div class="tabs" role="group" aria-label="${a.name} preview">${a.shots
    .map(
      (s, i) => `<button aria-pressed="${!i}" data-i="${i}">${s[0]}</button>`
    )
    .join('')}</div>`;

  const stage = `<img class="stage" src="${a.shots[0][1]}" alt="Oblique ${a.name}: ${a.shots[0][0]}">`;

  const wipe = a.wipe
    ? `<div class="wipe"><img src="${a.wipe[0]}" alt="Before editing"><img src="${a.wipe[1]}" alt="After one-click develop"><input type="range" min="-6" max="106" value="50" aria-label="Compare before and after"></div>`
    : '';

  const buttons =
    a.get
      .map((g, i) => `<a class="btn${i ? ' alt' : ''}" href="${g[1]}">${g[0]}</a>`)
      .join('') +
    (a.get[0][1] === a.site
      ? ''
      : `<a class="btn alt" href="${a.site}">Visit ${a.name}</a>`);

  return `<section class="scene${n % 2 ? '' : ' dawn'}" id="${a.id}" ${vars(
    a
  ).replace('style="', 'style="--sky:#201a52;')}><div class="wrap app">
    <div class="row">
      <div class="copy">
        <img src="${a.logo}" alt="">
        <h2>${a.full || 'Oblique ' + a.name}</h2>
        <p>${a.text}</p>
        <div class="btns">${buttons}</div>
      </div>
      <div class="show">${
        a.wipe
          ? wipe + `<img class="float" src="${a.float}" alt="">`
          : tabs + stage + `<img class="float" src="${a.shots[1][1]}" alt="">`
      }</div>
    </div>
    ${a.wipe ? `<div class="look"><h3>Try the looks</h3>${tabs}${stage}</div>` : ''}
    <h3>What ${a.name} does</h3>
    <div class="grid">${a.feats
      .map(
        (f) =>
          `<div class="feat" style="--k:${f[2]}"><b>${f[0]}</b><p>${f[1]}</p></div>`
      )
      .join('')}</div>
    <h3>Good to know</h3>
    <dl>${a.facts
      .map((f) => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`)
      .join('')}</dl>
  </div></section>`;
}).join('');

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
      img.alt = `Oblique ${a.name}: ${s[0]}`;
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

// Footer links
$('footer-apps').innerHTML = APPS.map(
  (a) =>
    `<a href="#${a.id}" ${vars(a)}><i class="dot" aria-hidden="true"></i>${a.full || 'Oblique ' + a.name}</a>`
).join('');

$('links').innerHTML =
  APPS.map(
    (a) =>
      `<a href="${a.repo}" target="_blank" rel="noopener noreferrer">${a.name} on GitHub</a>`
  ).join('') +
  '<a href="https://studio.obliquesuite.com/privacy" target="_blank" rel="noopener noreferrer">Studio privacy policy</a>';

// Scroll reveal & initial wipe demo sweep
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Animated hero showcase: cycles through all 5 apps, syncs on dock hover, and adds subtle 3D depth tilt
const heroStage = $('hero-stage');
const heroMain = $('hero-main');
const heroFloat = $('hero-float');

if (heroStage && heroMain && heroFloat) {
  const heroSlides = APPS.map((a) => ({
    c: a.c,
    main: a.float || a.shots[0][1],
    mainAlt: `${a.full || 'Oblique ' + a.name} preview`,
    float: a.wipe ? a.wipe[1] : a.shots[1][1],
    floatAlt: `${a.full || 'Oblique ' + a.name} secondary view`,
  }));

  let slideIdx = 0;
  let paused = false;

  const showSlide = (i, animate = true) => {
    const s = heroSlides[i];
    if (!s) return;
    slideIdx = i;
    heroStage.style.setProperty('--glow', s.c);
    heroMain.src = s.main;
    heroMain.alt = s.mainAlt;
    heroFloat.src = s.float;
    heroFloat.alt = s.floatAlt;

    if (animate && !calm) {
      heroMain.classList.remove('switching');
      heroFloat.classList.remove('switching');
      void heroMain.offsetWidth;
      heroMain.classList.add('switching');
      heroFloat.classList.add('switching');
    }
  };

  if (!calm) {
    // Auto-cycle every 4.2s when not hovered
    setInterval(() => {
      if (!paused && !document.hidden) {
        showSlide((slideIdx + 1) % heroSlides.length, true);
      }
    }, 4200);

    // Hovering or focusing any dock strip previews that app immediately
    const dockStrips = $('dock').querySelectorAll('.strip');
    dockStrips.forEach((strip, i) => {
      strip.addEventListener('pointerenter', () => {
        paused = true;
        if (slideIdx !== i) showSlide(i, true);
      });
      strip.addEventListener('focus', () => {
        paused = true;
        if (slideIdx !== i) showSlide(i, true);
      });
      strip.addEventListener('pointerleave', () => {
        paused = false;
      });
      strip.addEventListener('blur', () => {
        paused = false;
      });
    });

    // Subtle 3D tilt & parallax depth on pointer move over hero
    const headerEl = document.querySelector('header');
    headerEl.addEventListener('pointermove', (e) => {
      const r = heroStage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const dy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      heroStage.style.setProperty('--ry', `${(dx * 4.5).toFixed(2)}deg`);
      heroStage.style.setProperty('--rx', `${(-dy * 3.5).toFixed(2)}deg`);
      heroStage.style.setProperty('--px', `${(dx * 10).toFixed(1)}px`);
      heroStage.style.setProperty('--py', `${(dy * 8).toFixed(1)}px`);
    });

    headerEl.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--rx', '0deg');
      heroStage.style.setProperty('--ry', '0deg');
      heroStage.style.setProperty('--px', '0px');
      heroStage.style.setProperty('--py', '0px');
    });

    heroStage.addEventListener('pointerenter', () => {
      paused = true;
    });
    heroStage.addEventListener('pointerleave', () => {
      paused = false;
    });
  }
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
