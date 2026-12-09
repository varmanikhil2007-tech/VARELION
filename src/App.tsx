import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  JURISDICTIONS,
  LEGAL_DOCUMENTS,
  type JurisdictionConfig,
  type LegalDocId,
  type PageRoute,
} from './data/siteConfig';
import { getProductBySlug } from './data/products';
import { getArticleBySlug } from './data/journal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AgeGateModal } from './components/AgeGateModal';
import { HomePage } from './pages/HomePage';
import { HousePage } from './pages/HousePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CraftsmanshipPage } from './pages/CraftsmanshipPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const AGE_STORAGE_KEY = 'varelion_age_verified_v1';

interface StoredVerification {
  verified: boolean;
  jurisdictionCode: string;
}

function parsePathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home' };
  if (clean === '/house') return { page: 'house' };
  if (clean === '/collection') return { page: 'collection' };
  if (clean.startsWith('/collection/')) {
    const slug = clean.slice('/collection/'.length);
    if (getProductBySlug(slug)) {
      return { page: 'product', slug };
    }
    return { page: 'collection' };
  }
  if (clean === '/craftsmanship') return { page: 'craftsmanship' };
  if (clean === '/journal') return { page: 'journal' };
  if (clean.startsWith('/journal/')) {
    const slug = clean.slice('/journal/'.length);
    if (getArticleBySlug(slug)) {
      return { page: 'article', slug };
    }
    return { page: 'journal' };
  }
  if (clean === '/contact') return { page: 'contact' };
  if (clean.startsWith('/legal/')) {
    const doc = clean.slice('/legal/'.length) as LegalDocId;
    if (doc in LEGAL_DOCUMENTS) {
      return { page: 'legal', doc };
    }
  }
  return { page: 'home' };
}

function routeToPath(route: PageRoute): string {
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

function getSeoForRoute(route: PageRoute): { title: string; description: string } {
  switch (route.page) {
    case 'home':
      return {
        title: 'VARELION — The House of VARELION | The Art of Distinction',
        description:
          'A House Defined by Character. Crafted for Distinction. Explore the international luxury spirits collection from The House of VARELION.',
      };
    case 'house':
      return {
        title: 'The House — VARELION | A Different Standard of Distinction',
        description:
          'Discover the brand philosophy, heraldic crest, design discipline, and commitment to quality behind The House of VARELION.',
      };
    case 'collection':
      return {
        title: 'The Collection — VARELION Luxury Spirits',
        description:
          'Explore VARELION Vodka, Whisky, Rum, Gin, and House Reserve decanters crafted with architectural poise and restraint.',
      };
    case 'product': {
      const product = getProductBySlug(route.slug);
      if (product) {
        return {
          title: `${product.name} — ${product.edition} | VARELION`,
          description: `${product.name} (${product.edition}): ${product.shortDescription}`,
        };
      }
      return {
        title: 'The Collection — VARELION Luxury Spirits',
        description: 'Explore the VARELION luxury spirits portfolio.',
      };
    }
    case 'craftsmanship':
      return {
        title: 'Craftsmanship — VARELION | Distinction Is in the Details',
        description:
          'Inside VARELION’s standards for product development, ingredient governance, bottle architecture, and packaging craft.',
      };
    case 'journal':
      return {
        title: 'Journal — VARELION Editorial Dispatches',
        description:
          'Read editorial perspectives on bottle architecture, spirits education, brand announcements, and design inspiration from The House of VARELION.',
      };
    case 'article': {
      const article = getArticleBySlug(route.slug);
      if (article) {
        return {
          title: `${article.title} | VARELION Journal`,
          description: article.excerpt,
        };
      }
      return {
        title: 'Journal — VARELION Editorial Dispatches',
        description: 'Editorial perspectives from The House of VARELION.',
      };
    }
    case 'contact':
      return {
        title: 'Contact — The House of VARELION',
        description:
          'Connect with The House of VARELION for general, partnership, distributor, media, and supplier enquiries.',
      };
    case 'legal': {
      const doc = LEGAL_DOCUMENTS[route.doc];
      return {
        title: `${doc.title} — VARELION`,
        description: doc.subtitle,
      };
    }
  }
}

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

  // Sync dynamic SEO title, description, and OpenGraph tags on route transitions
  useEffect(() => {
    const { title, description } = getSeoForRoute(route);
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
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

  const routeKey = routeToPath(route);

  return (
    <MotionConfig reducedMotion="user">
      {!verification.verified ? (
        <AgeGateModal
          initialJurisdictionCode={verification.jurisdictionCode}
          onVerified={handleAgeVerified}
        />
      ) : (
        <div className="flex min-h-screen flex-col bg-[#080808] text-[#EEE9DC]">
          <Navbar currentRoute={route} onNavigate={navigate} />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={routeKey}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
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
                {route.page === 'contact' && <ContactPage />}
                {route.page === 'legal' && (
                  <LegalPage docId={route.doc} onNavigate={navigate} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            jurisdiction={activeJurisdiction}
            onNavigate={navigate}
            onResetAgeGate={handleResetAgeGate}
          />
        </div>
      )}
    </MotionConfig>
  );
}
