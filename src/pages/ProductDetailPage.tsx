import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import type { JurisdictionConfig, PageRoute } from '../data/siteConfig';
import { buildCanonicalUrl, normalizeCanonicalOrigin } from '../utils/routes';
import { BottleVisual } from '../components/BottleVisual';
import { SpaLink } from '../components/SpaLink';

interface ProductDetailPageProps {
  slug: string;
  jurisdiction: JurisdictionConfig;
  onNavigate: (route: PageRoute) => void;
}

export function ProductDetailPage({
  slug,
  jurisdiction,
  onNavigate,
}: ProductDetailPageProps) {
  const product = getProductBySlug(slug) ?? PRODUCTS[0];
  const currentIndex = PRODUCTS.findIndex((p) => p.slug === product.slug);
  const prevProduct = PRODUCTS[(currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(currentIndex + 1) % PRODUCTS.length];

  useEffect(() => {
    const existingProductLd = document.getElementById('varelion-product-jsonld');
    if (existingProductLd) existingProductLd.remove();

    const canonicalOrigin = normalizeCanonicalOrigin(window.location.origin);
    const canonicalUrl =
      buildCanonicalUrl({ page: 'product', slug: product.slug }, window.location.origin) ??
      `${canonicalOrigin}/collection/${product.slug}`;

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
      image: new URL(product.image, canonicalOrigin).toString(),
    });
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [product]);

  const relatedGuides: { label: string; description: string; route: PageRoute }[] =
    product.collectionTier === 'Core Four'
      ? [
          {
            label: 'Vodka, Whisky, Rum & Gin Categories Guide',
            description: `Explore how ${product.category.toLowerCase()} compares across raw materials, distillation, maturation, and service.`,
            route: { page: 'article', slug: 'vodka-whisky-rum-gin-guide' },
          },
          {
            label: 'The Art of Luxury Spirits Craftsmanship',
            description:
              'Understand distillation cuts, agricultural quality, and disciplined finishing standards.',
            route: { page: 'article', slug: 'luxury-spirits-craftsmanship-quality' },
          },
          {
            label: 'VARELION Craftsmanship Standards',
            description:
              'Review our six-stage governance from ingredient traceability to closure engineering.',
            route: { page: 'craftsmanship' },
          },
        ]
      : [
          {
            label: 'Luxury Spirits Packaging Design & Identity',
            description:
              'Compare heavy crystal decanters, emerald glass, and matte ceramic reserve vessels.',
            route: { page: 'article', slug: 'premium-spirits-brand-packaging' },
          },
          {
            label: 'The Art of Luxury Spirits Craftsmanship',
            description:
              'Explore how raw materials, distillation discipline, and resting shape fine spirits.',
            route: { page: 'article', slug: 'luxury-spirits-craftsmanship-quality' },
          },
          {
            label: 'VARELION Craftsmanship Standards',
            description:
              'Inspect our six-stage architectural bottle design and quality control framework.',
            route: { page: 'craftsmanship' },
          },
        ];

  return (
    <div className="bg-[#080808] pt-24 pb-24 text-[#EEE9DC] lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Back Navigation */}
        <div className="border-b border-[#C5A05B]/15 pb-4 lg:pb-6">
          <SpaLink
            route={{ page: 'collection' }}
            onNavigate={onNavigate}
            className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs tracking-[0.18em] text-[#EEE9DC]/80 uppercase transition-colors hover:text-[#C5A05B] lg:min-h-0"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to The Collection</span>
          </SpaLink>
        </div>

        {/* Main Product Split */}
        <div
          key={product.slug}
          className="animate-varelion-swap mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Sticky Photography Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="border border-[#C5A05B]/20 bg-[#111111] p-4">
              <BottleVisual
                src={product.image}
                alt={product.imageAlt}
                title={product.name}
                edition={product.edition}
                aspectClass="aspect-[3/4]"
                priority
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#EEE9DC]/50">
              Illustrative studio packaging direction for {product.name} ({product.edition}).
              Final statutory label text, volumetric markings, and ABV statements remain
              subject to official House production release.
            </p>
          </div>

          {/* Right Contiguous Product Dossier */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
              <span className="tabular-nums">Edition {product.indexNumber}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span>{product.category}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span className="text-[#EEE9DC]/60">{product.collectionTier}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl">
              {product.name}
              <span className="mt-2.5 block font-serif text-2xl italic tracking-[0.05em] text-[#C5A05B]">
                {product.edition} — {product.seoHeadlineDescriptor}
              </span>
            </h1>

            <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/82">
              {product.shortDescription}
            </p>
            <p className="mt-4 text-sm leading-relaxed font-light text-[#EEE9DC]/68 sm:text-base">
              {product.editorialNarrative}
            </p>

            {/* Personality & Trade CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#C5A05B]/15 py-5">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#80633C] uppercase">
                  Character
                </p>
                <p className="mt-1 font-serif text-lg text-[#EEE9DC]">
                  {product.personality}
                </p>
              </div>
              <SpaLink
                route={{ page: 'contact' }}
                onNavigate={onNavigate}
                className="inline-flex min-h-[46px] w-full items-center justify-center border border-[#C5A05B] px-5 py-3 text-center text-xs font-medium tracking-[0.16em] text-[#C5A05B] uppercase transition-colors hover:bg-[#C5A05B] hover:text-[#080808] sm:w-auto sm:tracking-[0.2em] sm:whitespace-nowrap"
              >
                Trade & Distribution Enquiry
              </SpaLink>
            </div>

            {/* Verified Product Specifications Table (Editable Placeholders Clearly Marked) */}
            <section className="mt-12" aria-labelledby="specs-heading">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h2
                  id="specs-heading"
                  className="font-serif text-2xl font-normal tracking-[0.03em] text-[#EEE9DC]"
                >
                  Verified Product Specifications
                </h2>
                <span className="text-xs tracking-[0.14em] text-[#80633C] uppercase">
                  Editable Pre-Release Sheet
                </span>
              </div>

              <dl className="mt-5 divide-y divide-[#C5A05B]/15 border-y border-[#C5A05B]/20">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-xs tracking-[0.14em] text-[#EEE9DC]/65 uppercase sm:col-span-5">
                      {spec.label}
                    </dt>
                    <dd
                      className={`break-words text-sm tabular-nums sm:col-span-7 ${
                        spec.isPlaceholder
                          ? 'font-light italic text-[#C5A05B]/85'
                          : 'font-normal text-[#EEE9DC]'
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Packaging Details */}
            <section className="mt-12" aria-labelledby="packaging-heading">
              <h2
                id="packaging-heading"
                className="font-serif text-2xl font-normal tracking-[0.03em] text-[#EEE9DC]"
              >
                Architectural Bottle Design & Packaging Craft
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="border border-[#C5A05B]/15 bg-[#111111] p-5">
                  <p className="text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                    Vessel Architecture
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EEE9DC]/75">
                    {product.packagingDetails.vessel}
                  </p>
                </div>

                <div className="border border-[#C5A05B]/15 bg-[#111111] p-5">
                  <p className="text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                    Label & Embossing
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EEE9DC]/75">
                    {product.packagingDetails.labelCraft}
                  </p>
                </div>

                <div className="border border-[#C5A05B]/15 bg-[#111111] p-5">
                  <p className="text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                    Closure Engineering
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EEE9DC]/75">
                    {product.packagingDetails.closure}
                  </p>
                </div>

                <div className="border border-[#C5A05B]/15 bg-[#111111] p-5">
                  <p className="text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                    Presentation Casing
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EEE9DC]/75">
                    {product.packagingDetails.presentation}
                  </p>
                </div>
              </div>
            </section>

            {/* Responsible Consumption Reminder */}
            <div className="mt-12 border border-[#263A32] bg-[#263A32]/15 p-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A05B] uppercase">
                Responsible Consumption · {jurisdiction.label} ({jurisdiction.minimumAge}+)
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#EEE9DC]/75">
                {jurisdiction.legalNotice} Never drink and drive. This page presents brand and
                packaging information only; no online sale or consumer delivery is conducted
                through this platform.
              </p>
            </div>
          </div>
        </div>

        {/* Related Editorial Guides & Craftsmanship Cross-Links */}
        <section
          aria-labelledby="related-reading-heading"
          className="mt-20 border-t border-[#C5A05B]/15 pt-12"
        >
          <p className="text-xs tracking-[0.24em] text-[#C5A05B] uppercase">
            Related Journal & House Standards
          </p>
          <h2
            id="related-reading-heading"
            className="mt-2 font-serif text-2xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-3xl"
          >
            Continue Exploring {product.category} Craft & Design
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedGuides.map((guide) => (
              <SpaLink
                key={guide.label}
                route={guide.route}
                onNavigate={onNavigate}
                className="group flex flex-col justify-between border border-[#C5A05B]/15 bg-[#111111] p-6 transition-colors hover:border-[#C5A05B]/45"
              >
                <div>
                  <h3 className="font-serif text-xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                    {guide.label}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed font-light text-[#EEE9DC]/65">
                    {guide.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                  Read More{' '}
                  <ArrowRight
                    className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </SpaLink>
            ))}
          </div>
        </section>

        {/* Next / Previous Edition Footer Navigation */}
        <nav
          aria-label="Adjacent Collection Editions"
          className="mt-14 grid grid-cols-1 gap-6 border-t border-[#C5A05B]/15 pt-10 sm:grid-cols-2"
        >
          <SpaLink
            route={{ page: 'product', slug: prevProduct.slug }}
            onNavigate={onNavigate}
            className="group flex min-h-[84px] items-center justify-between gap-4 border border-[#C5A05B]/15 bg-[#111111] p-5 text-left transition-colors hover:border-[#C5A05B]/45 sm:p-6"
          >
            <div className="min-w-0">
              <p className="text-xs tracking-[0.16em] text-[#80633C] uppercase">
                Previous Edition
              </p>
              <p className="mt-1.5 font-serif text-xl text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                {prevProduct.name}
              </p>
              <p className="text-xs text-[#EEE9DC]/60">{prevProduct.edition}</p>
            </div>
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[#C5A05B] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </SpaLink>

          <SpaLink
            route={{ page: 'product', slug: nextProduct.slug }}
            onNavigate={onNavigate}
            className="group flex min-h-[84px] items-center justify-between gap-4 border border-[#C5A05B]/15 bg-[#111111] p-5 text-right transition-colors hover:border-[#C5A05B]/45 sm:p-6"
          >
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#C5A05B] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs tracking-[0.16em] text-[#80633C] uppercase">
                Next Edition
              </p>
              <p className="mt-1.5 font-serif text-xl text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                {nextProduct.name}
              </p>
              <p className="text-xs text-[#EEE9DC]/60">{nextProduct.edition}</p>
            </div>
          </SpaLink>
        </nav>
      </div>
    </div>
  );
}
