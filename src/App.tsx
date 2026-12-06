import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { OurDentistsPage } from './pages/OurDentistsPage';
import { ClinicGalleryPage } from './pages/ClinicGalleryPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/treatments/:treatmentId" element={<TreatmentDetailPage />} />
          <Route path="/our-dentists" element={<OurDentistsPage />} />
          <Route path="/clinic-gallery" element={<ClinicGalleryPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
