import { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { FavoritesDrawer } from './components/catalog/FavoritesDrawer';
import { Cursor } from './components/motion/Cursor';
import { FavoritesProvider } from './hooks/useFavorites';
import { ScrollTrigger } from './hooks/useMotion';
import { isDemo } from './data/company';
import Home from './pages/Home';
import LegalPage from './pages/LegalPage';
import { ConsentProvider } from './hooks/useConsent';
import { CookieBanner } from './components/legal/CookieBanner';

const Catalog = lazy(() => import('./pages/Catalog'));
const VarietyPage = lazy(() => import('./pages/VarietyPage'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Partnership = lazy(() => import('./pages/Partnership'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Scroll to top on route change; scroll to #hash targets once they render. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPath = useRef(pathname);
  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;
    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      const t = setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => clearTimeout(t);
    }
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const go = () => {
      const el = document.getElementById(hash.slice(1));
      if (!el) { if (tries++ < 30) timer = setTimeout(go, 80); return; }
      // after a route change, let pinned sections build their spacers before measuring
      if (!samePage) ScrollTrigger.refresh();
      const header = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
      const top = el.getBoundingClientRect().top + window.scrollY - header - 8;
      window.scrollTo({ top, behavior: samePage ? 'smooth' : ('instant' as ScrollBehavior) });
    };
    timer = setTimeout(go, samePage ? 0 : 350);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <ConsentProvider>
    <FavoritesProvider>
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:slug" element={<VarietyPage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/partnership" element={<Partnership />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/data-protection" element={<LegalPage kind="data" />} />
            <Route path="/cookies" element={<LegalPage kind="cookies" />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {isDemo && <aside className="demo-notice" role="note">Демонстрационная версия проекта. Заказы не принимаются; контакты отключены.</aside>}
      <Footer />
      <MobileActionBar />
      <FavoritesDrawer />
      <Cursor />
      <CookieBanner />
    </FavoritesProvider>
    </ConsentProvider>
  );
}
