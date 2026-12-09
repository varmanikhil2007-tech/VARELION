import type { PageRoute } from '../data/siteConfig';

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
