import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import {
  DENTISTS,
  SPECIALIZATION_FILTERS,
  type DentistProfile,
  type SpecializationFilter,
} from '../data/dentists';
import { DentistPortrait } from '../components/ui/DentistPortrait';
import { PageTransitionWrapper, RevealSection } from '../components/ui/MotionPrimitives';

export function OurDentistsPage() {
  const [selectedSpec, setSelectedSpec] = useState<SpecializationFilter>('All');
  const [activeDentist, setActiveDentist] = useState<DentistProfile | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredDentists = useMemo(() => {
    if (selectedSpec === 'All') return DENTISTS;
    return DENTISTS.filter((d) => d.specialization === selectedSpec);
  }, [selectedSpec]);

  useEffect(() => {
    if (!activeDentist) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDentist(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDentist]);

  return (
    <PageTransitionWrapper>
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Our Clinical Team
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Six clinicians united by unhurried care and clinical precision.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Filter by clinical focus to review educational profiles, spoken languages, and areas of expertise, or select a clinician directly when preparing an appointment request.
          </p>
        </div>
      </section>

      {/* Specialization Filters */}
      <section className="border-b border-[#183D35]/12 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter dentists by specialization"
          >
            {SPECIALIZATION_FILTERS.map((spec) => {
              const active = selectedSpec === spec;
              return (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSelectedSpec(spec)}
                  aria-pressed={active}
                  className={`min-h-[40px] border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                    active
                      ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                      : 'border-[#183D35]/15 bg-[#FAF8F3] text-[#183D35]/80 hover:border-[#183D35]/45'
                  }`}
                >
                  {spec}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[#183D35]/65">
            <span className="tabular-nums">
              Showing {filteredDentists.length} of {DENTISTS.length} clinicians
            </span>
            {selectedSpec !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedSpec('All')}
                className="inline-flex items-center gap-1.5 font-medium text-[#183D35] hover:text-[#C2A478]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show all clinicians</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Dentist Grid */}
      <section className="bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredDentists.map((dentist, idx) => (
              <RevealSection key={dentist.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col border border-[#183D35]/14 bg-white">
                  <div className="aspect-[3/4] overflow-hidden bg-[#F0E7DB]">
                    <DentistPortrait
                      dentist={dentist}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="text-xs font-medium text-[#C2A478]">
                        {dentist.specialization}
                      </div>
                      <h2 className="mt-1 font-serif text-2xl font-medium text-[#183D35]">
                        {dentist.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#183D35]/70">{dentist.title}</p>
                      <p className="mt-2 text-xs text-[#183D35]/55">
                        {dentist.qualifications}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#183D35]/78">
                        {dentist.biography}
                      </p>

                      <div className="mt-5 border-t border-[#183D35]/10 pt-4 text-xs text-[#183D35]/70">
                        <span className="font-medium text-[#183D35]">Languages: </span>
                        <span>{dentist.languages.join(' · ')}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#183D35]/12 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveDentist(dentist)}
                        className="min-h-[38px] border border-[#183D35]/20 px-4 py-1.5 text-xs font-medium text-[#183D35] transition-colors hover:border-[#183D35] hover:bg-[#F0E7DB]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                      >
                        Full Profile
                      </button>
                      <Link
                        to={`/book-appointment?dentist=${encodeURIComponent(dentist.id)}`}
                        className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-[#183D35] hover:text-[#C2A478]"
                      >
                        <span>Select for visit</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Profile Modal */}
      <AnimatePresence>
        {activeDentist && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B25]/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dentist-modal-title"
            onClick={() => setActiveDentist(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#183D35]/20 bg-[#FAF8F3]"
            >
              <button
                type="button"
                onClick={() => setActiveDentist(null)}
                aria-label="Close clinician profile"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center border border-[#183D35]/20 bg-[#FAF8F3] text-[#183D35] hover:bg-[#F0E7DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="aspect-[3/4] bg-[#F0E7DB] md:col-span-5 md:aspect-auto">
                  <DentistPortrait dentist={activeDentist} />
                </div>

                <div className="p-7 sm:p-8 md:col-span-7">
                  <p className="text-xs font-medium text-[#C2A478]">
                    {activeDentist.specialization}
                  </p>
                  <h2
                    id="dentist-modal-title"
                    className="mt-1 font-serif text-3xl font-medium text-[#183D35]"
                  >
                    {activeDentist.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#183D35]/75">{activeDentist.title}</p>
                  <p className="mt-2 text-xs text-[#183D35]/60">
                    {activeDentist.qualifications}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#183D35]/80">
                    {activeDentist.biography}
                  </p>

                  <div className="mt-6 border-t border-[#183D35]/12 pt-5">
                    <h3 className="text-xs font-medium tracking-wider text-[#183D35]/65 uppercase">
                      Areas of Clinical Focus
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#183D35]/85">
                      {activeDentist.areasOfExpertise.map((area) => (
                        <li key={area} className="flex items-center gap-2">
                          <span className="h-1 w-1 bg-[#C2A478]" aria-hidden="true" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#183D35]/12 pt-4 text-xs text-[#183D35]/75">
                    <span className="font-medium text-[#183D35]">Languages: </span>
                    <span>{activeDentist.languages.join(' · ')}</span>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/book-appointment?dentist=${encodeURIComponent(activeDentist.id)}`}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#183D35] px-6 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
                    >
                      <span>Request Visit with {activeDentist.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransitionWrapper>
  );
}
