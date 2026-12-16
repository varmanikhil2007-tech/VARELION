import type { PageRoute } from '../data/siteConfig';
import {
  ALL_VALID_CANONICAL_PATHS,
  CANONICAL_ORIGIN,
  PERMANENT_PATH_REDIRECTS,
  TEMPORARY_PATH_REDIRECTS,
  normalizeCanonicalOrigin,
  normalizePathname,
} from './routeManifest';

export {
  ALL_VALID_CANONICAL_PATHS,
  CANONICAL_ORIGIN,
  PERMANENT_PATH_REDIRECTS,
  TEMPORARY_PATH_REDIRECTS,
  normalizeCanonicalOrigin,
  normalizePathname,
};

export function resolveCanonicalPath(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return (
    PERMANENT_PATH_REDIRECTS[normalized] ??
    TEMPORARY_PATH_REDIRECTS[normalized] ??
    normalized
  );
}

export function isKnownCanonicalPath(pathname: string): boolean {
  return ALL_VALID_CANONICAL_PATHS.has(normalizePathname(pathname));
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
    case 'not-found':
      return typeof window !== 'undefined' ? window.location.pathname : '/404';
  }
}

export function buildCanonicalUrl(route: PageRoute, rawOrigin?: string): string | null {
  if (route.page === 'not-found') {
    return null;
  }
  const normalizedOrigin = normalizeCanonicalOrigin(rawOrigin);
  const path = routeToPath(route);
  return `${normalizedOrigin}${path}`;
}
