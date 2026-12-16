import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/siteConfig';
import { PRODUCTS } from '../data/products';
import { VarelionCrest } from '../components/VarelionCrest';
import { BottleVisual } from '../components/BottleVisual';
import { SpaLink } from '../components/SpaLink';

interface HousePageProps {
  onNavigate: (route: PageRoute) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Brand Philosophy',
    body: 'VARELION is guided by the conviction that luxury is defined by discipline rather than display. Every expression, visual touchpoint, and hospitality moment is stripped back to proportion, clarity, and composure.',
  },
  {
    index: '02',
    title: 'Vision & Mission',
    body: 'Our vision is to establish VARELION as a benchmark international luxury spirits house recognized for architectural design integrity and verified production quality. Our mission is to unite discerning bottle craftsmanship with principled, transparent sourcing across licensed global markets.',
  },
  {
    index: '03',
    title: 'Design Philosophy',
    body: 'Our palette is deliberate and permanent: deep obsidian black for stillness, antique champagne gold for measured radiance, warm ivory for typographic clarity, deep emerald for botanical poise, and muted bronze for sculptural warmth.',
  },
  {
    index: '04',
    title: 'Commitment to Quality',
    body: 'We do not publish unverified claims or ornamental credentials. Every specification — raw materials, production partners, bottling origins, and sensory notes — is communicated only once formally verified and approved by House quality governance.',
  },
];

