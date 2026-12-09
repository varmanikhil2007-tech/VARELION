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
import {
  ARTICLE_SEO_KEYWORDS,
  LEGAL_SEO_KEYWORDS,
  PAGE_SEO_MAP,
  PRODUCT_SEO_KEYWORDS,
  SITE_PRIMARY_KEYWORDS,
} from './data/seoKeywords';
import {
  buildCanonicalUrl,
  resolveCanonicalPath,
  routeToPath,
} from './utils/routes';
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
  const clean = resolveCanonicalPath(pathname);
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

function getSeoForRoute(route: PageRoute): {
  title: string;
  description: string;
  keywords: string[];
} {
  switch (route.page) {
    case 'home':
    case 'house':
    case 'collection':
    case 'craftsmanship':
    case 'journal':
    case 'contact': {
      const meta = PAGE_SEO_MAP[route.page];
      return {
        title: meta.title,
        description: meta.description,
        keywords: [meta.primaryKeyword, ...meta.secondaryKeywords],
      };
    }
    case 'product': {
      const product = getProductBySlug(route.slug);
      if (product) {
        const kw = PRODUCT_SEO_KEYWORDS[product.slug];
        return {
          title: product.seoTitle,
          description: product.seoDescription,
          keywords: kw
            ? [kw.primaryKeyword, ...kw.secondaryKeywords]
            : [...SITE_PRIMARY_KEYWORDS, product.name],
        };
      }
      return {
        title: PAGE_SEO_MAP.collection.title,
        description: PAGE_SEO_MAP.collection.description,
        keywords: [
          PAGE_SEO_MAP.collection.primaryKeyword,
          ...PAGE_SEO_MAP.collection.secondaryKeywords,
        ],
      };
    }
    case 'article': {
      const article = getArticleBySlug(route.slug);
      if (article) {
        const kw = ARTICLE_SEO_KEYWORDS[article.slug];
        return {
          title: article.seoTitle,
          description: article.seoDescription,
          keywords: kw
            ? [kw.primaryKeyword, ...kw.secondaryKeywords]
            : [...SITE_PRIMARY_KEYWORDS, article.category],
        };
      }
      return {
        title: PAGE_SEO_MAP.journal.title,
        description: PAGE_SEO_MAP.journal.description,
        keywords: [
          PAGE_SEO_MAP.journal.primaryKeyword,
          ...PAGE_SEO_MAP.journal.secondaryKeywords,
        ],
      };
    }
    case 'legal': {
      const doc = LEGAL_DOCUMENTS[route.doc];
      return {
        title: doc.seoTitle,
        description: doc.seoDescription,
        keywords: LEGAL_SEO_KEYWORDS[route.doc],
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

  // Enforce canonical URL path (redirects legacy slugs, aliases, uppercase, or trailing slashes)
  // and sync dynamic SEO title, description, keywords, robots, OpenGraph, and Product JSON-LD
  useEffect(() => {
    const canonicalPath = routeToPath(route);
    if (window.location.pathname !== canonicalPath) {
      window.history.replaceState(null, '', `${canonicalPath}${window.location.hash}`);
    }

    const { title, description, keywords } = getSeoForRoute(route);
    document.title = title;

    const setMeta = (selector: string, content: string, createAttr?: [string, string]) => {
      let el = document.querySelector(selector);
      if (!el && createAttr) {
        el = document.createElement('meta');
        el.setAttribute(createAttr[0], createAttr[1]);
        document.head.appendChild(el);
      }
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description, ['name', 'description']);
    setMeta('meta[name="keywords"]', keywords.join(', '), ['name', 'keywords']);
    setMeta('meta[name="robots"]', 'index, follow', ['name', 'robots']);
    setMeta('meta[property="og:type"]', route.page === 'article' ? 'article' : 'website');
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonicalUrl = buildCanonicalUrl(route, window.location.origin);
    setMeta('meta[property="og:url"]', canonicalUrl, ['property', 'og:url']);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Sync dynamic OpenGraph & Twitter image metadata for product and article pages
    let activeImage: string | undefined;
    let activeImageAlt: string | undefined;
    if (route.page === 'product') {
      const product = getProductBySlug(route.slug);
      if (product) {
        activeImage = product.image;
        activeImageAlt = product.imageAlt;
      }
    } else if (route.page === 'article') {
      const article = getArticleBySlug(route.slug);
      if (article) {
        activeImage = article.image;
        activeImageAlt = article.imageAlt;
      }
    }

    if (activeImage) {
      const absoluteImageUrl = new URL(activeImage, window.location.origin).toString();
      setMeta('meta[property="og:image"]', absoluteImageUrl, ['property', 'og:image']);
      setMeta('meta[name="twitter:image"]', absoluteImageUrl, ['name', 'twitter:image']);
      if (activeImageAlt) {
        setMeta('meta[property="og:image:alt"]', activeImageAlt, ['property', 'og:image:alt']);
      }
    }

    // Inject Schema.org Product structured data on dedicated product dossier routes
    const existingProductLd = document.getElementById('varelion-product-jsonld');
    if (existingProductLd) existingProductLd.remove();

    if (route.page === 'product') {
      const product = getProductBySlug(route.slug);
      if (product) {
        const script = document.createElement('script');
        script.id = 'varelion-product-jsonld';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${product.name} — ${product.edition}`,
          category: product.category,
          description: product.seoDescription,
          brand: {
            '@type': 'Brand',
            name: 'VARELION',
          },
          url: canonicalUrl,
          image: new URL(product.image, window.location.origin).toString(),
        });
        document.head.appendChild(script);
      }
    }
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
                {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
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
