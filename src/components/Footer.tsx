import type { JurisdictionConfig, LegalDocId, PageRoute } from '../data/siteConfig';
import { SITE_BRAND } from '../data/siteConfig';
import { VarelionCrest } from './VarelionCrest';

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
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="group flex cursor-pointer items-center gap-3.5 text-left"
            >
              <VarelionCrest size={42} />
              <div>
                <p className="font-serif text-2xl tracking-[0.26em] text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                  {SITE_BRAND.name}
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.26em] text-[#C5A05B]">
                  {SITE_BRAND.fullName}
                </p>
              </div>
            </button>

            <p className="mt-6 font-serif text-lg tracking-[0.14em] text-[#C5A05B]">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#EEE9DC]/65">
              An international luxury spirits house guided by architectural restraint,
              character, and enduring standards.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-medium tracking-[0.22em] text-[#C5A05B] uppercase">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {HOUSE_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="cursor-pointer text-sm text-[#EEE9DC]/75 transition-colors duration-200 hover:text-[#C5A05B]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Standards */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-[0.22em] text-[#C5A05B] uppercase">
              Legal & Governance
            </h2>
            <ul className="mt-5 space-y-3">
              {LEGAL_LINKS.map((item) => (
                <li key={item.doc}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'legal', doc: item.doc })}
                    className="cursor-pointer text-sm text-[#EEE9DC]/75 transition-colors duration-200 hover:text-[#C5A05B]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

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
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="mt-1 inline-block cursor-pointer border-b border-[#C5A05B]/50 pb-0.5 text-xs tracking-[0.18em] text-[#C5A05B] uppercase transition-colors hover:border-[#C5A05B] hover:text-[#EEE9DC]"
              >
                Open Enquiry Desk
              </button>
            </div>

            <div className="mt-7">
              <p className="text-[11px] tracking-[0.2em] text-[#80633C] uppercase">
                Channels (Configurable Placeholders)
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#EEE9DC]/65">
                {SITE_BRAND.socialPlaceholders.map((social, index) => (
                  <span key={social.label} className="inline-flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'contact' })}
                      title={`${social.label} (${social.handle}) — Configurable placeholder link`}
                      className="cursor-pointer transition-colors hover:text-[#C5A05B]"
                    >
                      {social.label}
                    </button>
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
            <div className="flex shrink-0 flex-wrap items-center gap-5 text-xs">
              <a
                href={jurisdiction.resourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EEE9DC]/70 underline decoration-[#80633C] underline-offset-4 transition-colors hover:text-[#C5A05B]"
              >
                {jurisdiction.resourceLabel}
              </a>
              <button
                type="button"
                onClick={onResetAgeGate}
                className="cursor-pointer border border-[#C5A05B]/35 px-3.5 py-2 text-[11px] tracking-[0.16em] whitespace-nowrap text-[#EEE9DC]/85 uppercase transition-colors hover:border-[#C5A05B] hover:text-[#C5A05B]"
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
