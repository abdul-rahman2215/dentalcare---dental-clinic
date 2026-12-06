import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  TREATMENTS,
  TREATMENT_CATEGORIES,
  type TreatmentCategory,
} from '../data/treatments';
import { PageTransitionWrapper, RevealSection } from '../components/ui/MotionPrimitives';

export function TreatmentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TreatmentCategory>('All');

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TREATMENTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortSummary.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <PageTransitionWrapper>
      {/* Page Header */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Clinical Directory
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Twelve disciplines of preventive, restorative, and aesthetic care.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Explore individual treatments to understand purpose, general clinical stages, suitability considerations, and aftercare guidance before requesting a consultation.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="border-b border-[#183D35]/12 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="treatment-search" className="sr-only">
                Search treatments
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#183D35]/45"
                aria-hidden="true"
              />
              <input
                id="treatment-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments, e.g. implants, aligners…"
                className="min-h-[44px] w-full border border-[#183D35]/20 bg-[#FAF8F3] pr-4 pl-10 text-sm text-[#183D35] placeholder:text-[#183D35]/45 focus:border-[#183D35] focus:outline-none"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter treatments by category"
            >
              {TREATMENT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`min-h-[40px] border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                      active
                        ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                        : 'border-[#183D35]/15 bg-[#FAF8F3] text-[#183D35]/80 hover:border-[#183D35]/45 hover:text-[#183D35]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#183D35]/10 pt-4 text-xs text-[#183D35]/70">
            <p className="tabular-nums">
              Showing {filteredTreatments.length} of {TREATMENTS.length} treatments
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-medium text-[#183D35] hover:text-[#C2A478]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredTreatments.length === 0 ? (
            <div className="border border-[#183D35]/14 bg-white p-12 text-center">
              <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                No treatments match your current selection.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#183D35]/70">
                Try clearing your search term or selecting a broader clinical category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 bg-[#183D35] px-5 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show all treatments</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTreatments.map((treatment, idx) => (
                <RevealSection key={treatment.id} delay={Math.min(idx * 0.04, 0.25)}>
                  <article className="flex h-full flex-col justify-between border border-[#183D35]/14 bg-white p-7 transition-colors hover:border-[#183D35]/40">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#183D35]/60">
                        <div>
                          <span className="tabular-nums font-medium text-[#C2A478]">
                            {treatment.indexNumber}
                          </span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{treatment.category}</span>
                        </div>
                        {treatment.hasInteractiveImplant3D && (
                          <span className="text-[11px] font-medium text-[#183D35]">
                            Interactive 3D
                          </span>
                        )}
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-medium text-[#183D35]">
                        <Link
                          to={`/treatments/${treatment.id}`}
                          className="hover:text-[#C2A478] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                        >
                          {treatment.name}
                        </Link>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#183D35]/78">
                        {treatment.shortSummary}
                      </p>

                      <p className="mt-4 text-xs text-[#183D35]/60">
                        Typical visit: <span className="tabular-nums">{treatment.typicalVisitTime}</span>
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#183D35]/10 pt-4 text-xs font-medium">
                      <Link
                        to={`/treatments/${treatment.id}`}
                        className="group inline-flex items-center gap-1.5 text-[#183D35] hover:text-[#102B25]"
                      >
                        <span>Treatment details</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        to={`/book-appointment?treatment=${encodeURIComponent(treatment.id)}`}
                        className="text-[#183D35]/70 underline-offset-4 hover:text-[#183D35] hover:underline"
                      >
                        Book this service
                      </Link>
                    </div>
                  </article>
                </RevealSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
