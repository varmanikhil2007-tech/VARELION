/**
 * Single source of truth for canonical URLs, permanent (301) redirects,
 * temporary (307) redirects, and 404 route validation across client,
 * Express server, and Vite production build.
 */

export const CANONICAL_STATIC_PATHS = [
  '/',
  '/house',
  '/collection',
  '/craftsmanship',
  '/journal',
  '/contact',
] as const;

export const CANONICAL_PRODUCT_SLUGS = [
  'vodka-crystal-edition',
  'whisky-royal-reserve',
  'rum-imperial-reserve',
  'gin-botanical-edition',
  'brandy-sovereign-edition',
  'agave-obsidian-edition',
] as const;

export const CANONICAL_ARTICLE_SLUGS = [
  'luxury-spirits-craftsmanship-quality',
  'vodka-whisky-rum-gin-guide',
  'premium-spirits-brand-packaging',
  'house-of-varelion',
  'varelion-crest-design',
] as const;

export const CANONICAL_LEGAL_DOCS = [
  'privacy',
  'terms',
  'cookies',
  'responsible-drinking',
] as const;

export const ALL_VALID_CANONICAL_PATHS: ReadonlySet<string> = new Set<string>([
  ...CANONICAL_STATIC_PATHS,
  ...CANONICAL_PRODUCT_SLUGS.map((slug) => `/collection/${slug}`),
  ...CANONICAL_ARTICLE_SLUGS.map((slug) => `/journal/${slug}`),
  ...CANONICAL_LEGAL_DOCS.map((doc) => `/legal/${doc}`),
]);

/**
 * HTTP 301 Permanent Redirects — retired slugs, legacy paths, and permanent aliases.
 */
export const PERMANENT_PATH_REDIRECTS: Record<string, string> = {
  // Common top-level aliases
  '/home': '/',
  '/index.html': '/',
  '/about': '/house',
  '/about-us': '/house',
  '/the-house': '/house',
  '/products': '/collection',
  '/spirits': '/collection',
  '/blog': '/journal',

  // Legacy product dossier slugs -> short descriptive canonical slugs
  '/collection/varelion-vodka-crystal-edition': '/collection/vodka-crystal-edition',
  '/collection/varelion-whisky-royal-reserve': '/collection/whisky-royal-reserve',
  '/collection/varelion-rum-imperial-reserve': '/collection/rum-imperial-reserve',
  '/collection/varelion-gin-botanical-edition': '/collection/gin-botanical-edition',
  '/collection/varelion-brandy-sovereign-edition': '/collection/brandy-sovereign-edition',
  '/collection/varelion-agave-obsidian-edition': '/collection/agave-obsidian-edition',

  // Short spirit category aliases -> canonical product dossiers
  '/vodka': '/collection/vodka-crystal-edition',
  '/collection/vodka': '/collection/vodka-crystal-edition',
  '/whisky': '/collection/whisky-royal-reserve',
  '/collection/whisky': '/collection/whisky-royal-reserve',
  '/rum': '/collection/rum-imperial-reserve',
  '/collection/rum': '/collection/rum-imperial-reserve',
  '/gin': '/collection/gin-botanical-edition',
  '/collection/gin': '/collection/gin-botanical-edition',
  '/brandy': '/collection/brandy-sovereign-edition',
  '/collection/brandy': '/collection/brandy-sovereign-edition',
  '/agave': '/collection/agave-obsidian-edition',
  '/collection/agave': '/collection/agave-obsidian-edition',

  // Legacy journal article slugs -> short descriptive canonical slugs
  '/journal/the-art-of-luxury-spirits-craftsmanship-and-quality':
    '/journal/luxury-spirits-craftsmanship-quality',
  '/journal/vodka-whisky-rum-and-gin-four-major-spirits-categories':
    '/journal/vodka-whisky-rum-gin-guide',
  '/journal/what-defines-a-premium-spirits-brand-packaging-identity-craftsmanship':
    '/journal/premium-spirits-brand-packaging',
  '/journal/introducing-the-house-of-varelion': '/journal/house-of-varelion',
  '/journal/anatomy-of-the-varelion-crest': '/journal/varelion-crest-design',
};

/**
 * HTTP 307 Temporary Redirects — pre-release convenience routes pending dedicated sections
 * (e.g. licensed commerce, dedicated press room, or distributor portal).
 */
export const TEMPORARY_PATH_REDIRECTS: Record<string, string> = {
  '/shop': '/collection',
  '/store': '/collection',
  '/reserves': '/collection',
  '/press': '/contact',
  '/media': '/contact',
  '/trade': '/contact',
  '/distributors': '/contact',
};

export function normalizePathname(pathname: string): string {
  const lowered = pathname.trim().toLowerCase();
  const collapsed = lowered.replace(/\/{2,}/g, '/');
  if (collapsed === '/' || collapsed === '') return '/';
  return collapsed.replace(/\/+$/, '');
}
