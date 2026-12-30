import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import {
  renderAllAppSections,
  renderAppPageHtml,
  renderFloatMenu,
  renderFooterApps,
  renderFooterLinks,
  renderHeroDock,
  renderHomeJsonLd,
} from './src/lib/seo-render.js';

function obliqueSeoPlugin() {
  return {
    name: 'oblique-seo-prerender',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const subpageMatch = html.match(/<!--\s*@oblique-app:([a-z0-9-]+)\s*-->/);
        if (subpageMatch) {
          return renderAppPageHtml(subpageMatch[1]);
        }

        return html
          .replace('<!-- @oblique:jsonld -->', renderHomeJsonLd())
          .replace('<!-- @oblique:float-menu -->', renderFloatMenu())
          .replace('<!-- @oblique:dock -->', renderHeroDock())
          .replace('<!-- @oblique:apps -->', renderAllAppSections())
          .replace('<!-- @oblique:footer-apps -->', renderFooterApps())
          .replace('<!-- @oblique:links -->', renderFooterLinks());
      },
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [obliqueSeoPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        docs: resolve(__dirname, 'docs/index.html'),
        acadience: resolve(__dirname, 'acadience/index.html'),
        tempest: resolve(__dirname, 'tempest/index.html'),
        studio: resolve(__dirname, 'studio/index.html'),
        orchestra: resolve(__dirname, 'orchestra/index.html'),
      },
    },
  },
});
