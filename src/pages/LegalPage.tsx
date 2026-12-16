import { ArrowLeft } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocId, type PageRoute } from '../data/siteConfig';
import { SpaLink } from '../components/SpaLink';

interface LegalPageProps {
  docId: LegalDocId;
  onNavigate: (route: PageRoute) => void;
}

const DOC_TABS: { id: LegalDocId; label: string }[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'cookies', label: 'Cookie Policy' },
  { id: 'responsible-drinking', label: 'Responsible Drinking' },
];

export function LegalPage({ docId, onNavigate }: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[docId] ?? LEGAL_DOCUMENTS.privacy;

  return (
    <div className="bg-[#080808] pt-24 pb-24 text-[#EEE9DC] lg:pt-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="border-b border-[#C5A05B]/15 pb-4 lg:pb-6">
          <SpaLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs tracking-[0.18em] text-[#EEE9DC]/80 uppercase transition-colors hover:text-[#C5A05B] lg:min-h-0"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Return to The House of VARELION</span>
          </SpaLink>
        </div>

        {/* Document Switcher */}
        <nav aria-label="Legal Documents" className="mt-8 flex flex-wrap gap-2">
          {DOC_TABS.map((tab) => {
            const active = tab.id === doc.id;
            return (
              <SpaLink
                key={tab.id}
                route={{ page: 'legal', doc: tab.id }}
                onNavigate={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors lg:min-h-[38px] ${
                  active
                    ? 'border-[#C5A05B] bg-[#C5A05B] font-medium text-[#080808]'
                    : 'border-[#EEE9DC]/15 text-[#EEE9DC]/75 hover:border-[#C5A05B]/50 hover:text-[#EEE9DC]'
                }`}
              >
                {tab.label}
              </SpaLink>
            );
          })}
        </nav>

        <header className="mt-10 border-b border-[#C5A05B]/15 pb-8">
          <p className="text-xs tracking-[0.24em] text-[#C5A05B] uppercase">
            House Governance
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-base font-light text-[#EEE9DC]/72">{doc.subtitle}</p>
          <p className="mt-4 text-xs tracking-[0.14em] text-[#80633C] uppercase">
            Status: {doc.lastUpdated}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-normal text-[#EEE9DC]">
                {section.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/76 sm:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
