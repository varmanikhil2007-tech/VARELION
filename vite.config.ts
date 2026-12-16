import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

function buildNotFoundHtml(indexHtml: string): string {
  const notFoundTitle = '404 — Page Not Found | VARELION';
  const notFoundDescription =
    'The requested page on The House of VARELION could not be found. Return to Home or explore The Collection, Journal, and Contact.';

  const noscriptFallback = `<div id="root"><noscript><main style="min-height:100vh;background:#080808;color:#EEE9DC;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;"><p style="color:#C5A05B;letter-spacing:0.25em;font-size:12px;text-transform:uppercase;">Error 404 · Page Not Found</p><h1 style="font-size:2.25rem;font-weight:400;margin:1rem 0;">This page could not be found.</h1><p style="max-width:32rem;color:#EEE9DC;opacity:0.75;line-height:1.6;">The address you requested does not exist on The House of VARELION.</p><nav style="margin-top:2rem;display:flex;gap:1.25rem;flex-wrap:wrap;justify-content:center;"><a href="/" style="color:#C5A05B;">Return to Home</a><a href="/collection" style="color:#EEE9DC;">Explore The Collection</a><a href="/journal" style="color:#EEE9DC;">The Journal</a><a href="/contact" style="color:#EEE9DC;">Contact</a></nav></main></noscript></div>`;

  return indexHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${notFoundTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${notFoundDescription}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="noindex, follow" />`,
    )
    .replace(/\s*<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+property="og:url"[^>]*\/?>/gi, '')
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${notFoundTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${notFoundDescription}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${notFoundTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${notFoundDescription}" />`,
    )
    .replace(/<div id="root"><\/div>/i, noscriptFallback);
}

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      outDir: 'dist',
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates dist/404.html from the built
      // index.html so genuine 404 responses on Vercel and Express preserve valid
      // bundle assets, noindex directives, and zero false canonical tags.
      {
        name: 'copy-assets-and-generate-404',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            fs.writeFileSync(
              path.join(distDir, '404.html'),
              buildNotFoundHtml(indexHtml),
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
