import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { NavigateOptions, PageRoute } from './types';

function parseHashToRoute(): PageRoute {
  const cleanHash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (cleanHash === 'about') return 'about';
  if (cleanHash === 'services') return 'services';
  if (cleanHash === 'gallery') return 'gallery';
  if (cleanHash === 'contact') return 'contact';
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => parseHashToRoute());
  const [preselectedTreatment, setPreselectedTreatment] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parseHashToRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, options?: NavigateOptions) => {
    if (options?.treatment !== undefined) {
      setPreselectedTreatment(options.treatment);
    } else if (page !== 'contact') {
      setPreselectedTreatment('');
    }

    setActivePage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (options?.sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const targetEl = document.getElementById(options.sectionId!);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activePage={activePage} onNavigate={navigate} />
      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'services' && <ServicesPage onNavigate={navigate} />}
        {activePage === 'gallery' && <GalleryPage onNavigate={navigate} />}
        {activePage === 'contact' && (
          <ContactPage preselectedTreatment={preselectedTreatment} />
        )}
      </main>
      <Footer activePage={activePage} onNavigate={navigate} />
    </div>
  );
}
