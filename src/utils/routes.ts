import type { PageRoute } from '../data/siteConfig';

/**
 * Permanent 301 redirect map from legacy or alias paths to clean,
 * short, lowercase, hyphenated canonical URLs.
 */
export const LEGACY_PATH_REDIRECTS: Record<string, string> = {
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

export function normalizePathname(pathname: string): string {
  const lowered = pathname.trim().toLowerCase();
  const collapsed = lowered.replace(/\/{2,}/g, '/');
  if (collapsed === '/' || collapsed === '') return '/';
  return collapsed.replace(/\/+$/, '');
}

export function resolveCanonicalPath(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return LEGACY_PATH_REDIRECTS[normalized] ?? normalized;
}

export function routeToPath(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'house':
      return '/house';
    case 'collection':
      return '/collection';
    case 'product':
      return `/collection/${route.slug}`;
    case 'craftsmanship':
      return '/craftsmanship';
    case 'journal':
      return '/journal';
    case 'article':
      return `/journal/${route.slug}`;
    case 'contact':
      return '/contact';
    case 'legal':
      return `/legal/${route.doc}`;
  }
}

export function buildCanonicalUrl(route: PageRoute, origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const path = routeToPath(route);
  return `${cleanOrigin}${path}`;
}
