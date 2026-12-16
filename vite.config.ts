import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import {ALL_VALID_CANONICAL_PATHS, CANONICAL_ORIGIN} from './src/utils/routeManifest';
import {applyNotFoundHeadToHtml, applyRouteHeadToHtml} from './src/utils/seoRegistry';
import {buildRobotsTxt, buildSitemapXml} from './src/utils/sitemapGenerator';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const ROUTE_HERO_IMAGE_PREFIX: Record<string, string> = {
  '/': 'varelion-whisky-royal-reserve-decanter',
  '/collection/vodka-crystal-edition': 'varelion-vodka-crystal-edition-bottle',
  '/collection/whisky-royal-reserve': 'varelion-whisky-royal-reserve-decanter',
  '/collection/rum-imperial-reserve': 'varelion-rum-imperial-reserve-bottle',
  '/collection/gin-botanical-edition': 'varelion-gin-botanical-edition-bottle',
  '/collection/brandy-sovereign-edition': 'varelion-brandy-sovereign-edition-decanter',
  '/collection/agave-obsidian-edition': 'varelion-agave-obsidian-ceramic-vessel',
};

function findBuiltAvifSrcSet(distAssetsDir: string, prefix: string): string | null {
  if (!fs.existsSync(distAssetsDir)) return null;
  const files = fs.readdirSync(distAssetsDir);
  const file480 = files.find(
    (f) => f.startsWith(`${prefix}-480w-`) && f.endsWith('.avif'),
  );
  const file896 = files.find(
    (f) =>
      f.startsWith(`${prefix}-`) &&
      !f.includes('-480w-') &&
      f.endsWith('.avif'),
  );
  if (!file480 && !file896) return null;
  const parts: string[] = [];
  if (file480) parts.push(`/assets/${file480} 480w`);
  if (file896) parts.push(`/assets/${file896} 896w`);
  return parts.join(', ');
}

function injectLcpPreload(html: string, imageSrcSet: string | null): string {
  if (!imageSrcSet) return html;
  const preloadTag = `    <link rel="preload" as="image" type="image/avif" imagesrcset="${imageSrcSet}" imagesizes="(max-width: 1024px) 92vw, 520px" fetchpriority="high" />\n  </head>`;
  return html.replace(/<\/head>/i, preloadTag);
}

function buildNotFoundHtml(indexHtml: string): string {
  const noscriptFallback = `<div id="root"><noscript><main style="min-height:100vh;background:#080808;color:#EEE9DC;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;"><p style="color:#C5A05B;letter-spacing:0.25em;font-size:12px;text-transform:uppercase;">Error 404 · Page Not Found</p><h1 style="font-size:2.25rem;font-weight:400;margin:1rem 0;">This page could not be found.</h1><p style="max-width:32rem;color:#EEE9DC;opacity:0.75;line-height:1.6;">The address you requested does not exist on The House of VARELION.</p><nav style="margin-top:2rem;display:flex;gap:1.25rem;flex-wrap:wrap;justify-content:center;"><a href="/" style="color:#C5A05B;">Return to Home</a><a href="/collection" style="color:#EEE9DC;">Explore The Collection</a><a href="/journal" style="color:#EEE9DC;">The Journal</a><a href="/contact" style="color:#EEE9DC;">Contact</a></nav></main></noscript></div>`;

  return applyNotFoundHeadToHtml(indexHtml).replace(
    /<div id="root"><\/div>/i,
    noscriptFallback,
  );
}

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      outDir: 'dist',
      cssCodeSplit: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Stamps page-specific self-referencing canonical HTML files + LCP AVIF
      // preloads for key hero pages into dist/_pages/, and writes dist/404.html.
      {
        name: 'generate-seo-and-perf-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const builtAssetsDir = path.join(distDir, 'assets');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const rawIndexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

            // Root index.html with home canonical + hero LCP AVIF preload
            const homeHtml = injectLcpPreload(
              applyRouteHeadToHtml(rawIndexHtml, '/', CANONICAL_ORIGIN),
              findBuiltAvifSrcSet(builtAssetsDir, ROUTE_HERO_IMAGE_PREFIX['/']),
            );
            fs.writeFileSync(indexHtmlPath, homeHtml, 'utf-8');

            // Dedicated per-route HTML documents for all non-home canonical paths
            const pagesDir = path.join(distDir, '_pages');
            for (const routePath of ALL_VALID_CANONICAL_PATHS) {
              if (routePath === '/') continue;
              const targetFile = path.join(pagesDir, `${routePath.slice(1)}.html`);
              fs.mkdirSync(path.dirname(targetFile), {recursive: true});
              const prefix = ROUTE_HERO_IMAGE_PREFIX[routePath];
              const pageHtml = injectLcpPreload(
                applyRouteHeadToHtml(rawIndexHtml, routePath, CANONICAL_ORIGIN),
                prefix ? findBuiltAvifSrcSet(builtAssetsDir, prefix) : null,
              );
              fs.writeFileSync(targetFile, pageHtml, 'utf-8');
            }

            // Custom 404.html (noindex, follow, no canonical)
            fs.writeFileSync(
              path.join(distDir, '404.html'),
              buildNotFoundHtml(rawIndexHtml),
              'utf-8',
            );

            // Dynamic build-time sitemap.xml and robots.txt for static hosting
            fs.writeFileSync(
              path.join(distDir, 'sitemap.xml'),
              buildSitemapXml(CANONICAL_ORIGIN),
              'utf-8',
            );
            fs.writeFileSync(
              path.join(distDir, 'robots.txt'),
              buildRobotsTxt(CANONICAL_ORIGIN),
              'utf-8',
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