export function HousePage({ onNavigate }: HousePageProps) {
  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      {/* Editorial Hero Header */}
      <section className="mx-auto max-w-5xl px-6 text-center sm:px-8">
        <div className="animate-varelion-enter">
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            The House of VARELION
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            A DIFFERENT STANDARD OF DISTINCTION.
            <span className="mt-4 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
              The Philosophy of a Modern Luxury Spirits House
            </span>
          </h1>
          <div className="mx-auto mt-8 h-px w-24 bg-[#C5A05B]/55" aria-hidden="true" />
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed font-light text-[#EEE9DC]/75 sm:text-lg">
            Conceived as an international luxury spirits house for an era that values clarity
            over noise, VARELION unites architectural vessel design with an uncompromising code
            of restraint.
          </p>
        </div>
      </section>

      {/* Four Editorial Pillars */}
      <section className="mx-auto mt-20 max-w-7xl px-6 sm:px-8 lg:mt-24 lg:px-12">
        <div className="grid grid-cols-1 gap-px border border-[#C5A05B]/15 bg-[#C5A05B]/15 md:grid-cols-2">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="bg-[#0D0D0D] p-8 sm:p-12">
              <p className="font-serif text-sm tracking-[0.2em] text-[#C5A05B] tabular-nums">
                {pillar.index}
              </p>
              <h2 className="mt-4 font-serif text-2xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-3xl">
                {pillar.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed font-light text-[#EEE9DC]/72 sm:text-base">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The Meaning Behind the VARELION Crest */}
      <section className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:mt-32 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 border border-[#C5A05B]/15 bg-[#111111] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="flex flex-col items-center justify-center border border-[#C5A05B]/20 bg-[#080808] px-8 py-14 lg:col-span-5">
            <VarelionCrest
              size={128}
              ariaLabel="The House of VARELION heraldic shield crest with interlocking V monogram in antique champagne gold"
            />
            <div className="mt-8 h-px w-16 bg-[#C5A05B]/45" aria-hidden="true" />
            <p className="mt-5 font-serif text-2xl tracking-[0.28em] text-[#EEE9DC]">
              VARELION
            </p>
            <p className="mt-1.5 text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
              Original Heraldic Crest
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
              Heraldic Identity
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-4xl">
              Luxury Spirits Brand Identity: The VARELION Crest
            </h2>
            <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/75">
              Rather than imitating historic royal coats of arms, the VARELION emblem was
              constructed from pure architectural geometry. Its outer shield signifies
              guardianship of standards — an enduring frame that encloses every edition of the
              House.
            </p>
            <p className="mt-4 text-base leading-relaxed font-light text-[#EEE9DC]/75">
              At its centre sits the original interlocking V monogram: two symmetrical converging
              vectors representing character and craft meeting at a single sharp apex. Rendered
              in antique champagne gold over deep obsidian, the mark is engineered to hold its
              poise whether embossed into heavy glass, cast in bronze metalwork, or printed in
              editorial ink.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#C5A05B]/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C5A05B] uppercase">The Shield</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EEE9DC]/65">
                  Protection of standards and structural permanence.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C5A05B] uppercase">
                  Interlocking V
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EEE9DC]/65">
                  Bilateral symmetry uniting character with precision.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C5A05B] uppercase">Apex Point</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EEE9DC]/65">
                  Singularity of intent across every House release.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <SpaLink
                route={{ page: 'article', slug: 'varelion-crest-design' }}
                onNavigate={onNavigate}
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs tracking-[0.16em] text-[#C5A05B] uppercase transition-colors hover:text-[#EEE9DC] lg:min-h-0"
              >
                <span>Read Anatomy of the VARELION Crest</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SpaLink>
            </div>
          </div>
        </div>
      </section>

      {/* The Philosophy Behind "The Art of Distinction." */}
      <section className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:mt-32 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.26em] text-[#C5A05B] uppercase">
              House Manifesto
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-4xl">
              What Defines a Premium Spirits Brand: “The Art of Distinction.”
            </h2>
            <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/75">
              “The Art of Distinction” is neither a slogan of excess nor an invitation to
              ostentation. It articulates a deliberate way of creating: choosing fewer details,
              demanding higher material discipline, and allowing authentic quality to define
              reputation over time.
            </p>
            <p className="mt-4 text-base leading-relaxed font-light text-[#EEE9DC]/75">
              Across our six spirit expressions, distinction appears in tactile weight, optical
              clarity, balanced closures, and transparent communication — never in fabricated
              folklore or inflated claims.
            </p>

            {/* Transparent Editable Corporate Dossier Notice */}
            <div className="mt-8 border border-[#C5A05B]/25 bg-[#111111] p-6">
              <p className="text-xs font-medium tracking-[0.16em] text-[#C5A05B] uppercase">
                Verified House Record — Editable Corporate Placeholder
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#EEE9DC]/70">
                Corporate registration details, founding leadership biography, confirmed country
                of origin, and licensed production partner announcements will be published in
                this dossier once formally verified by The House of VARELION. No unconfirmed
                founding year, heritage claims, or third-party awards are stated here.
              </p>
            </div>

            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <SpaLink
                route={{ page: 'collection' }}
                onNavigate={onNavigate}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C5A05B] px-5 py-3 text-center text-xs font-medium tracking-[0.16em] text-[#080808] uppercase transition-colors hover:bg-[#d4b270] sm:px-6 sm:tracking-[0.2em] sm:whitespace-nowrap"
              >
                <span>Explore the Spirits Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SpaLink>
              <SpaLink
                route={{ page: 'craftsmanship' }}
                onNavigate={onNavigate}
                className="inline-flex min-h-[48px] items-center justify-center border border-[#C5A05B]/40 px-5 py-3 text-center text-xs font-medium tracking-[0.16em] text-[#EEE9DC] uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B] sm:px-6 sm:tracking-[0.2em] sm:whitespace-nowrap"
              >
                Review Craftsmanship Standards
              </SpaLink>
              <SpaLink
                route={{ page: 'article', slug: 'premium-spirits-brand-packaging' }}
                onNavigate={onNavigate}
                className="inline-flex min-h-[44px] items-center border-b border-[#C5A05B]/50 py-1 text-xs tracking-[0.14em] text-[#C5A05B] uppercase transition-colors hover:border-[#EEE9DC] hover:text-[#EEE9DC] lg:min-h-0"
              >
                Read: What Defines a Premium Spirits Brand?
              </SpaLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SpaLink
              route={{ page: 'product', slug: PRODUCTS[0].slug }}
              onNavigate={onNavigate}
              className="group block border border-[#C5A05B]/15 bg-[#111111] p-4 transition-colors hover:border-[#C5A05B]/45"
            >
              <BottleVisual
                src={PRODUCTS[0].image}
                alt={PRODUCTS[0].imageAlt}
                title={PRODUCTS[0].name}
                edition={PRODUCTS[0].edition}
                aspectClass="aspect-[3/4]"
                imgClassName="group-hover:scale-[1.03]"
              />
              <p className="mt-3 text-xs text-[#EEE9DC]/65 transition-colors group-hover:text-[#C5A05B]">
                Architectural clarity — Inspect VARELION Vodka, The Crystal Edition.
              </p>
            </SpaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
