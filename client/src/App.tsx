import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { PlantDetailPage } from './pages/PlantDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminPlantsPage } from './pages/admin/AdminPlantsPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminInquiriesPage } from './pages/admin/AdminInquiriesPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/katalog" element={<CatalogPage />} />
        <Route path="/katalog/:slug" element={<PlantDetailPage />} />
        <Route path="/usluge" element={<ServicesPage />} />
        <Route path="/o-nama" element={<AboutPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="/porudzbina" element={<CheckoutPage />} />
        <Route path="/hvala" element={<ThankYouPage />} />
        <Route path="/politika-privatnosti" element={<PrivacyPolicyPage />} />
        <Route path="/uslovi-koriscenja" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="kategorije" element={<AdminCategoriesPage />} />
          <Route path="biljke" element={<AdminPlantsPage />} />
          <Route path="porudzbine" element={<AdminOrdersPage />} />
          <Route path="upiti" element={<AdminInquiriesPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
