import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/siteConfig';
import { VarelionCrest } from '../components/VarelionCrest';
import { SpaLink } from '../components/SpaLink';

interface NotFoundPageProps {
  missingPath?: string;
  onNavigate: (route: PageRoute) => void;
}

const SUGGESTED_LINKS: {
  label: string;
  description: string;
  route: PageRoute;
}[] = [
  {
    label: 'The Collection',
    description: 'Browse Vodka, Whisky, Rum, Gin, and House Reserve editions.',
    route: { page: 'collection' },
  },
  {
    label: 'The House of VARELION',
    description: 'Read our brand philosophy, heraldic crest study, and governance.',
    route: { page: 'house' },
  },
  {
    label: 'The Journal',
    description: 'Explore long-form spirits craftsmanship and packaging guides.',
    route: { page: 'journal' },
  },
  {
    label: 'Contact Desk',
    description: 'Reach VARELION for distributor, trade, or media enquiries.',
    route: { page: 'contact' },
  },
];

export function NotFoundPage({ missingPath, onNavigate }: NotFoundPageProps) {
  return (
    <section
      aria-labelledby="not-found-title"
      className="bg-[#080808] pt-32 pb-28 text-[#EEE9DC] lg:pt-40"
    >
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <div className="animate-varelion-enter">
          <VarelionCrest size={64} className="mx-auto opacity-90" />

          <p className="mt-8 text-xs font-medium tracking-[0.28em] text-[#C5A05B] uppercase">
            Error 404 · Page Not Found
          </p>

          <h1
            id="not-found-title"
            className="mt-4 font-serif text-4xl leading-[1.12] font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl"
          >
            THIS PAGE COULD NOT BE FOUND.
          </h1>

          <div className="mx-auto mt-7 h-px w-20 bg-[#C5A05B]/50" aria-hidden="true" />

          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed font-light text-[#EEE9DC]/74">
            The address you requested{' '}
            {missingPath && missingPath !== '/' ? (
              <span className="font-mono text-xs text-[#C5A05B]">({missingPath})</span>
            ) : null}{' '}
            is unavailable, has moved permanently, or does not exist within The House of
            VARELION.
          </p>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <SpaLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C5A05B] px-6 py-3.5 text-center text-xs font-medium tracking-[0.18em] text-[#080808] uppercase transition-colors hover:bg-[#d4b270] sm:px-7 sm:tracking-[0.2em] sm:whitespace-nowrap"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Return to Home</span>
            </SpaLink>

            <SpaLink
              route={{ page: 'collection' }}
              onNavigate={onNavigate}
              className="inline-flex min-h-[48px] items-center justify-center border border-[#C5A05B]/45 px-6 py-3.5 text-center text-xs font-medium tracking-[0.18em] text-[#EEE9DC] uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B] sm:px-7 sm:tracking-[0.2em] sm:whitespace-nowrap"
            >
              Explore The Collection
            </SpaLink>
          </div>
        </div>

        {/* Suggested Destinations */}
        <nav
          aria-label="Suggested VARELION pages"
          className="mt-16 grid grid-cols-1 gap-5 border-t border-[#C5A05B]/15 pt-12 text-left sm:grid-cols-2"
        >
          {SUGGESTED_LINKS.map((item) => (
            <SpaLink
              key={item.label}
              route={item.route}
              onNavigate={onNavigate}
              className="group flex flex-col justify-between border border-[#C5A05B]/15 bg-[#111111] p-6 transition-colors hover:border-[#C5A05B]/45"
            >
              <div>
                <h2 className="font-serif text-xl font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                  {item.label}
                </h2>
                <p className="mt-2 text-xs leading-relaxed font-light text-[#EEE9DC]/65">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                Visit Page{' '}
                <ArrowRight
                  className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </SpaLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
