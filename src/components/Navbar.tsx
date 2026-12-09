import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/siteConfig';
import { VarelionCrest } from './VarelionCrest';
import { SpaLink } from './SpaLink';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; matchPages: PageRoute['page'][] }[] = [
  { label: 'HOME', route: { page: 'home' }, matchPages: ['home'] },
  { label: 'THE HOUSE', route: { page: 'house' }, matchPages: ['house'] },
  { label: 'COLLECTION', route: { page: 'collection' }, matchPages: ['collection', 'product'] },
  { label: 'CRAFTSMANSHIP', route: { page: 'craftsmanship' }, matchPages: ['craftsmanship'] },
  { label: 'JOURNAL', route: { page: 'journal' }, matchPages: ['journal', 'article'] },
  { label: 'CONTACT', route: { page: 'contact' }, matchPages: ['contact'] },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-[#C5A05B]/15 bg-[#080808]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#080808]/90 via-[#080808]/55 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark + Crest */}
          <SpaLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            onAfterNavigate={closeMobile}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-left"
            aria-label="VARELION — Return to Home"
          >
            <VarelionCrest
              size={28}
              className="transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-serif text-xl font-medium tracking-[0.26em] text-[#EEE9DC] transition-colors duration-200 group-hover:text-[#C5A05B] sm:text-2xl">
              VARELION
            </span>
          </SpaLink>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPages.includes(currentRoute.page);
              return (
                <SpaLink
                  key={item.label}
                  route={item.route}
                  onNavigate={onNavigate}
                  onAfterNavigate={closeMobile}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative shrink-0 py-1.5 text-[11px] font-medium tracking-[0.22em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-[#C5A05B]'
                      : 'text-[#EEE9DC]/80 hover:text-[#C5A05B]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-px origin-left bg-[#C5A05B] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </SpaLink>
              );
            })}
          </nav>

          {/* Zone 3: Mobile Menu Affordance */}
          <div className="flex shrink-0 items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#EEE9DC] transition-colors hover:text-[#C5A05B]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col bg-[#080808] pt-24 pb-10 lg:hidden"
          >
            <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between px-8">
              <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-[#C5A05B]/15">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = item.matchPages.includes(currentRoute.page);
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                    >
                      <SpaLink
                        route={item.route}
                        onNavigate={onNavigate}
                        onAfterNavigate={closeMobile}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between border-b border-[#C5A05B]/15 py-5 text-left text-sm tracking-[0.24em] transition-colors ${
                          isActive ? 'text-[#C5A05B]' : 'text-[#EEE9DC]/85 hover:text-[#C5A05B]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className="font-serif text-xs tracking-normal text-[#80633C]"
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                      </SpaLink>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-8 border-t border-[#C5A05B]/15 pt-6 text-center">
                <p className="font-serif text-sm tracking-[0.2em] text-[#C5A05B]">
                  THE ART OF DISTINCTION.
                </p>
                <p className="mt-2 text-xs text-[#EEE9DC]/55">
                  Please enjoy VARELION responsibly.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
