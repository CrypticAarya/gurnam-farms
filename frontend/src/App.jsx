import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { AuthProvider } from './context/AuthContext';
import { ROLES } from './constants/roles';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Spinner from './components/common/Spinner';
import GuestRoute from './components/GuestRoute';
import RoleRoute from './components/RoleRoute';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const CustomerLogin = lazy(() => import('./pages/CustomerLogin'));
const CustomerSignup = lazy(() => import('./pages/CustomerSignup'));
const JoinWaitingList = lazy(() => import('./pages/JoinWaitingList'));
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.2,
    });

    return () => lenis.destroy();
  }, []);

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
            <Navbar />
            <main className="flex-grow">
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center bg-cream">
                    <Spinner />
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route
                    path="/login"
                    element={
                      <GuestRoute>
                        <CustomerLogin />
                      </GuestRoute>
                    }
                  />
                  <Route
                    path="/signup"
                    element={
                      <GuestRoute>
                        <CustomerSignup />
                      </GuestRoute>
                    }
                  />
                  <Route
                    path="/join"
                    element={
                      <RoleRoute role={ROLES.CUSTOMER}>
                        <JoinWaitingList />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <RoleRoute role={ROLES.CUSTOMER}>
                        <CustomerDashboard />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <RoleRoute role={ROLES.ADMIN}>
                        <AdminDashboard />
                      </RoleRoute>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </Router>
    </HelmetProvider>
  );
}

export default App;
