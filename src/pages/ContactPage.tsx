import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { SITE_BRAND, type PageRoute } from '../data/siteConfig';
import { SpaLink } from '../components/SpaLink';

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Business Partnerships',
  'Distributor Enquiry',
  'Media & Press Enquiry',
  'Supplier Enquiry',
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number];

interface FormValues {
  fullName: string;
  businessEmail: string;
  company: string;
  country: string;
  enquiryType: EnquiryType;
  message: string;
  website: string; // Anti-spam honeypot
}

interface FormErrors {
  fullName?: string;
  businessEmail?: string;
  company?: string;
  country?: string;
  enquiryType?: string;
  message?: string;
}

interface SubmissionResult {
  kind: 'dispatched' | 'queued';
  referenceId: string;
  message: string;
  detail: string;
}

const DESKS = [
  {
    title: 'General Enquiries',
    description:
      'House correspondence, brand information, and private hospitality enquiries.',
    address: SITE_BRAND.contactPlaceholders.generalEmail,
    defaultType: 'General Enquiry' as EnquiryType,
  },
  {
    title: 'Business & Trade Partnerships',
    description:
      'Strategic collaborations, luxury hospitality placements, and international alliances.',
    address: SITE_BRAND.contactPlaceholders.tradeEmail,
    defaultType: 'Business Partnerships' as EnquiryType,
  },
  {
    title: 'International Distributor Enquiries',
    description:
      'Licensed importers, regional distribution groups, and duty-free retail partners.',
    address: SITE_BRAND.contactPlaceholders.tradeEmail,
    defaultType: 'Distributor Enquiry' as EnquiryType,
  },
  {
    title: 'Media Enquiries',
    description:
      'Editorial requests, high-resolution vessel imagery, and official House statements.',
    address: SITE_BRAND.contactPlaceholders.pressEmail,
    defaultType: 'Media & Press Enquiry' as EnquiryType,
  },
  {
    title: 'Supplier Enquiries',
    description:
      'Glassmakers, closure engineers, packaging artisans, and production specialists.',
    address: SITE_BRAND.contactPlaceholders.tradeEmail,
    defaultType: 'Supplier Enquiry' as EnquiryType,
  },
];

