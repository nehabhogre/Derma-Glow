import { useEffect, useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { NavigateOptions, PageRoute } from '../types';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const NAV_ITEMS: Array<{ label: string; page: PageRoute; sectionId?: string }> = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Our Doctor', page: 'home', sectionId: 'doctor' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId ? { sectionId } : undefined);
  };

  return (
    <header
      className={`sticky top-0 w-full z-50 bg-surface/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-sm border-b border-outline-variant/25' : 'border-b border-transparent'
      }`}
    >
      <div className="flex justify-between items-center gap-8 w-full max-w-7xl mx-auto px-6 md:px-12 py-4">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 group cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Derma Glow Home"
        >
          <span className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary transition-transform duration-200 group-hover:scale-105 shrink-0">
            <Leaf className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </span>
          <span className="font-headline text-xl md:text-[22px] tracking-[0.14em] text-on-surface font-bold">
            {CLINIC_INFO.name}
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.sectionId && activePage === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label-ui pb-1 border-b-2 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-primary border-primary font-semibold'
                    : 'text-on-surface-variant border-transparent hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'booking-form')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary transition-all duration-200 ease-out hover:-translate-y-0.5 ambient-shadow cursor-pointer whitespace-nowrap shrink-0"
          >
            Book Appointment
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/25 px-6 py-5 shadow-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.sectionId && activePage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.sectionId)}
                  className={`text-left py-2.5 font-label-ui rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'booking-form')}
              className="mt-3 inline-flex w-full items-center justify-center px-6 py-3 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary transition-colors cursor-pointer min-h-[44px]"
            >
              Book Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
