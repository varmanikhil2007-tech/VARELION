import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  JURISDICTIONS,
  type JurisdictionConfig,
  type LegalDocId,
  type PageRoute,
} from './data/siteConfig';
import { BOTTLE_IMAGES } from './assets/images';
import {
  CANONICAL_ARTICLE_SLUGS,
  CANONICAL_LEGAL_DOCS,
  CANONICAL_PRODUCT_SLUGS,
} from './utils/routeManifest';
import {
  buildCanonicalUrl,
  normalizeCanonicalOrigin,
  resolveCanonicalPath,
  routeToPath,
} from './utils/routes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AgeGateModal } from './components/AgeGateModal';
import { HomePage } from './pages/HomePage';

// Code-split secondary routes so initial load downloads only the active view
const HousePage = lazy(() =>
  import('./pages/HousePage').then((m) => ({ default: m.HousePage }))
);
const CollectionPage = lazy(() =>
  import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CraftsmanshipPage = lazy(() =>
  import('./pages/CraftsmanshipPage').then((m) => ({ default: m.CraftsmanshipPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const AGE_STORAGE_KEY = 'varelion_age_verified_v1';

const PRODUCT_SLUG_SET = new Set<string>(CANONICAL_PRODUCT_SLUGS);
const ARTICLE_SLUG_SET = new Set<string>(CANONICAL_ARTICLE_SLUGS);
const LEGAL_DOC_SET = new Set<string>(CANONICAL_LEGAL_DOCS);

const ROUTE_OG_IMAGES: Record<string, { src: string; alt: string }> = {
  '/collection/vodka-crystal-edition': {
    src: BOTTLE_IMAGES.vodka,
    alt: 'VARELION Vodka The Crystal Edition heavy clear glass bottle',
  },
  '/collection/whisky-royal-reserve': {
    src: BOTTLE_IMAGES.whisky,
    alt: 'VARELION Whisky The Royal Reserve square-shouldered crystal decanter',
  },
  '/collection/rum-imperial-reserve': {
    src: BOTTLE_IMAGES.rum,
    alt: 'VARELION Rum The Imperial Reserve fluted heavy glass bottle',
  },
  '/collection/gin-botanical-edition': {
    src: BOTTLE_IMAGES.gin,
    alt: 'VARELION Gin The Botanical Edition emerald faceted glass bottle',
  },
  '/collection/brandy-sovereign-edition': {
    src: BOTTLE_IMAGES.brandy,
    alt: 'VARELION Brandy The Sovereign Edition faceted crystal decanter',
  },
  '/collection/agave-obsidian-edition': {
    src: BOTTLE_IMAGES.agave,
    alt: 'VARELION Agave Spirit The Obsidian Edition matte black ceramic vessel',
  },
  '/journal/luxury-spirits-craftsmanship-quality': {
    src: BOTTLE_IMAGES.whisky,
    alt: 'VARELION Whisky The Royal Reserve crystal decanter',
  },
  '/journal/vodka-whisky-rum-gin-guide': {
    src: BOTTLE_IMAGES.gin,
    alt: 'VARELION Gin The Botanical Edition emerald bottle',
  },
  '/journal/premium-spirits-brand-packaging': {
    src: BOTTLE_IMAGES.agave,
    alt: 'VARELION Agave Spirit The Obsidian Edition ceramic bottle',
  },
  '/journal/house-of-varelion': {
    src: BOTTLE_IMAGES.vodka,
    alt: 'VARELION Vodka The Crystal Edition clear glass bottle',
  },
  '/journal/varelion-crest-design': {
    src: BOTTLE_IMAGES.brandy,
    alt: 'VARELION Brandy The Sovereign Edition faceted decanter',
  },
};

interface StoredVerification {
  verified: boolean;
  jurisdictionCode: string;
}

function parsePathToRoute(pathname: string): PageRoute {
  const clean = resolveCanonicalPath(pathname);
  if (clean === '/') return { page: 'home' };
  if (clean === '/house') return { page: 'house' };
  if (clean === '/collection') return { page: 'collection' };
  if (clean.startsWith('/collection/')) {
    const slug = clean.slice('/collection/'.length);
    if (PRODUCT_SLUG_SET.has(slug)) {
      return { page: 'product', slug };
    }
    return { page: 'not-found' };
  }
  if (clean === '/craftsmanship') return { page: 'craftsmanship' };
  if (clean === '/journal') return { page: 'journal' };
  if (clean.startsWith('/journal/')) {
    const slug = clean.slice('/journal/'.length);
    if (ARTICLE_SLUG_SET.has(slug)) {
      return { page: 'article', slug };
    }
    return { page: 'not-found' };
  }
  if (clean === '/contact') return { page: 'contact' };
  if (clean.startsWith('/legal/')) {
    const doc = clean.slice('/legal/'.length);
    if (LEGAL_DOC_SET.has(doc)) {
      return { page: 'legal', doc: doc as LegalDocId };
    }
    return { page: 'not-found' };
  }
  return { page: 'not-found' };
}

const NOT_FOUND_SEO = {
  title: '404 — Page Not Found | VARELION',
  description:
    'The requested page on The House of VARELION could not be found. Return to Home or explore The Collection, Journal, and Contact.',
  keywords: ['luxury spirits house', 'premium luxury spirits collection'],
};

function readStoredVerification(): StoredVerification {
  try {
    const raw =
      window.localStorage.getItem(AGE_STORAGE_KEY) ||
      window.sessionStorage.getItem(AGE_STORAGE_KEY);
    if (!raw) return { verified: false, jurisdictionCode: 'UK' };
    const parsed = JSON.parse(raw) as Partial<StoredVerification>;
    const validCode = JURISDICTIONS.some((j) => j.code === parsed.jurisdictionCode)
      ? (parsed.jurisdictionCode as string)
      : 'UK';
    return { verified: Boolean(parsed.verified), jurisdictionCode: validCode };
  } catch {
    return { verified: false, jurisdictionCode: 'UK' };
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    parsePathToRoute(window.location.pathname)
  );
  const [verification, setVerification] = useState<StoredVerification>(() =>
    readStoredVerification()
  );

  const activeJurisdiction =
    JURISDICTIONS.find((j) => j.code === verification.jurisdictionCode) ??
    JURISDICTIONS[0];

  const navigate = useCallback((nextRoute: PageRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathToRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Enforce canonical URL path on valid routes (never rewrite 404 URLs to Home),
  // and sync dynamic SEO title, description, robots, canonical, and OpenGraph metadata.
  useEffect(() => {
    let cancelled = false;
    const isNotFound = route.page === 'not-found';
    if (!isNotFound) {
      const canonicalPath = routeToPath(route);
      if (window.location.pathname !== canonicalPath) {
        window.history.replaceState(null, '', `${canonicalPath}${window.location.hash}`);
      }
    }

    const applyHead = (seo: { title: string; description: string; keywords: string[] }) => {
      if (cancelled) return;
      document.title = seo.title;

      const setMeta = (selector: string, content: string, createAttr?: [string, string]) => {
        let el = document.querySelector(selector);
        if (!el && createAttr) {
          el = document.createElement('meta');
          el.setAttribute(createAttr[0], createAttr[1]);
          document.head.appendChild(el);
        }
        if (el) el.setAttribute('content', content);
      };

      setMeta('meta[name="description"]', seo.description, ['name', 'description']);
      setMeta('meta[name="keywords"]', seo.keywords.join(', '), ['name', 'keywords']);
      setMeta(
        'meta[name="robots"]',
        isNotFound ? 'noindex, follow' : 'index, follow',
        ['name', 'robots']
      );
      setMeta('meta[property="og:type"]', route.page === 'article' ? 'article' : 'website');
      setMeta('meta[property="og:title"]', seo.title);
      setMeta('meta[property="og:description"]', seo.description);
      setMeta('meta[name="twitter:title"]', seo.title);
      setMeta('meta[name="twitter:description"]', seo.description);

      const canonicalOrigin = normalizeCanonicalOrigin(window.location.origin);
      const canonicalUrl = buildCanonicalUrl(route, window.location.origin);

      const existingCanonicals = Array.from(
        document.querySelectorAll('link[rel="canonical"]')
      );
      const existingOgUrls = Array.from(
        document.querySelectorAll('meta[property="og:url"]')
      );

      if (canonicalUrl) {
        let primaryCanonical = existingCanonicals[0];
        if (!primaryCanonical) {
          primaryCanonical = document.createElement('link');
          primaryCanonical.setAttribute('rel', 'canonical');
          document.head.appendChild(primaryCanonical);
        }
        primaryCanonical.setAttribute('href', canonicalUrl);
        existingCanonicals.slice(1).forEach((dup) => dup.remove());

        let primaryOgUrl = existingOgUrls[0];
        if (!primaryOgUrl) {
          primaryOgUrl = document.createElement('meta');
          primaryOgUrl.setAttribute('property', 'og:url');
          document.head.appendChild(primaryOgUrl);
        }
        primaryOgUrl.setAttribute('content', canonicalUrl);
        existingOgUrls.slice(1).forEach((dup) => dup.remove());
      } else {
        existingCanonicals.forEach((el) => el.remove());
        existingOgUrls.forEach((el) => el.remove());
      }

      const routePath = routeToPath(route);
      const ogImageInfo = ROUTE_OG_IMAGES[routePath];
      if (ogImageInfo) {
        const absoluteImageUrl = new URL(ogImageInfo.src, canonicalOrigin).toString();
        setMeta('meta[property="og:image"]', absoluteImageUrl, ['property', 'og:image']);
        setMeta('meta[name="twitter:image"]', absoluteImageUrl, ['name', 'twitter:image']);
        setMeta('meta[property="og:image:alt"]', ogImageInfo.alt, ['property', 'og:image:alt']);
      }
    };

    if (isNotFound) {
      applyHead(NOT_FOUND_SEO);
    } else {
      import('./utils/seoRegistry').then(({ ROUTE_SEO_REGISTRY }) => {
        const path = routeToPath(route);
        const meta = ROUTE_SEO_REGISTRY[path] ?? ROUTE_SEO_REGISTRY['/'];
        applyHead({
          title: meta.title,
          description: meta.description,
          keywords: meta.keywords,
        });
      });
    }

    return () => {
      cancelled = true;
    };
  }, [route]);

  const handleAgeVerified = (jurisdiction: JurisdictionConfig, remember: boolean) => {
    const payload: StoredVerification = {
      verified: true,
      jurisdictionCode: jurisdiction.code,
    };
    try {
      window.localStorage.removeItem(AGE_STORAGE_KEY);
      window.sessionStorage.removeItem(AGE_STORAGE_KEY);
      const storage = remember ? window.localStorage : window.sessionStorage;
      storage.setItem(AGE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Proceed gracefully if storage is restricted in iframe context
    }
    setVerification(payload);
  };

  const handleResetAgeGate = () => {
    try {
      window.localStorage.removeItem(AGE_STORAGE_KEY);
      window.sessionStorage.removeItem(AGE_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setVerification((prev) => ({ ...prev, verified: false }));
  };

  if (!verification.verified && route.page !== 'not-found') {
    return (
      <AgeGateModal
        initialJurisdictionCode={verification.jurisdictionCode}
        onVerified={handleAgeVerified}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-[#EEE9DC]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div
              className="min-h-screen bg-[#080808]"
              aria-busy="true"
              aria-label="Loading page"
            />
          }
        >
          {route.page === 'home' && <HomePage onNavigate={navigate} />}
          {route.page === 'house' && <HousePage onNavigate={navigate} />}
          {route.page === 'collection' && <CollectionPage onNavigate={navigate} />}
          {route.page === 'product' && (
            <ProductDetailPage
              slug={route.slug}
              jurisdiction={activeJurisdiction}
              onNavigate={navigate}
            />
          )}
          {route.page === 'craftsmanship' && (
            <CraftsmanshipPage onNavigate={navigate} />
          )}
          {route.page === 'journal' && <JournalPage onNavigate={navigate} />}
          {route.page === 'article' && (
            <JournalPage articleSlug={route.slug} onNavigate={navigate} />
          )}
          {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
          {route.page === 'legal' && (
            <LegalPage docId={route.doc} onNavigate={navigate} />
          )}
          {route.page === 'not-found' && (
            <NotFoundPage
              missingPath={window.location.pathname}
              onNavigate={navigate}
            />
          )}
        </Suspense>
      </main>

      <Footer
        jurisdiction={activeJurisdiction}
        onNavigate={navigate}
        onResetAgeGate={handleResetAgeGate}
      />
    </div>
  );
}
