import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { PageRoute } from '../data/siteConfig';
import { routeToPath } from '../utils/routes';

interface SpaLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onAfterNavigate?: () => void;
  children: ReactNode;
}

/**
 * Semantic crawlable internal anchor link that preserves native browser
 * open-in-new-tab shortcuts while performing instant SPA routing on standard clicks.
 */
export function SpaLink({
  route,
  onNavigate,
  onAfterNavigate,
  children,
  ...rest
}: SpaLinkProps) {
  const href = routeToPath(route);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
    onAfterNavigate?.();
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
