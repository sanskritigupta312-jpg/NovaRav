import { useEffect, lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';

const BackgroundCanvas = lazy(() => import('../three/BackgroundCanvas'));

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-paper/93 text-charcoal dark:bg-ink/93 dark:text-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-gradient focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-ink focus:shadow-gold"
      >
        Skip to main content
      </a>
      <Suspense fallback={null}>
        <BackgroundCanvas />
      </Suspense>
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </div>
  );
}
