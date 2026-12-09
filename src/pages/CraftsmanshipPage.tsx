import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { PageRoute } from '../data/siteConfig';
import { BottleVisual } from '../components/BottleVisual';
import { SpaLink } from '../components/SpaLink';

interface CraftsmanshipPageProps {
  onNavigate: (route: PageRoute) => void;
}

const DISCIPLINES = [
  {
    number: '01',
    title: 'Product Development',
    summary:
      'Every VARELION expression begins with a defined sensory and architectural brief — establishing character, category discipline, and vessel proportions before commercial release.',
    detail:
      'Development is conducted collaboratively with vetted specialist partners rather than rushed to market. Each edition is evaluated across visual balance, tactile ergonomics, and consistency across the broader House portfolio.',
    image: PRODUCTS[1].image,
    imageAlt: PRODUCTS[1].imageAlt,
    productSlug: PRODUCTS[1].slug,
    productLabel: `${PRODUCTS[1].name} — ${PRODUCTS[1].edition}`,
    caption: 'Architectural balance — Inspect The Royal Reserve Whisky decanter.',
  },
  {
    number: '02',
    title: 'Ingredient Selection',
    summary:
      'Raw material selection follows strict traceability, purity, and provenance benchmarks set by The House of VARELION for authorized production partners.',
    detail:
      'Specific grain bills, sugarcane sources, botanical recipes, water profiles, and grape or agave designations are published strictly after formal technical confirmation by our manufacturing partners. [Verified ingredient disclosures pending final release.]',
    image: PRODUCTS[3].image,
    imageAlt: PRODUCTS[3].imageAlt,
    productSlug: PRODUCTS[3].slug,
    productLabel: `${PRODUCTS[3].name} — ${PRODUCTS[3].edition}`,
    caption: 'Deep emerald vessel protection — Inspect The Botanical Edition Gin.',
  },
  {
    number: '03',
    title: 'Production Standards',
    summary:
      'VARELION works within documented international quality frameworks governing distillation oversight, blending consistency, and regulatory compliance.',
    detail:
      'The House of VARELION does not claim independent distillery ownership unless formally established and disclosed. Instead, production standards focus on rigorous partner auditing, batch documentation, and adherence to regional spirits law.',
    image: PRODUCTS[2].image,
    imageAlt: PRODUCTS[2].imageAlt,
    productSlug: PRODUCTS[2].slug,
    productLabel: `${PRODUCTS[2].name} — ${PRODUCTS[2].edition}`,
    caption: 'Sculpted refractive depth — Inspect The Imperial Reserve Rum.',
  },
  {
    number: '04',
    title: 'Luxury Spirits Quality Control Standards',
    summary:
      'Each release milestone undergoes multi-stage inspection covering liquid stability, closure seal integrity, glass clarity tolerances, and statutory labelling accuracy.',
    detail:
      'No expression moves to market until analytical sign-off, packaging durability checks, and jurisdictional compliance reviews are completed and recorded.',
    image: PRODUCTS[0].image,
    imageAlt: PRODUCTS[0].imageAlt,
    productSlug: PRODUCTS[0].slug,
    productLabel: `${PRODUCTS[0].name} — ${PRODUCTS[0].edition}`,
    caption: 'Optical purity inspection — Inspect The Crystal Edition Vodka.',
  },
  {
    number: '05',
    title: 'Architectural Bottle Design',
    summary:
      'From crystal-clear architectural cylinders to fluted mahogany decanters and matte obsidian ceramic monoliths, every bottle is engineered as a permanent object.',
    detail:
      'Weight distribution, thick glass punts, beveled shoulders, and restrained embossing ensure each bottle commands immediate presence in private collections and international hospitality venues.',
    image: PRODUCTS[5].image,
    imageAlt: PRODUCTS[5].imageAlt,
    productSlug: PRODUCTS[5].slug,
    productLabel: `${PRODUCTS[5].name} — ${PRODUCTS[5].edition}`,
    caption: 'Matte ceramic & gold inlay — Inspect The Obsidian Edition Agave Spirit.',
  },
  {
    number: '06',
    title: 'Luxury Spirits Packaging Design & Craftsmanship',
    summary:
      'Labels, medallions, and closures are treated with the same discipline as watchmaking and haute leather goods — tactile matte stocks, embossed crests, and weighted metallic finishes.',
    detail:
      'Secondary presentation cases are proportioned for protective transit and ceremonial unveiling without unnecessary ornamentation. [Final packaging material specifications subject to production confirmation.]',
    image: PRODUCTS[4].image,
    imageAlt: PRODUCTS[4].imageAlt,
    productSlug: PRODUCTS[4].slug,
    productLabel: `${PRODUCTS[4].name} — ${PRODUCTS[4].edition}`,
    caption: 'Faceted crystal & cast crest — Inspect The Sovereign Edition Brandy.',
  },
];

