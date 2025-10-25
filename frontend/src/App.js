import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServiceDetail from './components/ServiceDetail';
import ProjectDetail from './components/ProjectDetail';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import ProjectsAll from './components/ProjectsAll'; // ✅ Disesuaikan (pakai “s”)
import { Toaster } from './components/ui/toaster';
import './App.css';

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Services />
    <Projects />
    <Contact />
  </>
);

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.6, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Header />}
      <main className="overflow-hidden">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* ✅ Halaman Utama */}
            <Route
              path="/"
              element={
                <PageWrapper>
                  <HomePage />
                </PageWrapper>
              }
            />

            {/* ✅ Halaman Detail */}
            <Route
              path="/service/:id"
              element={
                <PageWrapper>
                  <ServiceDetail />
                </PageWrapper>
              }
            />
            <Route
              path="/project/:id"
              element={
                <PageWrapper>
                  <ProjectDetail />
                </PageWrapper>
              }
            />

            {/* ✅ Halaman Semua Project */}
            <Route
              path="/projects"
              element={
                <PageWrapper>
                  <ProjectsAll />
                </PageWrapper>
              }
            />

            {/* ✅ Halaman Admin */}
            <Route
              path="/admin/login"
              element={
                <PageWrapper>
                  <AdminLogin />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <PageWrapper>
                  <AdminDashboard />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      {!isAdminRoute && <Footer />}
      <Toaster />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <AppContent />
      </div>
    </BrowserRouter>
  );
}

export default App;
