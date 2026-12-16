import { CANONICAL_ORIGIN, normalizeCanonicalOrigin } from './routeManifest';

export interface RouteHeadMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogType: 'website' | 'article';
}

/**
 * Asset-free SEO head registry for all 21 indexable canonical VARELION pages.
 * Used by Vite static pre-rendering (`dist/`), Express server HTML injection,
 * and cross-checked against `seoKeywords.ts`, `products.ts`, `journal.ts`,
 * and `siteConfig.ts`.
 */
export const ROUTE_SEO_REGISTRY: Record<string, RouteHeadMetadata> = {
  '/': {
    title: 'VARELION — International Luxury Spirits House',
    description:
      'Discover VARELION, an international luxury spirits house presenting a curated collection of architectural Vodka, Whisky, Rum, Gin, and House Reserve editions.',
    keywords: [
      'luxury spirits house',
      'premium luxury spirits collection',
      'international luxury spirits brand',
      'The House of VARELION',
    ],
    ogType: 'website',
  },
  '/house': {
    title: 'The House of VARELION | Luxury Spirits Philosophy',
    description:
      'Explore The House of VARELION, our heraldic V crest, architectural restraint, and verified quality standards shaping a modern international spirits house.',
    keywords: [
      'luxury spirits house',
      'what defines a premium spirits brand',
      'luxury spirits brand identity',
      'VARELION heraldic crest',
    ],
    ogType: 'website',
  },
  '/collection': {
    title: 'The Collection | Premium Luxury Spirits by VARELION',
    description:
      'Explore the VARELION luxury spirits collection across Vodka, Whisky, Rum, Gin, Brandy, and Agave Spirit—each presented in a sculpted architectural decanter.',
    keywords: [
      'premium luxury spirits collection',
      'luxury spirits house',
      'luxury vodka whisky rum gin',
      'architectural luxury spirit bottles',
    ],
    ogType: 'website',
  },
  '/collection/vodka-crystal-edition': {
    title: 'VARELION Vodka | The Crystal Edition Luxury Bottle',
    description:
      'Discover VARELION Vodka The Crystal Edition—an architectural luxury vodka presented in extra-flint clear glass with a matte obsidian label and gold crest.',
    keywords: [
      'architectural luxury vodka bottle design',
      'VARELION Vodka The Crystal Edition',
      'premium luxury spirits collection',
      'crystal clear luxury vodka vessel',
    ],
    ogType: 'website',
  },
  '/collection/whisky-royal-reserve': {
    title: 'VARELION Whisky | The Royal Reserve Luxury Decanter',
    description:
      'Explore VARELION Whisky The Royal Reserve—a square-shouldered crystal decanter framing rich amber spirit with an embossed heraldic crest and metal stopper.',
    keywords: [
      'square shouldered luxury whisky decanter',
      'VARELION Whisky The Royal Reserve',
      'luxury whisky decanter presentation',
      'premium luxury spirits collection',
    ],
    ogType: 'website',
  },
  '/collection/rum-imperial-reserve': {
    title: 'VARELION Rum | The Imperial Reserve Sculpted Bottle',
    description:
      'Discover VARELION Rum The Imperial Reserve—sculpted fluted glass showcasing mahogany-amber spirit, finished with muted bronze metalwork and a V medallion.',
    keywords: [
      'sculpted glass luxury reserve rum bottle',
      'VARELION Rum The Imperial Reserve',
      'luxury amber rum bottle design',
      'premium luxury spirits collection',
    ],
    ogType: 'website',
  },
  '/collection/gin-botanical-edition': {
    title: 'VARELION Gin | The Botanical Edition Emerald Bottle',
    description:
      'Explore VARELION Gin The Botanical Edition—deep emerald faceted glass etched with antique-gold botanical linework and a slender vertical matte obsidian label.',
    keywords: [
      'emerald glass botanical luxury gin',
      'VARELION Gin The Botanical Edition',
      'luxury botanical gin bottle design',
      'premium luxury spirits collection',
    ],
    ogType: 'website',
  },
  '/collection/brandy-sovereign-edition': {
    title: 'VARELION Brandy | The Sovereign Edition Decanter',
    description:
      'Discover VARELION Brandy The Sovereign Edition—a House Reserve faceted crystal decanter crowned with an obsidian collar and antique-gold crest medallion.',
    keywords: [
      'faceted crystal luxury brandy decanter',
      'VARELION Brandy The Sovereign Edition',
      'luxury reserve spirit decanter',
      'premium luxury spirits collection',
    ],
    ogType: 'website',
  },
  '/collection/agave-obsidian-edition': {
    title: 'VARELION Agave Spirit | The Obsidian Ceramic Vessel',
    description:
      'Explore VARELION Agave Spirit The Obsidian Edition—a matte fluted black ceramic House Reserve bottle finished with champagne-gold inlays and bronze stopper.',
    keywords: [
      'matte obsidian ceramic luxury agave bottle',
      'VARELION Agave Spirit The Obsidian Edition',
      'heavy glass vs ceramic luxury spirits bottles',
      'premium luxury spirits collection',
    ],
    ogType: 'website',
  },
  '/craftsmanship': {
    title: 'Craftsmanship & Bottle Design Standards | VARELION',
    description:
      'Discover VARELION craftsmanship standards spanning material selection, strict quality governance, architectural bottle design, weighted closures, and packaging.',
    keywords: [
      'luxury spirits quality control standards',
      'luxury spirits craftsmanship',
      'luxury spirits packaging design',
      'architectural bottle design',
    ],
    ogType: 'website',
  },
  '/journal': {
    title: 'The Journal | Luxury Spirits Education & Design | VARELION',
    description:
      'Read in-depth guides on luxury spirits craftsmanship, vodka, whisky, rum, and gin categories, and premium packaging design from The House of VARELION.',
    keywords: [
      'luxury spirits craftsmanship',
      'vodka whisky rum gin differences',
      'luxury spirits packaging design',
      'types of base spirits explained',
    ],
    ogType: 'website',
  },
  '/journal/luxury-spirits-craftsmanship-quality': {
    title: 'The Art of Luxury Spirits Craftsmanship & Quality | VARELION',
    description:
      'Learn what defines luxury spirits craftsmanship and quality—from agricultural raw materials and distillation heart cuts to oak maturation and glass balance.',
    keywords: [
      'luxury spirits craftsmanship',
      'what makes a luxury spirit high quality',
      'how distillation cuts affect spirit quality',
      'luxury spirits quality control standards',
    ],
    ogType: 'article',
  },
  '/journal/vodka-whisky-rum-gin-guide': {
    title: 'Vodka, Whisky, Rum & Gin: Four Spirits Explained | VARELION',
    description:
      'Compare vodka, whisky, rum, and gin in our complete spirits guide covering raw ingredients, pot and column distillation, oak maturation, and serving ritual.',
    keywords: [
      'vodka whisky rum gin differences',
      'types of base spirits explained',
      'molasses vs sugarcane juice rum difference',
      'four major spirits categories guide',
    ],
    ogType: 'article',
  },
  '/journal/premium-spirits-brand-packaging': {
    title: 'What Defines a Premium Spirits Brand & Packaging? | VARELION',
    description:
      'Explore what defines a premium spirits brand through luxury packaging design, heavy glass versus ceramic vessels, typographic restraint, and true governance.',
    keywords: [
      'luxury spirits packaging design',
      'what defines a premium spirits brand',
      'heavy glass vs ceramic luxury spirits bottles',
      'luxury spirits brand identity',
    ],
    ogType: 'article',
  },
  '/journal/house-of-varelion': {
    title: 'Introducing The House of VARELION | Brand Dispatch',
    description:
      'Read an introduction to The House of VARELION, exploring our architectural restraint, cohesive visual codes, and long-term vision across six spirit editions.',
    keywords: [
      'luxury spirits house',
      'The House of VARELION',
      'premium luxury spirits collection',
    ],
    ogType: 'article',
  },
  '/journal/varelion-crest-design': {
    title: 'Anatomy of the VARELION Heraldic Crest | Design Note',
    description:
      'Discover the geometric discipline behind the VARELION heraldic shield and original interlocking V monogram crafted for crisp clarity across glass and metal.',
    keywords: [
      'luxury spirits brand identity',
      'VARELION heraldic crest',
      'minimalist luxury monogram design',
    ],
    ogType: 'article',
  },
  '/contact': {
    title: 'Contact VARELION | Distributor, Trade & Media Enquiries',
    description:
      'Connect with The House of VARELION for international luxury spirits distributor enquiries, hospitality partnerships, supplier introductions, and media press.',
    keywords: [
      'international luxury spirits distributor enquiry',
      'luxury spirits trade partnerships',
      'VARELION media enquiries',
      'luxury spirits supplier enquiries',
    ],
    ogType: 'website',
  },
  '/legal/privacy': {
    title: 'Privacy Policy | The House of VARELION',
    description:
      'Read the VARELION Privacy Policy detailing enquiry data stewardship, local age-gate storage preferences, data retention standards, and your privacy rights.',
    keywords: ['VARELION privacy policy', 'luxury spirits house data governance'],
    ogType: 'website',
  },
  '/legal/terms': {
    title: 'Terms and Conditions | The House of VARELION',
    description:
      'Review The House of VARELION Terms and Conditions covering legal drinking age access, intellectual property protections, and brand showcase disclosures.',
    keywords: ['VARELION terms and conditions', 'legal drinking age access terms'],
    ogType: 'website',
  },
  '/legal/cookies': {
    title: 'Cookie Policy | The House of VARELION',
    description:
      'Learn how The House of VARELION uses essential browser storage solely for jurisdiction and legal drinking age verification without advertising trackers.',
    keywords: ['VARELION cookie policy', 'age gate storage preferences'],
    ogType: 'website',
  },
  '/legal/responsible-drinking': {
    title: 'Responsible Drinking Charter | The House of VARELION',
    description:
      'Read the VARELION Responsible Drinking Charter outlining our commitment to legal drinking age verification, moderation, adult choice, and independent support.',
    keywords: ['responsible drinking standards', 'adult responsible spirits enjoyment'],
    ogType: 'website',
  },
};

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Dynamically populates a single self-referencing HTTPS canonical tag and
 * matching title/description/OpenGraph metadata into an HTML document based on
 * the requested route path. Prevents duplicate or conflicting canonical tags.
 */
