import { APPS, SITE_URL } from '../data/apps.js';

const vars = (app) => `style="--c:${app.c};--on:${app.on}"`;
const displayName = (app) => app.full || `Oblique ${app.name}`;
const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const FAVICON_TAGS = `
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png?v=4" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=4" />
    <link rel="manifest" href="/site.webmanifest" />
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-N32EWPN6GY"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-N32EWPN6GY');</script>`;

export function renderFloatMenu() {
  return APPS.map(
    (a) =>
      `<a href="#${a.id}" ${vars(a)}><img src="${a.logo}" alt=""><span>${a.name}</span></a>`
  ).join('');
}

export function renderHeroDock() {
  return APPS.map(
    (a) =>
      `<a class="strip" href="#${a.id}" ${vars(a)}><img src="${a.logo}" alt=""><span><b>${a.name}</b><small>${a.heroTag || a.tag}</small></span></a>`
  ).join('');
}

export function renderAppSection(a, n, { isSubpage = false } = {}) {
  const name = displayName(a);
  const headingTag = isSubpage ? 'h1' : 'h2';
  const headingContent = isSubpage
    ? name
    : `<a class="app-title-link" href="/${a.id}/">${name}</a>`;

  const tabs = `<div class="tabs" role="group" aria-label="${a.name} preview">${a.shots
    .map(
      (s, i) => `<button type="button" aria-pressed="${!i}" data-i="${i}">${s[0]}</button>`
    )
    .join('')}</div>`;

  const stage = `<img class="stage" src="${a.shots[0][1]}" alt="${name}: ${a.shots[0][0]}">`;

  const wipe = a.wipe
    ? `<div class="wipe"><img src="${a.wipe[0]}" alt="Before editing"><img src="${a.wipe[1]}" alt="After one-click develop"><input type="range" min="-6" max="106" value="50" aria-label="Compare before and after"></div>`
    : '';

  const buttons =
    a.get
      .map((g, i) => `<a class="btn${i ? ' alt' : ''}" href="${g[1]}">${g[0]}</a>`)
      .join('') +
    (a.get[0][1] === a.site
      ? ''
      : `<a class="btn alt" href="${a.site}">Visit ${a.name}</a>`) +
    (isSubpage
      ? `<a class="btn alt" href="${a.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : `<a class="btn alt" href="/${a.id}/">About ${a.name}</a>`);

  return `<section class="scene${n % 2 ? '' : ' dawn'}${isSubpage ? ' subpage-scene' : ''}" id="${a.id}" ${vars(
    a
  ).replace('style="', 'style="--sky:#201a52;')}><div class="wrap app">
    ${
      isSubpage
        ? `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Oblique Suite</a><span aria-hidden="true">/</span><span aria-current="page">${name}</span></nav>`
        : ''
    }
    <div class="row">
      <div class="copy">
        <img src="${a.logo}" alt="${name} icon">
        <${headingTag}>${headingContent}</${headingTag}>
        <p>${a.text}</p>
        <div class="btns">${buttons}</div>
      </div>
      <div class="show">${
        a.wipe
          ? wipe + `<img class="float" src="${a.float}" alt="${name} workspace">`
          : tabs + stage + `<img class="float" src="${a.shots[1][1]}" alt="${name}: ${a.shots[1][0]}">`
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
}

export function renderAllAppSections() {
  return APPS.map((a, n) => renderAppSection(a, n)).join('');
}

export function renderFooterApps() {
  return APPS.map(
    (a) =>
      `<a href="/${a.id}/" ${vars(a)}><i class="dot" aria-hidden="true"></i>${displayName(a)}</a>`
  ).join('');
}

export function renderFooterLinks() {
  return (
    APPS.map(
      (a) =>
        `<a href="${a.repo}" target="_blank" rel="noopener noreferrer">${a.name} on GitHub</a>`
    ).join('') +
    '<a href="https://studio.obliquesuite.com/privacy" target="_blank" rel="noopener noreferrer">Studio privacy policy</a>'
  );
}

function buildSoftwareAppJsonLd(a) {
  const name = displayName(a);
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/${a.id}/#app`,
    name,
    url: `${SITE_URL}/${a.id}/`,
    applicationCategory: a.category,
    operatingSystem: a.operatingSystem,
    description: a.seoDescription,
    image: `${SITE_URL}${a.ogImage}`,
    screenshot: a.shots.map((s) => `${SITE_URL}${s[1]}`),
    featureList: a.feats.map((f) => `${f[0]}: ${f[1]}`),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      name: 'Kimathi Sedegah',
      url: 'https://github.com/sedegah',
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    sameAs: [a.site, a.repo],
  };
}

export function renderHomeJsonLd() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Oblique Suite',
        alternateName: 'Oblique',
        url: `${SITE_URL}/`,
        description:
          'Private desktop apps for documents and photos (Oblique Docs and Studio) alongside web tools for campus life and self-destructing file sharing (Acadience, Tempest, and Orchestra).',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Oblique Suite',
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/favicon-512x512.png`,
          width: 512,
          height: 512,
        },
        founder: {
          '@type': 'Person',
          name: 'Kimathi Sedegah',
          url: 'https://github.com/sedegah',
        },
        sameAs: ['https://github.com/sedegah'],
      },
      {
        '@type': 'ItemList',
        name: 'Oblique Suite Apps',
        itemListElement: APPS.map((a, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: displayName(a),
          url: `${SITE_URL}/${a.id}/`,
        })),
      },
      ...APPS.map(buildSoftwareAppJsonLd),
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my files uploaded anywhere?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Docs and Studio process your files on your own computer. Acadience, Orchestra and Tempest are web apps, so what you enter or upload there is handled online.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do the apps cost anything?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Docs and Studio are both free.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need all of them?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Each app works on its own, and Acadience, Orchestra and Tempest run straight in the browser.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I update Docs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It checks for new versions and lets you choose when to install. You can also check under Settings, then Updates.',
            },
          },
        ],
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(graph)}</script>`;
}