export function CraftsmanshipPage({ onNavigate }: CraftsmanshipPageProps) {
  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      {/* Header */}
      <section className="mx-auto max-w-5xl px-6 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            House Standards & Execution
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            DISTINCTION IS IN THE DETAILS.
            <span className="mt-4 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
              Luxury Spirits Craftsmanship & Quality Control Standards
            </span>
          </h1>
          <div className="mx-auto mt-8 h-px w-24 bg-[#C5A05B]/55" aria-hidden="true" />
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed font-light text-[#EEE9DC]/75 sm:text-lg">
            Craftsmanship at The House of VARELION is a disciplined sequence — from material
            specification and independent quality governance to the sculpted architecture of
            every vessel and closure.
          </p>
        </motion.div>
      </section>

      {/* Editorial Six-Stage Sequence */}
      <section className="mx-auto mt-20 max-w-7xl px-6 sm:px-8 lg:mt-28 lg:px-12">
        <div className="space-y-24">
          {DISCIPLINES.map((stage, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={stage.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 border-t border-[#C5A05B]/15 pt-16 lg:grid-cols-12 lg:gap-16"
              >
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <SpaLink
                    route={{ page: 'product', slug: stage.productSlug }}
                    onNavigate={onNavigate}
                    aria-label={`Inspect ${stage.productLabel}`}
                    className="group block"
                  >
                    <div className="border border-[#C5A05B]/20 bg-[#111111] p-3 transition-colors group-hover:border-[#C5A05B]/50">
                      <BottleVisual
                        src={stage.image}
                        alt={stage.imageAlt}
                        title={stage.title}
                        aspectClass="aspect-[4/5]"
                        imgClassName="group-hover:scale-[1.03]"
                        priority={idx === 0}
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#EEE9DC]/55 transition-colors group-hover:text-[#C5A05B]">
                      {stage.caption}
                    </p>
                  </SpaLink>
                </div>

                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="font-serif text-sm tracking-[0.22em] text-[#C5A05B] tabular-nums">
                    Stage {stage.number} of 06
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-4xl">
                    {stage.title}
                  </h2>
                  <p className="mt-6 text-base leading-relaxed font-light text-[#EEE9DC]/82 sm:text-lg">
                    {stage.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed font-light text-[#EEE9DC]/65 sm:text-base">
                    {stage.detail}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Transparency Note & CTA */}
      <section className="mx-auto mt-24 max-w-5xl px-6 sm:px-8">
        <div className="border border-[#C5A05B]/25 bg-[#111111] p-8 text-center sm:p-12">
          <p className="text-xs tracking-[0.24em] text-[#C5A05B] uppercase">
            Manufacturing & Partner Transparency
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed font-light text-[#EEE9DC]/72">
            VARELION communicates production provenance accurately. Specific partner distilleries,
            bottling facilities, and technical certifications will be published as formal
            agreements and market licences are finalized.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <SpaLink
              route={{ page: 'collection' }}
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-2.5 bg-[#C5A05B] px-6 py-3 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#080808] uppercase transition-colors hover:bg-[#d4b270]"
            >
              <span>Explore the Spirits Collection</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SpaLink>
            <SpaLink
              route={{ page: 'contact' }}
              onNavigate={onNavigate}
              className="inline-flex items-center border border-[#C5A05B]/45 px-6 py-3 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#EEE9DC] uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B]"
            >
              Supplier & Partner Enquiries
            </SpaLink>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#C5A05B]/15 pt-5 text-xs">
            <SpaLink
              route={{ page: 'article', slug: 'luxury-spirits-craftsmanship-quality' }}
              onNavigate={onNavigate}
              className="text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC]"
            >
              Read: The Art of Luxury Spirits Craftsmanship & Quality
            </SpaLink>
            <SpaLink
              route={{ page: 'article', slug: 'premium-spirits-brand-packaging' }}
              onNavigate={onNavigate}
              className="text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC]"
            >
              Read: Luxury Spirits Packaging Design & Brand Identity
            </SpaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
