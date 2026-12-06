import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Treatments', to: '/treatments' },
  { label: 'Our Dentists', to: '/our-dentists' },
  { label: 'Clinic Gallery', to: '/clinic-gallery' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#183D35]/12 bg-[#FAF8F3]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 font-serif text-2xl font-semibold tracking-tight text-[#183D35] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D35]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-[#C2A478]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6.5 8.5C6.5 5.4 8.7 3.8 11 4.4C11.6 4.6 12.4 4.6 13 4.4C15.3 3.8 17.5 5.4 17.5 8.5C17.5 11.4 16 14 15.2 18.8C15 19.9 13.7 20.1 13.1 18.2L12.3 15.6C12.1 15 11.9 15 11.7 15.6L10.9 18.2C10.3 20.1 9 19.9 8.8 18.8C8 14 6.5 11.4 6.5 8.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span>DentalCare</span>
        </Link>

        {/* Zone 2: Clean single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D35] ${
                  isActive
                    ? 'text-[#183D35] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#C2A478]'
                    : 'text-[#183D35]/72 hover:text-[#183D35]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/book-appointment"
            className="hidden min-h-[40px] items-center justify-center bg-[#183D35] px-5 py-2 text-xs font-medium tracking-wide text-[#FAF8F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#102B25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] sm:inline-flex"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#183D35]/15 text-[#183D35] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[#183D35]/12 bg-[#FAF8F3] px-4 py-5 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center px-3 text-base font-medium ${
                    isActive ? 'bg-[#F0E7DB] text-[#183D35]' : 'text-[#183D35]/80'
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `min-h-[44px] flex items-center px-3 text-base font-medium ${
                      isActive ? 'bg-[#F0E7DB] text-[#183D35]' : 'text-[#183D35]/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 pt-3 border-t border-[#183D35]/12">
                <Link
                  to="/book-appointment"
                  className="flex min-h-[44px] w-full items-center justify-center bg-[#183D35] px-5 py-2.5 text-sm font-medium text-[#FAF8F3]"
                >
                  Book Appointment
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