export function applyRouteHeadToHtml(
  html: string,
  canonicalPath: string,
  rawOrigin: string = CANONICAL_ORIGIN
): string {
  const meta = ROUTE_SEO_REGISTRY[canonicalPath] ?? ROUTE_SEO_REGISTRY['/'];
  const normalizedOrigin = normalizeCanonicalOrigin(rawOrigin);
  const normalizedPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
  const canonicalUrl = `${normalizedOrigin}${normalizedPath}`;

  const escapedTitle = escapeHtmlText(meta.title);
  const escapedTitleAttr = escapeHtmlAttr(meta.title);
  const escapedDesc = escapeHtmlAttr(meta.description);
  const escapedKeywords = escapeHtmlAttr(meta.keywords.join(', '));
  const escapedCanonical = escapeHtmlAttr(canonicalUrl);

  // Remove any pre-existing canonical, sitemap, or og:url tags to guarantee zero duplicates
  let result = html
    .replace(/\s*<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/\s*<link\s+rel="sitemap"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+property="og:url"[^>]*\/?>/gi, '');

  result = result
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/?>/i,
      `<meta name="description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?\/?>/i,
      `<meta name="keywords" content="${escapedKeywords}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="index, follow" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${meta.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/?>/i,
      `<meta property="og:title" content="${escapedTitleAttr}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/?>/i,
      `<meta property="og:description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
      `<meta name="twitter:title" content="${escapedTitleAttr}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
      `<meta name="twitter:description" content="${escapedDesc}" />`
    );

  // Inject exactly one self-referencing canonical tag, sitemap link, and og:url immediately before </head>
  const escapedSitemapUrl = escapeHtmlAttr(`${normalizedOrigin}/sitemap.xml`);
  const canonicalSnippet = `    <link rel="canonical" href="${escapedCanonical}" />\n    <link rel="sitemap" type="application/xml" title="Sitemap" href="${escapedSitemapUrl}" />\n    <meta property="og:url" content="${escapedCanonical}" />\n  </head>`;
  return result.replace(/<\/head>/i, canonicalSnippet);
}

/**
 * Strips all canonical / og:url tags and enforces noindex, follow for 404 responses.
 */
export function applyNotFoundHeadToHtml(html: string): string {
  const notFoundTitle = '404 — Page Not Found | VARELION';
  const notFoundDescription =
    'The requested page on The House of VARELION could not be found. Return to Home or explore The Collection, Journal, and Contact.';

  return html
    .replace(/\s*<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+property="og:url"[^>]*\/?>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${notFoundTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/?>/i,
      `<meta name="description" content="${notFoundDescription}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="noindex, follow" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/?>/i,
      `<meta property="og:title" content="${notFoundTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/?>/i,
      `<meta property="og:description" content="${notFoundDescription}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
      `<meta name="twitter:title" content="${notFoundTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
      `<meta name="twitter:description" content="${notFoundDescription}" />`
    );
}
