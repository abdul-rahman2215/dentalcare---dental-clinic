import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { PageTransitionWrapper } from '../components/ui/MotionPrimitives';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  privacyAccepted: boolean;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

function NeighbourhoodLocationIllustration() {
  return (
    <div
      className="border border-[#183D35]/15 bg-[#F0E7DB]/65 p-5"
      role="img"
      aria-label="Illustrated architectural street map showing DentalCare at 420 Linden Terrace in Brookline District"
    >
      <svg viewBox="0 0 560 320" className="w-full" fill="none">
        <rect width="560" height="320" fill="#FAF8F3" />
        {/* Parks / Green spaces */}
        <rect x="28" y="32" width="136" height="104" fill="#A8B9A4" fillOpacity="0.32" />
        <rect x="394" y="182" width="138" height="108" fill="#A8B9A4" fillOpacity="0.28" />
        <text x="44" y="62" fill="#183D35" fillOpacity="0.7" fontSize="11" fontFamily="DM Sans, sans-serif">
          Linden Conservatory Park
        </text>

        {/* Roads */}
        <path d="M0 156H560" stroke="#E2D7C6" strokeWidth="18" />
        <path d="M0 248H560" stroke="#E2D7C6" strokeWidth="10" />
        <path d="M210 0V320" stroke="#E2D7C6" strokeWidth="14" />
        <path d="M368 0V320" stroke="#E2D7C6" strokeWidth="10" />

        {/* Architectural Block outlines */}
        <rect x="230" y="42" width="120" height="92" fill="#F0E7DB" stroke="#183D35" strokeOpacity="0.16" />
        <rect x="44" y="178" width="142" height="54" fill="#F0E7DB" stroke="#183D35" strokeOpacity="0.16" />
        <rect x="230" y="178" width="120" height="54" fill="#F0E7DB" stroke="#183D35" strokeOpacity="0.16" />

        {/* Road labels */}
        <text x="242" y="160" fill="#183D35" fillOpacity="0.65" fontSize="11" fontFamily="DM Sans, sans-serif">
          Linden Terrace
        </text>
        <text
          x="202"
          y="108"
          fill="#183D35"
          fillOpacity="0.6"
          fontSize="10"
          fontFamily="DM Sans, sans-serif"
          transform="rotate(-90 202 108)"
        >
          Hawthorne Ave
        </text>

        {/* Transit stop marker */}
        <rect x="382" y="128" width="134" height="24" fill="#FAF8F3" stroke="#183D35" strokeOpacity="0.25" />
        <text x="394" y="144" fill="#183D35" fontSize="10" fontFamily="DM Sans, sans-serif">
          Brookline Green Stop · 3 min walk
        </text>

        {/* Clinic Pin */}
        <circle cx="290" cy="112" r="24" fill="#C2A478" fillOpacity="0.24" />
        <circle cx="290" cy="112" r="10" fill="#183D35" />
        <circle cx="290" cy="112" r="4" fill="#FAF8F3" />
        <rect x="236" y="64" width="108" height="26" fill="#183D35" />
        <text
          x="290"
          y="81"
          textAnchor="middle"
          fill="#FAF8F3"
          fontSize="11"
          fontWeight="600"
          fontFamily="Cormorant Garamond, serif"
        >
          DentalCare · Suite 200
        </text>
      </svg>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#183D35]/70">
        <span>Illustrative neighbourhood orientation map</span>
        <span>Step-free entrance · Ground-level elevator</span>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: 'General Enquiry',
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);

  const validate = (state: ContactFormState): ContactErrors => {
    const next: ContactErrors = {};
    if (state.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (state.message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    if (!state.privacyAccepted) {
      next.privacyAccepted = 'Please acknowledge the local enquiry note.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted({ ...form });
    }
  };

  return (
    <PageTransitionWrapper>
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Clinic Concierge
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Visit or write to DentalCare.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Find our illustrative clinic location, hours, and reception contact details below, or prepare a general enquiry.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Clinic Details & Location Illustration */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-[#183D35]/14 bg-[#FAF8F3] p-7">
                <h2 className="font-serif text-2xl font-medium text-[#183D35]">
                  Clinic Details
                </h2>

                <div className="mt-6 space-y-5 text-sm text-[#183D35]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A478]" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-[#183D35]">{CLINIC_INFO.addressLine1}</div>
                      <div>{CLINIC_INFO.addressLine2}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A478]" aria-hidden="true" />
                    <div className="tabular-nums">{CLINIC_INFO.phone}</div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A478]" aria-hidden="true" />
                    <div>{CLINIC_INFO.email}</div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#183D35]/12 pt-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A478]" aria-hidden="true" />
                    <dl className="w-full space-y-1.5 text-xs">
                      {CLINIC_INFO.hours.map((row) => (
                        <div key={row.days} className="flex justify-between gap-4">
                          <dt>{row.days}</dt>
                          <dd className="tabular-nums font-medium text-[#183D35]">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#183D35]/12 pt-5">
                  <Link
                    to="/book-appointment"
                    className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#183D35] px-5 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
                  >
                    <span>Go to Appointment Request</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <NeighbourhoodLocationIllustration />
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div
                  className="border border-[#183D35]/20 bg-[#FAF8F3] p-8 sm:p-10"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#183D35]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                        Enquiry Prepared
                      </p>
                      <h2 className="mt-1 font-serif text-3xl font-medium text-[#183D35]">
                        Message Ready for Your Review
                      </h2>
                      <p className="mt-3 border border-[#183D35]/15 bg-white p-4 text-sm text-[#183D35]">
                        Your enquiry details have been prepared locally in your browser. No message has been transmitted to an external server or stored.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-7 space-y-3 border-t border-[#183D35]/12 pt-6 text-sm">
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Sender</dt>
                      <dd className="font-medium text-[#183D35]">
                        {submitted.name} ({submitted.email})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Topic</dt>
                      <dd className="font-medium text-[#183D35]">{submitted.topic}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Message</dt>
                      <dd className="mt-1 whitespace-pre-line text-[#183D35]/85">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="min-h-[42px] bg-[#183D35] px-5 py-2 text-xs font-medium text-[#FAF8F3]"
                    >
                      Edit Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm({
                          name: '',
                          email: '',
                          topic: 'General Enquiry',
                          message: '',
                          privacyAccepted: false,
                        });
                        setErrors({});
                      }}
                      className="min-h-[42px] border border-[#183D35]/25 bg-white px-5 py-2 text-xs font-medium text-[#183D35]"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6 border border-[#183D35]/14 bg-[#FAF8F3] p-6 sm:p-10"
                >
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#183D35]">
                      General Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-[#183D35]/75">
                      Ask about accessibility, treatment preparation, or visiting our Brookline District suites.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#183D35]">
                        Your name <span className="text-[#9E4234]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="e.g. Morgan Reed"
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#183D35]">
                        Email address <span className="text-[#9E4234]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="e.g. morgan@example.com"
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-[#183D35]">
                      Enquiry topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Treatment Information">Treatment Information</option>
                      <option value="Accessibility & Comfort">Accessibility & Comfort</option>
                      <option value="Records Transfer">Transferring Existing Dental Records</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#183D35]">
                      Message <span className="text-[#9E4234]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share your question or visit preferences…"
                      className="mt-2 w-full border border-[#183D35]/20 bg-white p-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-[#183D35]/12 pt-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.privacyAccepted}
                        onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
                        aria-invalid={Boolean(errors.privacyAccepted)}
                        aria-describedby={errors.privacyAccepted ? 'contact-privacy-error' : undefined}
                        className="mt-1 h-4 w-4 accent-[#183D35]"
                      />
                      <span className="text-xs leading-relaxed text-[#183D35]/80">
                        I understand this enquiry form validates and previews my note locally in the browser without external transmission.
                      </span>
                    </label>
                    {errors.privacyAccepted && (
                      <p id="contact-privacy-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                        {errors.privacyAccepted}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex min-h-[46px] items-center gap-2 bg-[#183D35] px-7 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#102B25]"
                  >
                    <span>Prepare Enquiry</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
