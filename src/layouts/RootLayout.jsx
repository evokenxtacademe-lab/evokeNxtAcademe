import { Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Dock from '@/components/layout/Dock';
import Seo from '@/components/ui/Seo';
import PageLoader from '@/components/ui/PageLoader';
import useHashScroll from '@/hooks/useHashScroll';
import { BookingPrefillProvider } from '@/hooks/BookingPrefill';

export default function RootLayout() {
  const { pathname } = useLocation();
  useHashScroll();

  return (
    <BookingPrefillProvider>
      <Seo />
      <Header />
      <motion.main
        id="main"
        key={pathname}
        tabIndex={-1}
        className="outline-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
      <Dock />
      <ScrollRestoration />
    </BookingPrefillProvider>
  );
}
