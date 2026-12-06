import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinic';
import { TREATMENTS } from '../data/treatments';
import { DENTISTS } from '../data/dentists';
import { FAQS } from '../data/faqs';
import {
  ImageMaskReveal,
  PageTransitionWrapper,
  RevealSection,
  TiltCard,
} from '../components/ui/MotionPrimitives';
import { SmileComparisonSlider } from '../components/ui/SmileComparisonSlider';
import { DentistPortrait } from '../components/ui/DentistPortrait';
import { FaqAccordion } from '../components/ui/FaqAccordion';

const HeroMolarCanvas = lazy(() =>
  import('../components/three/HeroMolarCanvas').then((m) => ({
    default: m.HeroMolarCanvas,
  }))
);

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const featuredTreatments = TREATMENTS.filter((t) => t.featured).slice(0, 6);
  const featuredDentists = DENTISTS.filter((d) => d.featured).slice(0, 3);
  const featuredFaqs = FAQS.filter((f) => f.featuredOnHome).slice(0, 5);

  return (
    <PageTransitionWrapper>
      {/* 1. Editorial Hero with Interactive 3D Molar */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <motion.p
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="text-xs font-medium tracking-wider text-[#C2A478] uppercase"
                >
                  Brookline District · Boutique Dentistry
                </motion.p>

                <motion.h1
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08 }}
                  className="mt-4 max-w-xl font-serif text-4xl leading-[1.06] font-medium tracking-tight text-[#183D35] sm:text-5xl lg:text-[3.75rem]"
                >
                  A healthier smile. A more confident you.
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16 }}
                  className="mt-6 max-w-lg text-base leading-relaxed text-[#183D35]/78"
                >
                  Unhurried preventive, restorative, and aesthetic dental care delivered inside quiet, sunlit architectural suites designed around comfort and clinical clarity.
                </motion.p>

                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24 }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <Link
                    to="/book-appointment"
                    className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#183D35] px-7 py-3 text-sm font-medium text-[#FAF8F3] transition-transform active:scale-[0.99] hover:bg-[#102B25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                  >
                    <span className="whitespace-nowrap">Book Appointment</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/treatments"
                    className="group inline-flex min-h-[46px] items-center gap-2 border border-[#183D35]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#183D35] transition-colors hover:border-[#183D35] hover:bg-[#F0E7DB]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                  >
                    <span className="whitespace-nowrap">Explore Treatments</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#183D35]/12 pt-6 text-xs text-[#183D35]/75">
                <div>
                  <span className="block font-serif text-lg font-medium text-[#183D35]">
                    Twelve Disciplines
                  </span>
                  <span>Preventive to implantology</span>
                </div>
                <div>
                  <span className="block font-serif text-lg font-medium text-[#183D35]">
                    Digital Scanning
                  </span>
                  <span>Optical 3D diagnostics</span>
                </div>
                <div>
                  <span className="block font-serif text-lg font-medium text-[#183D35]">
                    Private Suites
                  </span>
                  <span>Calm, daylight-lit care</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full border border-[#183D35]/15">
                <Suspense
                  fallback={
                    <div className="flex h-[410px] items-center justify-center bg-[#F0E7DB]/70 text-sm text-[#183D35]/70 sm:h-[480px] lg:h-[560px]">
                      Preparing interactive 3D enamel study…
                    </div>
                  }
                >
                  <HeroMolarCanvas />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clinic Introduction */}
      <section className="border-b border-[#183D35]/12 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ImageMaskReveal>
                <div className="aspect-[16/10] overflow-hidden border border-[#183D35]/12 bg-[#F0E7DB]">
                  <img
                    src={CLINIC_IMAGES.reception}
                    alt="DentalCare honed travertine reception lounge with forest green velvet seating"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageMaskReveal>
            </div>

            <div className="lg:col-span-5">
              <RevealSection>
                <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                  The Clinic Philosophy
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                  Thoughtful dentistry rooted in calm transparency.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#183D35]/78">
                  We designed DentalCare to replace clinical hurry with unhurried dialogue. Every consultation begins with listening, high-resolution optical diagnostics, and clear explanations in everyday language.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#183D35]/78">
                  By uniting conservative enamel preservation with contemporary restorative ceramics and calm interior architecture, visits feel composed from arrival to follow-up.
                </p>
                <div className="mt-7 flex items-center gap-6">
                  <Link
                    to="/clinic-gallery"
                    className="group inline-flex items-center gap-2 border-b border-[#183D35] pb-1 text-sm font-medium text-[#183D35] transition-colors hover:border-[#C2A478] hover:text-[#102B25]"
                  >
                    <span>Tour the Clinic Spaces</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Dental Treatments */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 border-b border-[#183D35]/14 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Clinical Disciplines
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                Featured Dental Treatments
              </h2>
            </div>
            <Link
              to="/treatments"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#183D35] hover:text-[#102B25]"
            >
              <span>View all twelve treatments</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.map((treatment, index) => (
              <RevealSection key={treatment.id} delay={index * 0.05}>
                <TiltCard className="h-full">
                  <article className="flex h-full flex-col justify-between border border-[#183D35]/14 bg-white p-7 transition-colors hover:border-[#183D35]/35">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#183D35]/60">
                        <span className="tabular-nums font-medium text-[#C2A478]">
                          {treatment.indexNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{treatment.category}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-medium text-[#183D35]">
                        <Link
                          to={`/treatments/${treatment.id}`}
                          className="hover:text-[#C2A478] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                        >
                          {treatment.name}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#183D35]/78">
                        {treatment.shortSummary}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#183D35]/10 pt-4 text-xs font-medium">
                      <Link
                        to={`/treatments/${treatment.id}`}
                        className="group inline-flex items-center gap-1.5 text-[#183D35] hover:text-[#102B25]"
                      >
                        <span>Learn more</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        to={`/book-appointment?treatment=${encodeURIComponent(treatment.id)}`}
                        className="text-[#183D35]/65 hover:text-[#183D35]"
                      >
                        Request visit
                      </Link>
                    </div>
                  </article>
                </TiltCard>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Illustrative Smile Comparison Slider */}
      <section className="border-b border-[#183D35]/12 bg-[#F0E7DB]/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Educational Visual Guide
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                Subtle refinement, natural enamel character.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#183D35]/78">
                Aesthetic care at DentalCare focuses on preserving natural translucency, balanced edge proportions, and healthy gum symmetry rather than flat, overly opaque uniformity.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#183D35]/70">
                Use the interactive comparison slider to inspect how conservative whitening, edge smoothing, and gentle alignment compare against baseline enamel wear. Outcomes vary individually following clinical assessment.
              </p>
              <div className="mt-7">
                <Link
                  to="/treatments/cosmetic-dentistry"
                  className="group inline-flex min-h-[42px] items-center gap-2 border border-[#183D35] px-5 py-2.5 text-xs font-medium text-[#183D35] transition-colors hover:bg-[#183D35] hover:text-[#FAF8F3]"
                >
                  <span>Explore Cosmetic Dentistry</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-7">
              <SmileComparisonSlider />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 5. Featured Dentist Profiles */}
      <section className="border-b border-[#183D35]/12 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 border-b border-[#183D35]/14 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Clinical Team
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                Clinicians dedicated to unhurried care.
              </h2>
            </div>
            <Link
              to="/our-dentists"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#183D35] hover:text-[#102B25]"
            >
              <span>Meet all six clinicians</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredDentists.map((dentist, index) => (
              <RevealSection key={dentist.id} delay={index * 0.08}>
                <article className="group flex h-full flex-col border border-[#183D35]/14 bg-[#FAF8F3]">
                  <div className="aspect-[3/4] overflow-hidden bg-[#F0E7DB]">
                    <DentistPortrait
                      dentist={dentist}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-[#C2A478] font-medium">
                        {dentist.specialization}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#183D35]">
                        {dentist.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#183D35]/70">
                        {dentist.title}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#183D35]/78">
                        {dentist.biography}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#183D35]/12 pt-4 text-xs">
                      <span className="text-[#183D35]/65">
                        {dentist.languages.join(' · ')}
                      </span>
                      <Link
                        to={`/book-appointment?dentist=${encodeURIComponent(dentist.id)}`}
                        className="font-medium text-[#183D35] hover:text-[#C2A478]"
                      >
                        Request consultation →
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clinic Photography Mosaic */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 border-b border-[#183D35]/14 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Architecture & Equipment
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                Designed for acoustic serenity and clinical precision.
              </h2>
            </div>
            <Link
              to="/clinic-gallery"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#183D35]"
            >
              <span>Open Clinic Gallery</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            <ImageMaskReveal className="md:col-span-7">
              <figure className="h-full border border-[#183D35]/14 bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={CLINIC_IMAGES.treatmentSuite}
                    alt="Daylight-lit DentalCare treatment suite overlooking courtyard garden"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-5 py-3.5 text-xs text-[#183D35]/75">
                  <span className="font-medium text-[#183D35]">Primary Clinical Suite 01</span>
                  <span>Treatment Rooms · Acoustic Daylight</span>
                </figcaption>
              </figure>
            </ImageMaskReveal>

            <div className="grid grid-cols-1 gap-6 md:col-span-5">
              <ImageMaskReveal delay={0.08}>
                <figure className="border border-[#183D35]/14 bg-white">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={CLINIC_IMAGES.consultation}
                      alt="Private oak and sage consultation room for treatment planning"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-5 py-3 text-xs text-[#183D35]/75">
                    <span className="font-medium text-[#183D35]">Private Consultation Room</span>
                    <span>Consultation Rooms</span>
                  </figcaption>
                </figure>
              </ImageMaskReveal>

              <ImageMaskReveal delay={0.14}>
                <figure className="border border-[#183D35]/14 bg-white">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={CLINIC_IMAGES.dentalTech}
                      alt="3D optical intraoral scanner and digital monitor on limestone counter"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-5 py-3 text-xs text-[#183D35]/75">
                    <span className="font-medium text-[#183D35]">3D Optical Scanning Station</span>
                    <span>Dental Technology</span>
                  </figcaption>
                </figure>
              </ImageMaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Patient Visit Journey */}
      <section className="border-b border-[#183D35]/12 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
              Your Visit Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
              A measured five-stage visit rhythm.
            </h2>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 gap-px bg-[#183D35]/14 md:grid-cols-5 border border-[#183D35]/14">
            {CLINIC_INFO.visitJourney.map((stage, idx) => (
              <RevealSection key={stage.step} delay={idx * 0.06} className="bg-[#FAF8F3] p-6">
                <span className="tabular-nums font-serif text-2xl font-medium text-[#C2A478]">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-[#183D35]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#183D35]/75">
                  {stage.description}
                </p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured FAQs */}
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealSection className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                Common Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#183D35] sm:text-4xl">
                Clarity before your appointment.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#183D35]/75">
                Explore answers on routine hygiene, cosmetic planning, restorative timelines, and comfort support.
              </p>
              <div className="mt-6">
                <Link
                  to="/faqs"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#183D35] hover:text-[#102B25]"
                >
                  <span>Browse all 20 FAQs</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-8">
              <FaqAccordion items={featuredFaqs} />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 9. Final Appointment CTA */}
      <section className="bg-[#183D35] py-16 text-[#FAF8F3] lg:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection>
            <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
              Begin Your Visit
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium tracking-tight text-[#FAF8F3] sm:text-5xl">
              Prepare an appointment request tailored to your comfort.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F3]/78">
              Select your preferred treatment focus, clinician, and consultation window, or reach out with general enquiries before visiting.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/book-appointment"
                className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#C2A478] px-7 py-3 text-sm font-medium text-[#183D35] transition-colors hover:bg-[#d3b68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
              >
                <span>Book Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center border border-[#FAF8F3]/35 px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:border-[#FAF8F3] hover:bg-[#FAF8F3]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
              >
                Contact Clinic
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
