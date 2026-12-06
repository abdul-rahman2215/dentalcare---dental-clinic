import { FormEvent, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { DENTISTS } from '../data/dentists';
import { PageTransitionWrapper } from '../components/ui/MotionPrimitives';

type PatientType = 'new' | 'returning';
type ConsultationPeriod = 'Morning (08:30 – 12:00)' | 'Midday (12:00 – 14:30)' | 'Afternoon (14:30 – 18:00)';

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  treatmentId: string;
  dentistId: string;
  preferredDate: string;
  consultationPeriod: ConsultationPeriod;
  patientType: PatientType;
  privacyAccepted: boolean;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const todayIso = useMemo(() => getTodayIsoLocal(), []);

  const initialTreatment = useMemo(() => {
    const param = searchParams.get('treatment');
    if (param && TREATMENTS.some((t) => t.id === param)) {
      return param;
    }
    return TREATMENTS[0]?.id ?? '';
  }, [searchParams]);

  const initialDentist = useMemo(() => {
    const param = searchParams.get('dentist');
    if (param && DENTISTS.some((d) => d.id === param)) {
      return param;
    }
    return 'no-preference';
  }, [searchParams]);

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    treatmentId: initialTreatment,
    dentistId: initialDentist,
    preferredDate: '',
    consultationPeriod: 'Morning (08:30 – 12:00)',
    patientType: 'new',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<BookingFormState | null>(null);

  const validate = (state: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (state.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digits = state.phone.replace(/\D/g, '');
    if (!state.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (digits.length < 7 || digits.length > 15 || !/^[+\d\s().-]+$/.test(state.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }

    if (state.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim());
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }

    if (!state.treatmentId) {
      nextErrors.treatmentId = 'Please select a preferred treatment.';
    }

    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    } else if (state.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.';
    }

    if (!state.privacyAccepted) {
      nextErrors.privacyAccepted = 'Please acknowledge the privacy note before preparing your request.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setPreparedSummary({ ...form });
    }
  };

  const selectedTreatmentObj = TREATMENTS.find((t) => t.id === (preparedSummary?.treatmentId ?? form.treatmentId));
  const selectedDentistObj = DENTISTS.find((d) => d.id === (preparedSummary?.dentistId ?? form.dentistId));

  return (
    <PageTransitionWrapper>
      <section className="border-b border-[#183D35]/12 bg-[#FAF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
            Appointment Preparation
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#183D35] sm:text-5xl">
            Request an appointment at DentalCare.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#183D35]/78">
            Prepare your preferred treatment, clinician, and consultation window below. All details remain exclusively in your browser session for your review.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {preparedSummary ? (
                <div
                  className="border border-[#183D35]/20 bg-[#FAF8F3] p-8 sm:p-10"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#183D35]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                        Request Summary Prepared
                      </p>
                      <h2 className="mt-1 font-serif text-3xl font-medium text-[#183D35]">
                        Review Your Appointment Details
                      </h2>
                      <p className="mt-3 border border-[#183D35]/15 bg-white p-4 text-sm font-medium text-[#183D35]">
                        Your appointment request details have been prepared. No appointment has been booked or transmitted to the clinic.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#183D35]/14 pt-6 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Full Name</dt>
                      <dd className="mt-1 font-medium text-[#183D35]">{preparedSummary.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Phone Number</dt>
                      <dd className="mt-1 font-medium text-[#183D35] tabular-nums">{preparedSummary.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Email</dt>
                      <dd className="mt-1 font-medium text-[#183D35]">
                        {preparedSummary.email.trim() || 'Not provided'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Patient Status</dt>
                      <dd className="mt-1 font-medium text-[#183D35]">
                        {preparedSummary.patientType === 'new' ? 'New patient' : 'Returning patient'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Preferred Treatment</dt>
                      <dd className="mt-1 font-medium text-[#183D35]">
                        {selectedTreatmentObj?.name ?? 'General Dental Consultation'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Preferred Dentist</dt>
                      <dd className="mt-1 font-medium text-[#183D35]">
                        {selectedDentistObj?.name ?? 'First available clinician'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Preferred Date</dt>
                      <dd className="mt-1 font-medium text-[#183D35] tabular-nums">
                        {preparedSummary.preferredDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#183D35]/60">Preferred Consultation Period</dt>
                      <dd className="mt-1 font-medium text-[#183D35] tabular-nums">
                        {preparedSummary.consultationPeriod}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#183D35]/14 pt-6">
                    <button
                      type="button"
                      onClick={() => setPreparedSummary(null)}
                      className="min-h-[44px] border border-[#183D35] bg-[#183D35] px-6 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#102B25]"
                    >
                      Edit Request Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreparedSummary(null);
                        setForm({
                          fullName: '',
                          phone: '',
                          email: '',
                          treatmentId: TREATMENTS[0]?.id ?? '',
                          dentistId: 'no-preference',
                          preferredDate: '',
                          consultationPeriod: 'Morning (08:30 – 12:00)',
                          patientType: 'new',
                          privacyAccepted: false,
                        });
                        setErrors({});
                      }}
                      className="min-h-[44px] border border-[#183D35]/25 bg-white px-6 py-2.5 text-xs font-medium text-[#183D35] hover:border-[#183D35]"
                    >
                      Clear & Start Over
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7 border border-[#183D35]/14 bg-[#FAF8F3] p-6 sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-medium text-[#183D35]">
                        Full name <span className="text-[#9E4234]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'booking-name-error' : undefined}
                        placeholder="e.g. Jordan Ellis"
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p id="booking-name-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-medium text-[#183D35]">
                        Phone number <span className="text-[#9E4234]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        placeholder="e.g. +1 (555) 019-2834"
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] tabular-nums focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-medium text-[#183D35]">
                        Email address <span className="text-[#183D35]/55">(optional)</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'booking-email-error' : undefined}
                        placeholder="e.g. jordan@example.com"
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="booking-email-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#183D35]">
                        New or returning patient <span className="text-[#9E4234]">*</span>
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'new', label: 'New patient' },
                            { id: 'returning', label: 'Returning patient' },
                          ] as const
                        ).map((opt) => {
                          const active = form.patientType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setForm({ ...form, patientType: opt.id })}
                              aria-pressed={active}
                              className={`min-h-[44px] border px-3 text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                                  : 'border-[#183D35]/20 bg-white text-[#183D35] hover:border-[#183D35]/50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-treatment" className="block text-xs font-medium text-[#183D35]">
                        Preferred treatment <span className="text-[#9E4234]">*</span>
                      </label>
                      <select
                        id="booking-treatment"
                        value={form.treatmentId}
                        onChange={(e) => setForm({ ...form, treatmentId: e.target.value })}
                        aria-invalid={Boolean(errors.treatmentId)}
                        aria-describedby={errors.treatmentId ? 'booking-treatment-error' : undefined}
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      >
                        {TREATMENTS.map((treatment) => (
                          <option key={treatment.id} value={treatment.id}>
                            {treatment.name}
                          </option>
                        ))}
                      </select>
                      {errors.treatmentId && (
                        <p id="booking-treatment-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.treatmentId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-dentist" className="block text-xs font-medium text-[#183D35]">
                        Preferred dentist
                      </label>
                      <select
                        id="booking-dentist"
                        value={form.dentistId}
                        onChange={(e) => setForm({ ...form, dentistId: e.target.value })}
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] focus:border-[#183D35] focus:outline-none"
                      >
                        <option value="no-preference">No preference (First available clinician)</option>
                        {DENTISTS.map((dentist) => (
                          <option key={dentist.id} value={dentist.id}>
                            {dentist.name} — {dentist.specialization}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-medium text-[#183D35]">
                        Preferred appointment date <span className="text-[#9E4234]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        required
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] tabular-nums focus:border-[#183D35] focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p id="booking-date-error" role="alert" className="mt-1.5 text-xs text-[#9E4234]">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-period" className="block text-xs font-medium text-[#183D35]">
                        Preferred consultation period <span className="text-[#9E4234]">*</span>
                      </label>
                      <select
                        id="booking-period"
                        value={form.consultationPeriod}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            consultationPeriod: e.target.value as ConsultationPeriod,
                          })
                        }
                        className="mt-2 min-h-[44px] w-full border border-[#183D35]/20 bg-white px-3.5 text-sm text-[#183D35] tabular-nums focus:border-[#183D35] focus:outline-none"
                      >
                        <option value="Morning (08:30 – 12:00)">Morning (08:30 – 12:00)</option>
                        <option value="Midday (12:00 – 14:30)">Midday (12:00 – 14:30)</option>
                        <option value="Afternoon (14:30 – 18:00)">Afternoon (14:30 – 18:00)</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t border-[#183D35]/12 pt-5">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.privacyAccepted}
                        onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
                        aria-invalid={Boolean(errors.privacyAccepted)}
                        aria-describedby={errors.privacyAccepted ? 'booking-privacy-error' : undefined}
                        className="mt-1 h-4 w-4 accent-[#183D35]"
                      />
                      <span className="text-xs leading-relaxed text-[#183D35]/80">
                        I understand this form prepares my appointment request summary locally in my browser for review only, and does not transmit personal data or finalize a live clinical booking.
                      </span>
                    </label>
                    {errors.privacyAccepted && (
                      <p id="booking-privacy-error" role="alert" className="mt-2 text-xs text-[#9E4234]">
                        {errors.privacyAccepted}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex min-h-[48px] items-center gap-2.5 bg-[#183D35] px-8 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#102B25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                  >
                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Appointment Request</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar Summary & Privacy Card */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#183D35]/14 bg-[#FAF8F3] p-7">
                <p className="text-xs font-medium tracking-wider text-[#C2A478] uppercase">
                  Selected Focus
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#183D35]">
                  {selectedTreatmentObj?.name ?? 'General Dental Consultation'}
                </h2>
                <p className="mt-2 text-xs text-[#183D35]/70">
                  {selectedTreatmentObj?.shortSummary}
                </p>

                {selectedDentistObj && (
                  <div className="mt-5 border-t border-[#183D35]/12 pt-4">
                    <div className="text-xs text-[#183D35]/60">Preferred Clinician</div>
                    <div className="mt-1 font-serif text-lg font-medium text-[#183D35]">
                      {selectedDentistObj.name}
                    </div>
                    <div className="text-xs text-[#183D35]/70">
                      {selectedDentistObj.specialization}
                    </div>
                  </div>
                )}

                <div className="mt-6 border-t border-[#183D35]/12 pt-4 text-xs">
                  <Link
                    to={`/treatments/${selectedTreatmentObj?.id ?? 'general-dental-consultation'}`}
                    className="font-medium text-[#183D35] hover:text-[#C2A478]"
                  >
                    Read treatment guide →
                  </Link>
                </div>
              </div>

              <div className="border border-[#183D35]/14 bg-white p-7">
                <div className="flex items-center gap-2 text-[#183D35]">
                  <ShieldCheck className="h-4 w-4 text-[#C2A478]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-medium">Local Privacy Notice</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#183D35]/75">
                  DentalCare prepares your request locally without transmitting, storing, or forwarding form entries to external servers.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransitionWrapper>
  );
}
