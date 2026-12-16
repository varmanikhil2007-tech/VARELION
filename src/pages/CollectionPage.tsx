import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '../data/products';
import type { PageRoute } from '../data/siteConfig';
import { BottleVisual } from '../components/BottleVisual';
import { Reveal } from '../components/Reveal';
import { SpaLink } from '../components/SpaLink';

interface CollectionPageProps {
  onNavigate: (route: PageRoute) => void;
}

type FilterOption = 'All' | 'Core Four' | 'House Reserve' | ProductCategory;

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All Editions (6)', value: 'All' },
  { label: 'Core Four', value: 'Core Four' },
  { label: 'House Reserve', value: 'House Reserve' },
  { label: 'Vodka', value: 'Vodka' },
  { label: 'Whisky', value: 'Whisky' },
  { label: 'Rum', value: 'Rum' },
  { label: 'Gin', value: 'Gin' },
];

export function CollectionPage({ onNavigate }: CollectionPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProducts = PRODUCTS.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Core Four' || activeFilter === 'House Reserve') {
      return item.collectionTier === activeFilter;
    }
    return item.category === activeFilter;
  });

  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="animate-varelion-enter max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            The House Portfolio
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            THE COLLECTION
            <span className="mt-3 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
              Our Premium Luxury Spirits Collection
            </span>
          </h1>
          <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/74 sm:text-lg">
            Explore VARELION’s signature portfolio across luxury vodka, whisky, rum, and gin
            alongside two elevated House Reserve decanters. Select any architectural bottle to
            review its packaging design, material details, and verified specification sheet.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="mt-12 flex flex-wrap items-center gap-2 border-y border-[#C5A05B]/15 py-5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center border px-4 py-2 text-xs tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-200 lg:min-h-[38px] ${
                  isSelected
                    ? 'border-[#C5A05B] bg-[#C5A05B] font-medium text-[#080808]'
                    : 'border-[#EEE9DC]/15 text-[#EEE9DC]/75 hover:border-[#C5A05B]/50 hover:text-[#EEE9DC]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Product Showcases */}
        <div className="mt-16 space-y-20">
          {filteredProducts.map((product, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal
                as="article"
                key={product.id}
                immediate={index === 0}
                className="grid grid-cols-1 items-center gap-10 border-b border-[#C5A05B]/15 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                {/* Bottle Photography */}
                <div
                  className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <SpaLink
                    route={{ page: 'product', slug: product.slug }}
                    onNavigate={onNavigate}
                    aria-label={`Inspect ${product.name} — ${product.edition}`}
                    className="group block w-full border border-[#C5A05B]/20 bg-[#111111] p-3 transition-colors duration-300 hover:border-[#C5A05B]/55"
                  >
                    <BottleVisual
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      edition={product.edition}
                      aspectClass="aspect-[3/4]"
                      imgClassName="group-hover:scale-[1.03]"
                      priority={index === 0}
                    />
                  </SpaLink>
                </div>

                {/* Product Editorial Details */}
                <div
                  className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
                    <span className="tabular-nums">Product {product.indexNumber}</span>
                    <span aria-hidden="true" className="text-[#80633C]">
                      ·
                    </span>
                    <span>{product.collectionTier}</span>
                    <span aria-hidden="true" className="text-[#80633C]">
                      ·
                    </span>
                    <span className="text-[#EEE9DC]/65">{product.category}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-4xl lg:text-5xl">
                    {product.name}
                  </h2>

                  <p className="mt-2 font-serif text-xl italic tracking-[0.06em] text-[#C5A05B]">
                    {product.edition}
                  </p>

                  <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#EEE9DC]/78">
                    {product.shortDescription}
                  </p>

                  <div className="mt-6 border-t border-[#C5A05B]/15 pt-6">
                    <p className="text-xs tracking-[0.16em] text-[#80633C] uppercase">
                      Visual Direction & Character
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 text-sm font-light text-[#EEE9DC]/72 sm:grid-cols-2">
                      {product.visualDirection.slice(0, 4).map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 bg-[#C5A05B]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                    <SpaLink
                      route={{ page: 'product', slug: product.slug }}
                      onNavigate={onNavigate}
                      className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#C5A05B] px-5 py-3 text-center text-xs font-medium tracking-[0.16em] text-[#080808] uppercase transition-colors hover:bg-[#d4b270] sm:w-auto sm:px-6 sm:tracking-[0.2em] sm:whitespace-nowrap"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </SpaLink>

                    <span className="text-xs text-[#EEE9DC]/55">
                      Personality: {product.personality}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Curated Reading & Responsible Showcase Note */}
        <div className="mt-20 border border-[#C5A05B]/20 bg-[#111111] p-6 text-center sm:p-7">
          <p className="text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
            Presentation & Licensing Notice
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-xs leading-relaxed text-[#EEE9DC]/70">
            This catalogue serves as an official brand presentation for The House of VARELION.
            Verified ABV, origin, and tasting specifications will be updated upon final
            production partner sign-off. No online retail checkout or alcohol delivery is
            offered on this website.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#C5A05B]/15 pt-5 text-xs">
            <SpaLink
              route={{ page: 'article', slug: 'vodka-whisky-rum-gin-guide' }}
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
            >
              Guide: Vodka, Whisky, Rum & Gin Categories
            </SpaLink>
            <SpaLink
              route={{ page: 'article', slug: 'premium-spirits-brand-packaging' }}
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
            >
              Essay: Luxury Spirits Packaging & Identity
            </SpaLink>
            <SpaLink
              route={{ page: 'craftsmanship' }}
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
            >
              VARELION Craftsmanship Standards
            </SpaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
