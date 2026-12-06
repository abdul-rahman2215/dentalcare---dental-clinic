import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageTransitionWrapper } from '../components/ui/MotionPrimitives';

export function NotFoundPage() {
  return (
    <PageTransitionWrapper>
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="tabular-nums text-xs font-medium tracking-wider text-[#C2A478] uppercase">
          404 · Page Unavailable
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#183D35] sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#183D35]/75">
          The link you followed may be outdated or misspelled. Return to our homepage or browse our clinical treatments below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="group inline-flex min-h-[44px] items-center gap-2 bg-[#183D35] px-6 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#102B25]"
          >
            <span>Return Home</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/treatments"
            className="inline-flex min-h-[44px] items-center border border-[#183D35]/25 px-6 py-2.5 text-sm font-medium text-[#183D35] hover:border-[#183D35]"
          >
            Explore Treatments
          </Link>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
