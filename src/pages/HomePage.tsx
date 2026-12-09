import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { PageRoute } from '../data/siteConfig';
import { SITE_BRAND } from '../data/siteConfig';
import { VarelionCrest } from '../components/VarelionCrest';
import { BottleVisual } from '../components/BottleVisual';
import { SpaLink } from '../components/SpaLink';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeHeroIndex, setActiveHeroIndex] = useState(1); // Default showcase: The Royal Reserve Whisky
  const heroBottle = PRODUCTS[activeHeroIndex];

  return (
    <div className="bg-[#080808] text-[#EEE9DC]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center overflow-hidden border-b border-[#C5A05B]/15 pt-24 pb-16 lg:pt-28 lg:pb-20">
        {/* Subtle radial architectural light behind hero bottle */}
        <div
          className="pointer-events-none absolute top-1/2 right-[8%] h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-[#C5A05B]/[0.05] blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          {/* Left Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:col-span-7"
          >
            <div className="flex items-center gap-4">
              <VarelionCrest size={48} />
              <div className="h-10 w-px bg-[#C5A05B]/35" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium tracking-[0.28em] text-[#C5A05B] uppercase">
                  {SITE_BRAND.fullName}
                </p>
                <p className="mt-1 text-xs tracking-[0.16em] text-[#EEE9DC]/60">
                  International Luxury Spirits House
                </p>
              </div>
            </div>

            <h1 className="mt-10 font-serif text-4xl leading-[1.06] font-normal tracking-[0.06em] text-[#EEE9DC] sm:text-5xl lg:text-[4.25rem]">
              THE ART OF DISTINCTION.
              <span className="mt-4 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
                An International Luxury Spirits House
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#EEE9DC]/78 sm:text-lg">
              {SITE_BRAND.supportingLine}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <SpaLink
                route={{ page: 'collection' }}
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-3 bg-[#C5A05B] px-7 py-3.5 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#080808] uppercase transition-colors duration-200 hover:bg-[#d4b270]"
              >
                <span>Explore the Spirits Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SpaLink>

              <SpaLink
                route={{ page: 'house' }}
                onNavigate={onNavigate}
                className="inline-flex items-center border border-[#C5A05B]/45 px-7 py-3.5 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#EEE9DC] uppercase transition-colors duration-200 hover:border-[#C5A05B] hover:text-[#C5A05B]"
              >
                Discover The House of VARELION
              </SpaLink>
            </div>

            {/* Quiet Hero Edition Selector (lets visitors preview all 6 bottles on the hero plinth) */}
            <div className="mt-14 w-full max-w-lg border-t border-[#C5A05B]/15 pt-6">
              <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-[#EEE9DC]/55 uppercase">
                <span>Featured Vessel</span>
                <span className="text-[#C5A05B]">
                  {heroBottle.indexNumber} / 0{PRODUCTS.length}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {PRODUCTS.map((bottle, idx) => {
                  const selected = idx === activeHeroIndex;
                  return (
                    <button
                      key={bottle.id}
                      type="button"
                      onClick={() => setActiveHeroIndex(idx)}
                      className={`cursor-pointer border px-3 py-1.5 text-[11px] tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-200 ${
                        selected
                          ? 'border-[#C5A05B] bg-[#C5A05B]/12 text-[#C5A05B]'
                          : 'border-[#EEE9DC]/12 text-[#EEE9DC]/60 hover:border-[#C5A05B]/40 hover:text-[#EEE9DC]'
                      }`}
                    >
                      {bottle.indexNumber} · {bottle.name.replace('VARELION ', '')}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Focal Bottle Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative border border-[#C5A05B]/20 bg-[#0B0B0B] p-3 sm:p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={heroBottle.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <SpaLink
                    route={{ page: 'product', slug: heroBottle.slug }}
                    onNavigate={onNavigate}
                    className="group block w-full text-left"
                    aria-label={`Inspect ${heroBottle.name} — ${heroBottle.edition} dossier`}
                  >
                    <BottleVisual
                      src={heroBottle.image}
                      alt={heroBottle.imageAlt}
                      title={heroBottle.name}
                      edition={heroBottle.edition}
                      aspectClass="aspect-[3/4]"
                      imgClassName="group-hover:scale-[1.03]"
                      priority
                    />
                    <div className="flex items-end justify-between border-t border-[#C5A05B]/15 pt-4">
                      <div>
                        <p className="text-[11px] tracking-[0.22em] text-[#C5A05B] uppercase">
                          {heroBottle.edition}
                        </p>
                        <p className="mt-1 font-serif text-xl tracking-[0.06em] text-[#EEE9DC]">
                          {heroBottle.name}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] whitespace-nowrap text-[#EEE9DC]/65 uppercase transition-colors group-hover:text-[#C5A05B]">
                        Inspect Dossier <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </SpaLink>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="border-b border-[#C5A05B]/15 bg-[#0B0B0B] py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <div className="mx-auto mb-8 h-12 w-px bg-[#C5A05B]/45" aria-hidden="true" />
          <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
            The House of VARELION
          </p>
          <h2 className="mt-5 font-serif text-3xl leading-[1.2] font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-4xl lg:text-[2.75rem]">
            A Luxury Spirits House Built on Architectural Poise and Restraint.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed font-light text-[#EEE9DC]/72">
            VARELION presents a premium luxury spirits collection uniting six sculpted
            expressions across vodka, whisky, rum, gin, and two House Reserve decanters. Every
            silhouette, closure, and label is composed with discipline so the vessel speaks
            before a word is said.
          </p>
        </div>
      </section>

      {/* COLLECTION PREVIEW (ALL 6 BOTTLES IN SYMMETRICAL 3x2 LUXURY GALLERY) */}
      <section className="border-b border-[#C5A05B]/15 bg-[#080808] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#C5A05B]/15 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
                The Collection
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-4xl">
                Our Premium Luxury Spirits Collection
              </h2>
            </div>
            <SpaLink
              route={{ page: 'collection' }}
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-2.5 text-xs tracking-[0.2em] whitespace-nowrap text-[#C5A05B] uppercase transition-colors hover:text-[#EEE9DC]"
            >
              <span>View Full Spirits Collection</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SpaLink>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <SpaLink
                  route={{ page: 'product', slug: product.slug }}
                  onNavigate={onNavigate}
                  className="block w-full text-left"
                >
                  <div className="overflow-hidden border border-[#C5A05B]/15 bg-[#111111] transition-colors duration-300 group-hover:border-[#C5A05B]/45">
                    <BottleVisual
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      edition={product.edition}
                      aspectClass="aspect-[3/4]"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-6 flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-[#80633C] uppercase">
                    <span className="tabular-nums text-[#C5A05B]">{product.indexNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.collectionTier}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-normal tracking-[0.04em] text-[#EEE9DC] transition-colors duration-200 group-hover:text-[#C5A05B]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs tracking-[0.2em] text-[#C5A05B]/90 uppercase">
                    {product.edition}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/68">
                    {product.personality}
                  </p>
                </SpaLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND PHILOSOPHY & CRAFTSMANSHIP SPLIT */}
      <section className="border-b border-[#C5A05B]/15 bg-[#111111] py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
                Philosophy & Craftsmanship
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-4xl lg:text-[2.75rem]">
                Luxury Spirits Craftsmanship, Measured in What Remains.
              </h2>
              <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/75">
                True refinement resists excess. From heavy crystal bases and matte obsidian
                finishes to bespoke metallic closures, every decision within The House of
                VARELION is guided by proportion, material integrity, and verifiable production
                standards.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#C5A05B]/15 border-y border-[#C5A05B]/15">
              <div className="py-5">
                <p className="font-serif text-xl text-[#EEE9DC]">01. Architectural Restraint</p>
                <p className="mt-1.5 text-sm font-light text-[#EEE9DC]/65">
                  Symmetrical silhouettes, disciplined typography, and weighted glass designed
                  to command quiet presence in any setting.
                </p>
              </div>
              <div className="py-5">
                <p className="font-serif text-xl text-[#EEE9DC]">02. Verified Standards</p>
                <p className="mt-1.5 text-sm font-light text-[#EEE9DC]/65">
                  Every specification — from liquid provenance to final bottling tolerances —
                  is published only when formally verified by production partners.
                </p>
              </div>
              <div className="py-5">
                <p className="font-serif text-xl text-[#EEE9DC]">03. Material Permanence</p>
                <p className="mt-1.5 text-sm font-light text-[#EEE9DC]/65">
                  Extra-flint crystal, deep emerald glass, matte obsidian ceramic, and antique
                  champagne-gold metalwork united under one visual code.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              <SpaLink
                route={{ page: 'craftsmanship' }}
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-2.5 border-b border-[#C5A05B] pb-1.5 text-xs tracking-[0.2em] whitespace-nowrap text-[#C5A05B] uppercase transition-colors hover:text-[#EEE9DC]"
              >
                <span>Explore Craftsmanship Standards</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SpaLink>
              <SpaLink
                route={{ page: 'house' }}
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-2.5 border-b border-[#EEE9DC]/30 pb-1.5 text-xs tracking-[0.2em] whitespace-nowrap text-[#EEE9DC]/80 uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B]"
              >
                <span>Read The House Philosophy</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SpaLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <SpaLink
              route={{ page: 'product', slug: PRODUCTS[4].slug }}
              onNavigate={onNavigate}
              className="group block border border-[#C5A05B]/15 bg-[#080808] p-3 transition-colors hover:border-[#C5A05B]/45"
            >
              <BottleVisual
                src={PRODUCTS[4].image}
                alt={PRODUCTS[4].imageAlt}
                title={PRODUCTS[4].name}
                edition={PRODUCTS[4].edition}
                aspectClass="aspect-[3/4]"
                imgClassName="group-hover:scale-[1.03]"
              />
              <p className="mt-3 text-[11px] tracking-[0.18em] text-[#C5A05B] uppercase transition-colors group-hover:text-[#EEE9DC]">
                Faceted Crystal · {PRODUCTS[4].edition}
              </p>
            </SpaLink>
            <SpaLink
              route={{ page: 'product', slug: PRODUCTS[5].slug }}
              onNavigate={onNavigate}
              className="group block border border-[#C5A05B]/15 bg-[#080808] p-3 transition-colors hover:border-[#C5A05B]/45 sm:mt-10"
            >
              <BottleVisual
                src={PRODUCTS[5].image}
                alt={PRODUCTS[5].imageAlt}
                title={PRODUCTS[5].name}
                edition={PRODUCTS[5].edition}
                aspectClass="aspect-[3/4]"
                imgClassName="group-hover:scale-[1.03]"
              />
              <p className="mt-3 text-[11px] tracking-[0.18em] text-[#C5A05B] uppercase transition-colors group-hover:text-[#EEE9DC]">
                Matte Ceramic · {PRODUCTS[5].edition}
              </p>
            </SpaLink>
          </div>
        </div>
      </section>

      {/* SIGNATURE BRAND STATEMENT */}
      <section className="border-b border-[#C5A05B]/15 bg-[#080808] py-28 lg:py-36">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <VarelionCrest size={56} className="mx-auto" />
          <blockquote className="mt-10 font-serif text-3xl leading-[1.28] font-normal italic tracking-[0.02em] text-[#EEE9DC] sm:text-4xl lg:text-5xl">
            “Character is never loud. It endures in symmetry, material weight, and the quiet
            confidence of restraint.”
          </blockquote>
          <div className="mx-auto mt-8 h-px w-20 bg-[#C5A05B]/60" aria-hidden="true" />
          <p className="mt-6 text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            {SITE_BRAND.fullName} · {SITE_BRAND.tagline}
          </p>
        </div>
      </section>

      {/* EDITORIAL JOURNAL & CORRESPONDENCE SECTION */}
      <section className="bg-[#0B0B0B] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#C5A05B]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
                From the Journal
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#EEE9DC] sm:text-4xl">
                Editorial Perspectives
              </h2>
            </div>
            <SpaLink
              route={{ page: 'journal' }}
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-2 text-xs tracking-[0.2em] whitespace-nowrap text-[#C5A05B] uppercase transition-colors hover:text-[#EEE9DC]"
            >
              <span>Read All Journal Guides</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SpaLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {JOURNAL_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col border border-[#C5A05B]/12 bg-[#111111] transition-colors duration-300 hover:border-[#C5A05B]/35"
              >
                <SpaLink
                  route={{ page: 'article', slug: article.slug }}
                  onNavigate={onNavigate}
                  className="flex h-full flex-col text-left"
                >
                  <BottleVisual
                    src={article.image}
                    alt={article.imageAlt}
                    title={article.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#C5A05B] uppercase">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#EEE9DC]/55">{article.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/68">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#EEE9DC]/75 uppercase transition-colors group-hover:text-[#C5A05B]">
                      Read Full Guide <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </SpaLink>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
