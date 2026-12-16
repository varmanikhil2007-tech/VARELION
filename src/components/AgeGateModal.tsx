import { useState, type FormEvent } from 'react';
import {
  JURISDICTIONS,
  SITE_BRAND,
  type JurisdictionConfig,
} from '../data/siteConfig';
import { VarelionCrest } from './VarelionCrest';

interface AgeGateModalProps {
  initialJurisdictionCode: string;
  onVerified: (jurisdiction: JurisdictionConfig, remember: boolean) => void;
}

function calculateAge(year: number, month: number, day: number): number {
  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() + 1 - month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

export function AgeGateModal({
  initialJurisdictionCode,
  onVerified,
}: AgeGateModalProps) {
  const [selectedCode, setSelectedCode] = useState(initialJurisdictionCode);
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [remember, setRemember] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isUnderage, setIsUnderage] = useState(false);

  const jurisdiction =
    JURISDICTIONS.find((j) => j.code === selectedCode) ?? JURISDICTIONS[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsedYear = Number.parseInt(year, 10);
    const parsedMonth = Number.parseInt(month, 10);
    const parsedDay = Number.parseInt(day, 10);
    const currentYear = new Date().getFullYear();

    if (
      Number.isNaN(parsedYear) ||
      Number.isNaN(parsedMonth) ||
      Number.isNaN(parsedDay) ||
      parsedYear < 1900 ||
      parsedYear > currentYear ||
      parsedMonth < 1 ||
      parsedMonth > 12 ||
      parsedDay < 1 ||
      parsedDay > 31
    ) {
      setErrorMsg('Please enter a valid date of birth (DD / MM / YYYY).');
      return;
    }

    // Validate real calendar date (e.g., reject Feb 30)
    const testDate = new Date(parsedYear, parsedMonth - 1, parsedDay);
    if (
      testDate.getFullYear() !== parsedYear ||
      testDate.getMonth() !== parsedMonth - 1 ||
      testDate.getDate() !== parsedDay
    ) {
      setErrorMsg('Please check the calendar date entered.');
      return;
    }

    const age = calculateAge(parsedYear, parsedMonth, parsedDay);
    if (age < jurisdiction.minimumAge) {
      setIsUnderage(true);
      return;
    }

    onVerified(jurisdiction, remember);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-y-auto bg-[#080808] px-5 py-10 text-[#EEE9DC]"
    >
      <div className="animate-varelion-enter w-full max-w-lg border border-[#C5A05B]/25 bg-[#111111] p-7 sm:p-11">
        <div className="flex flex-col items-center text-center">
          <VarelionCrest size={56} />
          <p className="mt-5 font-serif text-2xl tracking-[0.28em] text-[#EEE9DC]">
            {SITE_BRAND.name}
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
            {SITE_BRAND.tagline}
          </p>
          <div className="my-6 h-px w-16 bg-[#C5A05B]/45" aria-hidden="true" />
        </div>

        {isUnderage ? (
          <div className="text-center">
            <h1
              id="age-gate-title"
              className="font-serif text-2xl font-normal text-[#EEE9DC] sm:text-3xl"
            >
              Access Restricted
            </h1>
            <p className="mt-4 text-sm leading-relaxed font-light text-[#EEE9DC]/75">
              We are sorry, but you must be at least{' '}
              <span className="font-medium text-[#C5A05B]">
                {jurisdiction.minimumAge} years of age
              </span>{' '}
              in {jurisdiction.label} to view The House of VARELION.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#EEE9DC]/55">
              VARELION is committed to responsible marketing and strictly prohibits access to
              promotional spirits content by individuals below legal drinking age.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href={jurisdiction.resourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${jurisdiction.resourceLabel} responsible drinking guidance (opens in a new tab)`}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#C5A05B] px-6 py-3 text-center text-xs tracking-[0.18em] text-[#C5A05B] uppercase transition-colors hover:bg-[#C5A05B] hover:text-[#080808]"
              >
                Visit {jurisdiction.resourceLabel}
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsUnderage(false);
                  setDay('');
                  setMonth('');
                  setYear('');
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-4 text-xs text-[#EEE9DC]/65 underline underline-offset-4 hover:text-[#EEE9DC]"
              >
                Re-enter Date of Birth
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-center">
              <h1
                id="age-gate-title"
                className="font-serif text-2xl font-normal tracking-[0.03em] text-[#EEE9DC] sm:text-3xl"
              >
                Verify Your Legal Drinking Age
              </h1>
              <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/72">
                To enter The House of VARELION, please select your jurisdiction and confirm
                that you meet the statutory age requirement ({jurisdiction.minimumAge}+).
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              {/* Configurable Jurisdiction Selector */}
              <div>
                <label
                  htmlFor="age-jurisdiction"
                  className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase"
                >
                  Jurisdiction / Region
                </label>
                <select
                  id="age-jurisdiction"
                  value={selectedCode}
                  onChange={(e) => {
                    setSelectedCode(e.target.value);
                    setErrorMsg(null);
                  }}
                  className="mt-2 min-h-[46px] w-full border border-[#C5A05B]/30 bg-[#080808] px-4 py-3 text-base text-[#EEE9DC] focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                >
                  {JURISDICTIONS.map((item) => (
                    <option
                      key={item.code}
                      value={item.code}
                      className="bg-[#080808] text-[#EEE9DC]"
                    >
                      {item.label} ({item.minimumAge}+)
                    </option>
                  ))}
                </select>
              </div>

              {/* Date of Birth Inputs */}
              <div>
                <span className="block text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase">
                  Date of Birth
                </span>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="dob-day" className="sr-only">
                      Day
                    </label>
                    <input
                      id="dob-day"
                      type="text"
                      inputMode="numeric"
                      maxLength={2}
                      placeholder="DD"
                      value={day}
                      onChange={(e) => setDay(e.target.value.replace(/\D/g, ''))}
                      className="min-h-[46px] w-full border border-[#C5A05B]/30 bg-[#080808] px-3 py-3 text-center text-base tracking-[0.15em] text-[#EEE9DC] tabular-nums placeholder-[#EEE9DC]/35 focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="dob-month" className="sr-only">
                      Month
                    </label>
                    <input
                      id="dob-month"
                      type="text"
                      inputMode="numeric"
                      maxLength={2}
                      placeholder="MM"
                      value={month}
                      onChange={(e) => setMonth(e.target.value.replace(/\D/g, ''))}
                      className="min-h-[46px] w-full border border-[#C5A05B]/30 bg-[#080808] px-3 py-3 text-center text-base tracking-[0.15em] text-[#EEE9DC] tabular-nums placeholder-[#EEE9DC]/35 focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="dob-year" className="sr-only">
                      Year
                    </label>
                    <input
                      id="dob-year"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="YYYY"
                      value={year}
                      onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))}
                      className="min-h-[46px] w-full border border-[#C5A05B]/30 bg-[#080808] px-3 py-3 text-center text-base tracking-[0.15em] text-[#EEE9DC] tabular-nums placeholder-[#EEE9DC]/35 focus:border-[#C5A05B] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="text-center text-xs text-red-300">
                  {errorMsg}
                </p>
              )}

              <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-3 py-1 text-left text-xs text-[#EEE9DC]/70">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-[#C5A05B]"
                />
                <span>Remember my confirmation on this device (do not use on shared devices)</span>
              </label>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="min-h-[48px] w-full cursor-pointer bg-[#C5A05B] px-5 py-3.5 text-center text-xs font-medium tracking-[0.2em] text-[#080808] uppercase transition-colors hover:bg-[#d4b270]"
                >
                  Enter The House ({jurisdiction.minimumAge}+)
                </button>

                <button
                  type="button"
                  onClick={() => setIsUnderage(true)}
                  className="min-h-[46px] w-full cursor-pointer border border-[#EEE9DC]/20 px-5 py-3 text-center text-xs tracking-[0.18em] text-[#EEE9DC]/70 uppercase transition-colors hover:border-[#EEE9DC]/40 hover:text-[#EEE9DC]"
                >
                  I Am Under {jurisdiction.minimumAge}
                </button>
              </div>
            </form>

            {/* Jurisdiction-Specific Legal Notice */}
            <div className="mt-7 border-t border-[#C5A05B]/15 pt-5 text-center">
              <p className="text-xs leading-relaxed text-[#EEE9DC]/60">
                {jurisdiction.legalNotice} {jurisdiction.advertisingNote}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
