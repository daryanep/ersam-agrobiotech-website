import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './i18n/LanguageContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const TrainingPage = lazy(() => import('./pages/TrainingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8" aria-busy="true">
      <div className="h-10 w-56 animate-pulse rounded-2xl bg-surface-elevated" />
      <div className="mt-4 h-5 w-96 max-w-full animate-pulse rounded-xl bg-surface-elevated" />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="h-56 animate-pulse rounded-[1.5rem] bg-surface-elevated" />
        <div className="h-56 animate-pulse rounded-[1.5rem] bg-surface-elevated" />
        <div className="h-56 animate-pulse rounded-[1.5rem] bg-surface-elevated" />
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/produk" element={<ProductsPage />} />
            <Route path="/pelatihan" element={<TrainingPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </LanguageProvider>
    </MotionConfig>
  );
}