const INITIAL_FORM: FormValues = {
  fullName: '',
  businessEmail: '',
  company: '',
  country: '',
  enquiryType: 'General Enquiry',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactPageProps {
  onNavigate?: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(data.businessEmail.trim())) {
      next.businessEmail = 'Please enter a valid business email address.';
    }
    if (data.company.trim().length < 2) {
      next.company = 'Please enter your company or organization name.';
    }
    if (data.country.trim().length < 2) {
      next.country = 'Please specify your country or region.';
    }
    if (!ENQUIRY_TYPES.includes(data.enquiryType)) {
      next.enquiryType = 'Please select an enquiry category.';
    }
    if (data.message.trim().length < 20) {
      next.message = 'Please provide at least 20 characters describing your enquiry.';
    }
    return next;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSelectDesk = (type: EnquiryType) => {
    handleFieldChange('enquiryType', type);
    const formEl = document.getElementById('varelion-enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setResult(null);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to process your enquiry at this time. Please verify your details and try again.'
        );
        return;
      }

      setResult({
        kind: payload.deliveryMode === 'webhook' ? 'dispatched' : 'queued',
        referenceId: payload.referenceId,
        message: payload.message,
        detail: payload.detail,
      });
      setValues(INITIAL_FORM);
      setErrors({});
    } catch {
      setServerError(
        'Could not reach the House enquiry server. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="animate-varelion-enter max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            House Correspondence
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            CONTACT THE HOUSE
            <span className="mt-3 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
              International Luxury Spirits Distributor, Trade & Media Enquiries
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed font-light text-[#EEE9DC]/74 sm:text-lg">
            For trade distribution, strategic partnerships, supplier introductions, press
            requests, or general correspondence with The House of VARELION.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Five Enquiry Desks */}
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
              Enquiry Desks
            </p>
            <div className="divide-y divide-[#C5A05B]/15 border-y border-[#C5A05B]/15">
              {DESKS.map((desk) => {
                const isSelected = values.enquiryType === desk.defaultType;
                return (
                  <div key={desk.title} className="py-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-xl font-normal text-[#EEE9DC]">
                          {desk.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed font-light text-[#EEE9DC]/65">
                          {desk.description}
                        </p>
                        <p className="mt-2 break-all text-xs text-[#80633C]">
                          {desk.address}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectDesk(desk.defaultType)}
                        className={`inline-flex min-h-[44px] min-w-[84px] shrink-0 cursor-pointer items-center justify-center border px-3.5 py-2 text-xs tracking-[0.14em] whitespace-nowrap uppercase transition-colors lg:min-h-[36px] ${
                          isSelected
                            ? 'border-[#C5A05B] bg-[#C5A05B]/15 text-[#C5A05B]'
                            : 'border-[#EEE9DC]/15 text-[#EEE9DC]/75 hover:border-[#C5A05B]/50 hover:text-[#C5A05B]'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Select'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border border-[#C5A05B]/15 bg-[#111111] p-5">
              <p className="text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                Registered Address Placeholder
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#EEE9DC]/70">
                {SITE_BRAND.contactPlaceholders.headquarters}.{' '}
                {SITE_BRAND.contactPlaceholders.corporateEntity}.
              </p>
              {onNavigate && (
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#C5A05B]/15 pt-4 text-xs">
                  <SpaLink
                    route={{ page: 'collection' }}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
                  >
                    Explore the Spirits Collection
                  </SpaLink>
                  <SpaLink
                    route={{ page: 'craftsmanship' }}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
                  >
                    Craftsmanship Standards
                  </SpaLink>
                  <SpaLink
                    route={{ page: 'house' }}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[44px] items-center text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] lg:min-h-0"
                  >
                    The House Philosophy
                  </SpaLink>
                </div>
              )}
            </div>
          </div>

          {/* Right: Functional Validated Contact Form */}
          <div id="varelion-enquiry-form" className="scroll-mt-24 lg:col-span-7">
            <div className="border border-[#C5A05B]/20 bg-[#111111] p-6 sm:p-10">
              <p className="text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
                Direct Enquiry Form
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal text-[#EEE9DC] sm:text-3xl">
                Submit a Trade or House Enquiry
              </h2>

              {/* Verified Server Response Banner */}
              {result && (
                <div
                  role="status"
                  className="mt-6 border border-[#C5A05B]/45 bg-[#263A32]/35 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A05B]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <p className="text-sm font-medium text-[#EEE9DC]">
                        {result.message}
                      </p>
                      <p className="text-xs leading-relaxed text-[#EEE9DC]/75">
                        {result.detail}
                      </p>
                      <p className="pt-1 text-xs font-medium tracking-[0.14em] text-[#C5A05B] tabular-nums uppercase">
                        Reference: {result.referenceId}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Server / Submission Error Banner */}
              {serverError && (
                <div
                  role="alert"
                  className="mt-6 border border-red-400/40 bg-red-950/35 p-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-red-100">{serverError}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                    >
                      Full Name <span className="text-[#C5A05B]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={120}
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g., Eleanor Vance"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] placeholder-[#EEE9DC]/35 transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessEmail"
                      className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                    >
                      Business Email <span className="text-[#C5A05B]">*</span>
                    </label>
                    <input
                      id="businessEmail"
                      name="businessEmail"
                      type="email"
                      required
                      maxLength={160}
                      value={values.businessEmail}
                      onChange={(e) => handleFieldChange('businessEmail', e.target.value)}
                      placeholder="name@organization.com"
                      aria-invalid={Boolean(errors.businessEmail)}
                      className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] placeholder-[#EEE9DC]/35 transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                    {errors.businessEmail && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.businessEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                    >
                      Company / Organization <span className="text-[#C5A05B]">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      maxLength={140}
                      value={values.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder="Organization name"
                      aria-invalid={Boolean(errors.company)}
                      className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] placeholder-[#EEE9DC]/35 transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                    {errors.company && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                    >
                      Country / Market <span className="text-[#C5A05B]">*</span>
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      required
                      maxLength={100}
                      value={values.country}
                      onChange={(e) => handleFieldChange('country', e.target.value)}
                      placeholder="e.g., United Kingdom"
                      aria-invalid={Boolean(errors.country)}
                      className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] placeholder-[#EEE9DC]/35 transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                    {errors.country && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.country}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiryType"
                    className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                  >
                    Enquiry Type <span className="text-[#C5A05B]">*</span>
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={values.enquiryType}
                    onChange={(e) =>
                      handleFieldChange('enquiryType', e.target.value as EnquiryType)
                    }
                    className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#080808] text-[#EEE9DC]">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.enquiryType && (
                    <p className="mt-1.5 text-xs text-red-300">{errors.enquiryType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                  >
                    Message <span className="text-[#C5A05B]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2500}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Please share details regarding your market, enquiry scope, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full resize-y border border-[#C5A05B]/25 bg-[#080808] px-4 py-3 text-base leading-relaxed text-[#EEE9DC] placeholder-[#EEE9DC]/35 transition-colors focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                  />
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    {errors.message ? (
                      <span className="text-red-300">{errors.message}</span>
                    ) : (
                      <span className="text-[#EEE9DC]/55">Minimum 20 characters</span>
                    )}
                    <span className="text-[#EEE9DC]/55 tabular-nums">
                      {values.message.length} / 2500
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-stretch justify-between gap-4 border-t border-[#C5A05B]/15 pt-6 sm:flex-row sm:items-center">
                  <p className="max-w-xs text-xs leading-relaxed text-[#EEE9DC]/55">
                    Submissions are validated and processed directly by the House backend API.
                    For adults of legal drinking age only.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#C5A05B] px-7 py-3.5 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#080808] uppercase transition-colors hover:bg-[#d4b270] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{isSubmitting ? 'Submitting…' : 'Submit Enquiry'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