export function renderAppPageHtml(appId) {
  const index = APPS.findIndex((a) => a.id === appId);
  if (index === -1) throw new Error(`Unknown app id: ${appId}`);
  const app = APPS[index];
  const name = displayName(app);
  const canonical = `${SITE_URL}/${app.id}/`;
  const ogImage = `${SITE_URL}${app.ogImage}`;
  const others = APPS.filter((a) => a.id !== app.id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Oblique Suite',
        url: `${SITE_URL}/`,
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Oblique Suite',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon-512x512.png`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Oblique Suite',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name,
            item: canonical,
          },
        ],
      },
      buildSoftwareAppJsonLd(app),
    ],
  };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeAttr(app.seoTitle)}</title>
    <meta name="description" content="${escapeAttr(app.seoDescription)}" />
    <meta name="theme-color" content="#0f0c1a" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />${FAVICON_TAGS}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Oblique Suite" />
    <meta property="og:title" content="${escapeAttr(app.seoTitle)}" />
    <meta property="og:description" content="${escapeAttr(app.seoDescription)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(app.seoTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(app.seoDescription)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </head>
  <body class="app-subpage" data-app="${app.id}">
    <div class="bar" aria-hidden="true"></div>

    <nav aria-label="Main">
      <a class="logo" href="/" aria-label="Oblique Suite">
        <img src="/images/logos/oblique-lockup-dark.svg" alt="Oblique Suite" />
      </a>
      <a class="get" href="/">All apps</a>
    </nav>

    <main>
      ${renderAppSection(app, 0, { isSubpage: true })}

      <section class="wrap app more-apps" aria-label="More apps in Oblique Suite">
        <h2>More in Oblique Suite</h2>
        <div class="grid">
          ${others
            .map(
              (o) =>
                `<a class="feat more-card" href="/${o.id}/" style="--k:${o.c}">
                  <div class="more-head">
                    <img src="${o.logo}" alt="${displayName(o)} icon" width="32" height="32" />
                    <b>${displayName(o)}</b>
                  </div>
                  <p>${o.tag} - ${o.heroTag}.</p>
                </a>`
            )
            .join('')}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="footer-logo" href="/" aria-label="Oblique Suite">
              <img src="/images/logos/oblique-lockup-dark.svg" alt="Oblique Suite" />
            </a>
            <p>
              Private desktop apps for documents and photos, alongside web tools
              for campus life.
            </p>
          </div>
          <div class="footer-col footer-apps-col">
            <h4>Apps</h4>
            <div class="footer-list">${renderFooterApps()}</div>
          </div>
          <div class="footer-col">
            <h4>GitHub &amp; Legal</h4>
            <div class="footer-list">${renderFooterLinks()}</div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>Oblique Suite</span>
          <span>
            Developed by
            <a
              class="credit"
              href="https://github.com/sedegah"
              target="_blank"
              rel="noopener noreferrer"
              >Kimathi Sedegah</a
            >
          </span>
        </div>
      </div>
    </footer>

    <script type="module" src="/src/app-page.js"></script>
  </body>
</html>`;
}
