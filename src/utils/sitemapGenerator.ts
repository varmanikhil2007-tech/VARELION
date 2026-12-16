import {
  ALL_VALID_CANONICAL_PATHS,
  CANONICAL_ORIGIN,
  PERMANENT_PATH_REDIRECTS,
  TEMPORARY_PATH_REDIRECTS,
  normalizeCanonicalOrigin,
} from './routeManifest';

export interface SitemapRouteConfig {
  lastmod: string;
  priority: string;
}

/**
 * Genuine per-route last-modified dates (ISO YYYY-MM-DD) and crawl priority.
 * Update only when the underlying page's content or structured data changes.
 */
export const SITEMAP_ROUTE_METADATA: Record<string, SitemapRouteConfig> = {
  '/': { lastmod: '2026-12-15', priority: '1.0' },
  '/house': { lastmod: '2026-12-15', priority: '0.9' },
  '/collection': { lastmod: '2026-12-15', priority: '0.9' },
  '/collection/vodka-crystal-edition': { lastmod: '2026-12-15', priority: '0.8' },
  '/collection/whisky-royal-reserve': { lastmod: '2026-12-15', priority: '0.8' },
  '/collection/rum-imperial-reserve': { lastmod: '2026-12-15', priority: '0.8' },
  '/collection/gin-botanical-edition': { lastmod: '2026-12-15', priority: '0.8' },
  '/collection/brandy-sovereign-edition': { lastmod: '2026-12-15', priority: '0.8' },
  '/collection/agave-obsidian-edition': { lastmod: '2026-12-15', priority: '0.8' },
  '/craftsmanship': { lastmod: '2026-12-15', priority: '0.8' },
  '/journal': { lastmod: '2026-12-15', priority: '0.9' },
  '/journal/luxury-spirits-craftsmanship-quality': {
    lastmod: '2026-12-15',
    priority: '0.8',
  },
  '/journal/vodka-whisky-rum-gin-guide': {
    lastmod: '2026-12-15',
    priority: '0.8',
  },
  '/journal/premium-spirits-brand-packaging': {
    lastmod: '2026-12-15',
    priority: '0.8',
  },
  '/journal/house-of-varelion': { lastmod: '2026-12-12', priority: '0.7' },
  '/journal/varelion-crest-design': { lastmod: '2026-12-12', priority: '0.7' },
  '/contact': { lastmod: '2026-12-15', priority: '0.7' },
  '/legal/privacy': { lastmod: '2026-12-12', priority: '0.4' },
  '/legal/terms': { lastmod: '2026-12-12', priority: '0.4' },
  '/legal/cookies': { lastmod: '2026-12-12', priority: '0.4' },
  '/legal/responsible-drinking': { lastmod: '2026-12-12', priority: '0.5' },
};

const DEFAULT_SITEMAP_META: SitemapRouteConfig = {
  lastmod: '2026-12-15',
  priority: '0.5',
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Builds a valid Google XML Sitemap (sitemaps.org 0.9) containing exclusively
 * indexable canonical HTTPS URLs. Redirects (301/307), 404 routes, and noindex
 * internal paths are strictly excluded.
 */
export function buildSitemapXml(rawOrigin: string = CANONICAL_ORIGIN): string {
  const origin = normalizeCanonicalOrigin(rawOrigin);
  const urlEntries: string[] = [];

  for (const routePath of ALL_VALID_CANONICAL_PATHS) {
    if (
      routePath in PERMANENT_PATH_REDIRECTS ||
      routePath in TEMPORARY_PATH_REDIRECTS
    ) {
      continue;
    }

    const meta = SITEMAP_ROUTE_METADATA[routePath] ?? DEFAULT_SITEMAP_META;
    const absoluteUrl = `${origin}${routePath}`;

    urlEntries.push(
      `  <url>\n` +
        `    <loc>${escapeXml(absoluteUrl)}</loc>\n` +
        `    <lastmod>${escapeXml(meta.lastmod)}</lastmod>\n` +
        `    <priority>${escapeXml(meta.priority)}</priority>\n` +
        `  </url>`
    );
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urlEntries.join('\n')}\n` +
    `</urlset>\n`
  );
}

/**
 * Builds a valid RFC 9309 robots.txt directive allowing search engines and AI
 * search crawlers access to public pages and static assets (/assets/*.css, .js,
 * images) while excluding API endpoints, internal build templates, and private/admin paths.
 */
export function buildRobotsTxt(rawOrigin: string = CANONICAL_ORIGIN): string {
  const origin = normalizeCanonicalOrigin(rawOrigin);

  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /assets/',
    'Disallow: /api/',
    'Disallow: /_pages/',
    'Disallow: /admin/',
    'Disallow: /private/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}
