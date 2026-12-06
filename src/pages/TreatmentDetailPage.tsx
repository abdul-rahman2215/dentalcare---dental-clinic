import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getTreatmentById, TREATMENTS } from '../data/treatments';
import { PageTransitionWrapper, RevealSection } from '../components/ui/MotionPrimitives';
import { FaqAccordion } from '../components/ui/FaqAccordion';

const ImplantVisualizerCanvas = lazy(() =>
  import('../components/three/ImplantVisualizerCanvas').then((m) => ({
    default: m.ImplantVisualizerCanvas,
  }))
);

export function TreatmentDetailPage() {
  const { treatmentId } = useParams<{ treatmentId: string }>();
  const treatment = treatmentId ? getTreatmentById(treatmentId) : undefined;

  if (!treatment) {
    return (
      <PageTransitionWrapper>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Treatment Not Found
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#183D35]">
            We could not locate that treatment guide.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#183D35]/75">
            The requested treatment identifier may have moved or is unavailable. Browse our twelve clinical disciplines below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/treatments"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#183D35] px-6 py-2.5 text-sm font-medium text-[#FAF8F3]"
            >
              View All Treatments
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center border border-[#183D35]/25 px-6 py-2.5 text-sm font-medium text-[#183D35]"
            >
              Return Home
            </Link>
          </div>
        </section>
      </PageTransitionWrapper>
    );
  }

  const relatedTreatments = treatment.relatedIds
    .map((id) => getTreatmentById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <PageTransitionWrapper>
      {/* Breadcrumb & Hero */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#183D35]/70 hover:text-[#183D35]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Treatments</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs text-[#C2A478] font-medium">
                <span className="tabular-nums">{treatment.indexNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.category}</span>
              </div>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
                {treatment.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#183D35]/80 sm:text-lg">
                {treatment.overview}
              </p>
            </div>

            <div className="border border-[#183D35]/14 bg-white p-6 lg:col-span-4">
              <div className="text-xs text-[#183D35]/60">Illustrative Visit Cadence</div>
              <div className="mt-1 font-serif text-xl font-medium text-[#183D35] tabular-nums">
                {treatment.typicalVisitTime}
              </div>
              <Link
                to={`/book-appointment?treatment=${encodeURIComponent(treatment.id)}`}
                className="group mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#183D35] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#102B25]"
              >
                <span>Request {treatment.name}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Implant Explorer (exclusively on Dental Implants page) */}
      {treatment.hasInteractiveImplant3D && (
        <section className="border-b border-[#183D35]/12 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="mb-8 max-w-2xl">
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Interactive 3D Anatomy
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#183D35]">
                Explore the Dental Implant Assembly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#183D35]/75">
                Inspect the crown, anodized titanium abutment, and threaded implant fixture in assembled or exploded configuration.
              </p>
            </RevealSection>

            <Suspense
              fallback={
                <div className="flex h-[460px] items-center justify-center border border-[#183D35]/15 bg-[#F0E7DB]/60 text-sm text-[#183D35]/70">
                  Loading interactive 3D dental implant model…
                </div>
              }
            >
              <ImplantVisualizerCanvas />
            </Suspense>
          </div>
        </section>
      )}

      {/* Purpose & Clinical Procedure */}
      <section className="border-b border-[#183D35]/12 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-medium text-[#183D35]">
                Clinical Purpose
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#183D35]/80">
                {treatment.purpose}
              </p>

              <div className="mt-8 border border-[#183D35]/12 bg-[#FAF8F3] p-6">
                <h3 className="font-serif text-xl font-medium text-[#183D35]">
                  Educational Note
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#183D35]/75">
                  This overview provides general patient education and does not constitute an individualized diagnosis or guarantee of clinical outcome. Suitability and healing timelines are determined after an in-person examination.
                </p>
              </div>
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-[#183D35]">
                General Procedure Sequence
              </h2>
              <ol className="mt-6 space-y-4">
                {treatment.procedureSteps.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-4 border border-[#183D35]/12 bg-[#FAF8F3] p-5"
                  >
                    <span className="tabular-nums font-serif text-xl font-medium text-[#C2A478]">
                      0{i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#183D35]/85 sm:text-base">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Suitability & Aftercare */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <RevealSection className="border border-[#183D35]/14 bg-white p-8">
              <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                Suitability Considerations
              </h2>
              <ul className="mt-5 space-y-3.5">
                {treatment.suitabilityConsiderations.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#183D35]/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A478]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>

            <RevealSection delay={0.08} className="border border-[#183D35]/14 bg-white p-8">
              <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                Aftercare Guidance
              </h2>
              <ul className="mt-5 space-y-3.5">
                {treatment.aftercareGuidance.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#183D35]/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#183D35]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Treatment FAQs */}
      <section className="border-b border-[#183D35]/12 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-[#183D35]">
            Questions about {treatment.name}
          </h2>
          <div className="mt-8">
            <FaqAccordion items={treatment.faqs} />
          </div>
        </div>
      </section>

      {/* Related Treatments & CTA */}
      <section className="bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#183D35]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Complementary Care
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-[#183D35]">
                Related Treatments
              </h2>
            </div>
            <Link
              to={`/book-appointment?treatment=${encodeURIComponent(treatment.id)}`}
              className="group inline-flex min-h-[42px] items-center gap-2 bg-[#183D35] px-5 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
            >
              <span>Schedule Consultation</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {(relatedTreatments.length > 0 ? relatedTreatments : TREATMENTS.slice(0, 3)).map(
              (rel) => (
                <Link
                  key={rel.id}
                  to={`/treatments/${rel.id}`}
                  className="group flex flex-col justify-between border border-[#183D35]/14 bg-white p-6 transition-colors hover:border-[#183D35]"
                >
                  <div>
                    <div className="text-xs text-[#183D35]/60">
                      <span className="tabular-nums text-[#C2A478]">{rel.indexNumber}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{rel.category}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#183D35] group-hover:text-[#C2A478]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#183D35]/75">{rel.shortSummary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#183D35]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
