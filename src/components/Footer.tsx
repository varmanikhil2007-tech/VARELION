import type { JurisdictionConfig, LegalDocId, PageRoute } from '../data/siteConfig';
import { SITE_BRAND } from '../data/siteConfig';
import { VarelionCrest } from './VarelionCrest';
import { SpaLink } from './SpaLink';

interface FooterProps {
  jurisdiction: JurisdictionConfig;
  onNavigate: (route: PageRoute) => void;
  onResetAgeGate: () => void;
}

const HOUSE_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: { page: 'home' } },
  { label: 'The House', route: { page: 'house' } },
  { label: 'The Collection', route: { page: 'collection' } },
  { label: 'Craftsmanship', route: { page: 'craftsmanship' } },
  { label: 'Journal', route: { page: 'journal' } },
  { label: 'Contact', route: { page: 'contact' } },
];

const LEGAL_LINKS: { label: string; doc: LegalDocId }[] = [
  { label: 'Privacy Policy', doc: 'privacy' },
  { label: 'Terms & Conditions', doc: 'terms' },
  { label: 'Cookie Policy', doc: 'cookies' },
  { label: 'Responsible Drinking', doc: 'responsible-drinking' },
];

export function Footer({ jurisdiction, onNavigate, onResetAgeGate }: FooterProps) {
  return (
    <footer className="border-t border-[#C5A05B]/20 bg-[#080808] text-[#EEE9DC]">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 sm:px-8 lg:px-12">
        {/* Top Crest & Columns */}
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Crest & Brand Statement */}
          <div className="lg:col-span-4">
            <SpaLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              aria-label="The House of VARELION — Home"
              className="group inline-flex items-center gap-3.5 text-left"
            >
              <VarelionCrest size={42} />
              <div className="min-w-0">
                <p className="font-serif text-2xl tracking-[0.26em] text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                  {SITE_BRAND.name}
                </p>
                <p className="mt-0.5 text-xs tracking-[0.2em] text-[#C5A05B]">
                  {SITE_BRAND.fullName}
                </p>
              </div>
            </SpaLink>

            <p className="mt-6 font-serif text-lg tracking-[0.14em] text-[#C5A05B]">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#EEE9DC]/65">
              An international luxury spirits house guided by architectural restraint,
              character, and enduring standards.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer Navigation" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-medium tracking-[0.22em] text-[#C5A05B] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-1">
              {HOUSE_LINKS.map((link) => (
                <li key={link.label}>
                  <SpaLink
                    route={link.route}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#EEE9DC]/75 transition-colors duration-200 hover:text-[#C5A05B] lg:min-h-[34px] lg:min-w-0"
                  >
                    {link.label}
                  </SpaLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Legal & Standards */}
          <nav aria-label="Legal and Governance" className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-[0.22em] text-[#C5A05B] uppercase">
              Legal & Governance
            </h2>
            <ul className="mt-4 space-y-1">
              {LEGAL_LINKS.map((item) => (
                <li key={item.doc}>
                  <SpaLink
                    route={{ page: 'legal', doc: item.doc }}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#EEE9DC]/75 transition-colors duration-200 hover:text-[#C5A05B] lg:min-h-[34px] lg:min-w-0"
                  >
                    {item.label}
                  </SpaLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact & Configurable Social Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-[0.22em] text-[#C5A05B] uppercase">
              House Correspondence
            </h2>
            <div className="mt-5 space-y-3 text-sm text-[#EEE9DC]/70">
              <p className="leading-relaxed">
                {SITE_BRAND.contactPlaceholders.headquarters}
              </p>
              <p className="break-words text-xs text-[#EEE9DC]/55">
                {SITE_BRAND.contactPlaceholders.generalEmail}
              </p>
              <SpaLink
                route={{ page: 'contact' }}
                onNavigate={onNavigate}
                className="mt-1 inline-flex min-h-[44px] items-center border-b border-[#C5A05B]/50 text-xs tracking-[0.16em] text-[#C5A05B] uppercase transition-colors hover:border-[#C5A05B] hover:text-[#EEE9DC] lg:min-h-0 lg:pb-0.5"
              >
                Contact Trade & Media Desk
              </SpaLink>
            </div>

            <div className="mt-7">
              <p className="text-xs tracking-[0.16em] text-[#80633C] uppercase">
                Channels (Configurable Placeholders)
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#EEE9DC]/65">
                {SITE_BRAND.socialPlaceholders.map((social, index) => (
                  <span key={social.label} className="inline-flex items-center gap-3">
                    <SpaLink
                      route={{ page: 'contact' }}
                      onNavigate={onNavigate}
                      title={`${social.label} (${social.handle}) — Configurable placeholder link`}
                      aria-label={`${social.label} channel placeholder — open VARELION Contact Desk`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors hover:text-[#C5A05B] lg:min-h-[32px] lg:min-w-0"
                    >
                      {social.label}
                    </SpaLink>
                    {index < SITE_BRAND.socialPlaceholders.length - 1 && (
                      <span className="text-[#80633C]/60" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Regional Responsible Drinking & Legal Notice Band */}
        <div className="border-t border-[#C5A05B]/15 py-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#C5A05B] uppercase">
                Responsible Enjoyment · {jurisdiction.label} ({jurisdiction.minimumAge}+)
              </p>
              <p className="text-xs leading-relaxed text-[#EEE9DC]/70">
                {jurisdiction.legalNotice} {jurisdiction.advertisingNote}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href={jurisdiction.resourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${jurisdiction.resourceLabel} responsible drinking guidance (opens in a new tab)`}
                className="inline-flex min-h-[44px] items-center text-[#EEE9DC]/75 underline decoration-[#80633C] underline-offset-4 transition-colors hover:text-[#C5A05B] lg:min-h-[36px]"
              >
                {jurisdiction.resourceLabel}
              </a>
              <button
                type="button"
                onClick={onResetAgeGate}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#C5A05B]/35 px-4 py-2 text-center text-xs tracking-[0.14em] text-[#EEE9DC]/85 uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B]"
              >
                Change Jurisdiction
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#C5A05B]/10 pt-8 text-xs text-[#EEE9DC]/50 sm:flex-row sm:items-center">
          <p>
            © {SITE_BRAND.copyrightYear} {SITE_BRAND.fullName}. All rights reserved.
          </p>
          <p>{SITE_BRAND.contactPlaceholders.corporateEntity}</p>
        </div>
      </div>
    </footer>
  );
}
