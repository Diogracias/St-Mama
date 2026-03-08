import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer, StickyContact } from './components/Layout';
import { trackEvent } from './lib/analytics';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Quality } from './pages/Quality';
import { Distributor } from './pages/Distributor';
import { Contact } from './pages/Contact';
import { ProductDetail } from './pages/ProductDetail';
import { PrivacyPolicy } from './pages/legal/PrivacyPolicy';
import { TermsOfService } from './pages/legal/TermsOfService';
import { Regulatory } from './pages/legal/Regulatory';
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

const PageTracker = () => {
  const location = useLocation();

  useEffect(() => {
    trackEvent({ event_type: 'page_view' });
  }, [location.pathname]);

  return null;
};

export default function App() {
  return (
    <Router>
      <PageTracker />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/distributor" element={<Distributor />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/regulatory" element={<Regulatory />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="" element={<AdminDashboard />} />
            </Route>
          </Routes>
        </main>
        <Footer />
        <StickyContact />
      </div>
    </Router>
  );
}
