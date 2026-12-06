import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../../data/clinic';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#183D35]/15 bg-[#183D35] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="font-serif text-3xl font-semibold tracking-tight text-[#FAF8F3]"
            >
              DentalCare
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F3]/75">
              {CLINIC_INFO.tagline}
            </p>
            <div className="mt-6 space-y-1 text-xs text-[#F0E7DB]/80">
              <p>{CLINIC_INFO.addressLine1}</p>
              <p>{CLINIC_INFO.addressLine2}</p>
              <p className="pt-1 tabular-nums">{CLINIC_INFO.phone}</p>
              <p>{CLINIC_INFO.email}</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#C2A478]">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/our-dentists" className="hover:text-white transition-colors">
                  Our Dentists
                </Link>
              </li>
              <li>
                <Link to="/clinic-gallery" className="hover:text-white transition-colors">
                  Clinic Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-serif text-lg font-medium text-[#C2A478]">Patient Care</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/80">
              <li>
                <Link to="/book-appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#C2A478]">Clinic Hours</h2>
            <dl className="mt-4 space-y-2 text-xs text-[#FAF8F3]/80">
              {CLINIC_INFO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 border-b border-[#FAF8F3]/10 pb-1.5">
                  <dt>{row.days}</dt>
                  <dd className="tabular-nums text-[#F0E7DB]">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#FAF8F3]/15 pt-8 text-xs text-[#FAF8F3]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DentalCare. All rights reserved.</p>
          <p>
            Illustrative oral health information for educational orientation only; not a substitute for an in-person clinical examination.
          </p>
        </div>
      </div>
    </footer>
  );
}
