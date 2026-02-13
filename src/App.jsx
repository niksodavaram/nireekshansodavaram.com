import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { AdminProvider } from './context/AdminContext';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import AdminAuth from './components/AdminAuth';
import SEO from './components/SEO';

// Lazy loading components
const Article = lazy(() => import('./components/Article'));
const ArticleSecureDataPlatforms = lazy(() => import('./components/ArticleSecureDataPlatforms'));
const ArticleDevSecOpsHighSecurity = lazy(() => import('./components/ArticleDevSecOpsHighSecurity'));
const LicensesCertifications = lazy(() => import('./components/LicensesCertifications'));
const ResearchPublications = lazy(() => import('./components/ResearchPublications'));
const AdminCertificateManager = lazy(() => import('./components/AdminCertificateManager'));
const AdminPublicationManager = lazy(() => import('./components/AdminPublicationManager'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-neutral-500 font-medium">Loading content...</p>
    </div>
  </div>
);

function App() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dr. Nireekshan Sodavaram",
    "jobTitle": "Principal Consultant",
    "description": "Lead Consultant and Senior Cloud Architect specializing in secure cloud platforms for Defence, Government, and Banking.",
    "url": "https://novastack.com.au",
    "sameAs": [
      "https://www.linkedin.com/in/nireekshan-sodavaram-phd-651525151/",
      "https://github.com/niksodavaram/"
    ],
    "knowsAbout": ["Cloud Architecture", "DevSecOps", "SRE", "Cybersecurity", "AWS", "Azure", "System Integration"]
  };

  return (
    <AdminProvider>
      <Router>
        <SEO schemas={[personSchema]} />
        <div className="min-h-screen bg-neutral-50 selection:bg-accent selection:text-white flex flex-col">
          <Navigation />
          <main className="flex-grow">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/article/building-secure-cloud-platforms" element={<Article />} />
                <Route path="/article/secure-data-platforms-healthcare-government" element={<ArticleSecureDataPlatforms />} />
                <Route path="/article/devsecops-sre-high-security" element={<ArticleDevSecOpsHighSecurity />} />
                
                {/* Public Pages */}
                <Route path="/licenses-certifications" element={<LicensesCertifications standalone={true} />} />
                <Route path="/research-publications" element={<ResearchPublications standalone={true} />} />

                {/* Admin Routes */}
                <Route path="/admin-login" element={<AdminAuth />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedAdminRoute>
                      <AdminDashboard />
                    </ProtectedAdminRoute>
                  } 
                />
                <Route 
                  path="/admin/certificates" 
                  element={
                    <ProtectedAdminRoute>
                      <AdminCertificateManager />
                    </ProtectedAdminRoute>
                  } 
                />
                 <Route 
                  path="/admin/publications" 
                  element={
                    <ProtectedAdminRoute>
                      <AdminPublicationManager />
                    </ProtectedAdminRoute>
                  } 
                />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Toaster />
          <Analytics />
        </div>
      </Router>
    </AdminProvider>
  );
}

export default App;