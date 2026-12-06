import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { FAQS, FAQ_CATEGORIES, type FaqCategory } from '../data/faqs';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { PageTransitionWrapper } from '../components/ui/MotionPrimitives';

export function FaqsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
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
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Oral Health Guidance
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Responsible general answers across preventive hygiene, restorative timelines, orthodontics, cosmetic dentistry, and appointment preparation.
          </p>
        </div>
      </section>

      <section className="border-b border-[#183D35]/12 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="faq-search" className="sr-only">
                Search questions
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#183D35]/45"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions, e.g. retainers, sensitivity…"
                className="min-h-[44px] w-full border border-[#183D35]/20 bg-[#FAF8F3] pr-4 pl-10 text-sm text-[#183D35] placeholder:text-[#183D35]/45 focus:border-[#183D35] focus:outline-none"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter FAQs by topic"
            >
              {FAQ_CATEGORIES.map((category) => {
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
                        : 'border-[#183D35]/15 bg-[#FAF8F3] text-[#183D35]/80 hover:border-[#183D35]/45'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#183D35]/10 pt-4 text-xs text-[#183D35]/70">
            <span className="tabular-nums">
              Showing {filteredFaqs.length} of {FAQS.length} questions
            </span>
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

      <section className="bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="border border-[#183D35]/14 bg-white p-12 text-center">
              <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                No questions matched your search.
              </h2>
              <p className="mt-2 text-sm text-[#183D35]/70">
                Try broadening your keywords or reset the topic filter to browse all twenty questions.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 bg-[#183D35] px-5 py-2.5 text-xs font-medium text-[#FAF8F3]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show all questions</span>
              </button>
            </div>
          ) : (
            <FaqAccordion items={filteredFaqs} allowMultiple={true} />
          )}

          <div className="mt-14 flex flex-col justify-between gap-6 border border-[#183D35]/14 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                Have a specific question for our team?
              </h2>
              <p className="mt-1 text-sm text-[#183D35]/75">
                Prepare a general enquiry or request an individual consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center border border-[#183D35]/25 px-5 py-2 text-xs font-medium text-[#183D35] hover:border-[#183D35]"
              >
                Contact Clinic
              </Link>
              <Link
                to="/book-appointment"
                className="group inline-flex min-h-[42px] items-center gap-2 bg-[#183D35] px-5 py-2 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
