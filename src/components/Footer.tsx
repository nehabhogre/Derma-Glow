import { Camera, Globe, Leaf, Mail, MapPin, Phone, PlayCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { NavigateOptions, PageRoute } from '../types';

interface FooterProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const FOOTER_LINKS: Array<{ label: string; page: PageRoute; sectionId?: string }> = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Our Doctor', page: 'home', sectionId: 'doctor' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
  { label: 'Book Appointment', page: 'contact', sectionId: 'booking-form' },
];

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container-low border-t border-secondary-fixed-dim/30">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-secondary-fixed-dim/40">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 cursor-pointer"
            >
              <span className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <Leaf className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </span>
              <span className="font-headline text-2xl tracking-[0.14em] text-on-surface font-bold">
                {CLINIC_INFO.name}
              </span>
            </button>
            <p className="text-[15px] leading-relaxed text-on-surface-variant">
              {CLINIC_INFO.tagline}. Bespoke dermatology and aesthetic care in{' '}
              {CLINIC_INFO.locationShort}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed/50 transition-colors"
              >
                <Camera className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <a
                href={CLINIC_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website and Location"
                className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed/50 transition-colors"
              >
                <Globe className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Clinic Updates"
                className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed/50 transition-colors"
              >
                <PlayCircle className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface">Quick Links</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => {
                const isActive = !link.sectionId && activePage === link.page;
                return (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(link.page, link.sectionId ? { sectionId: link.sectionId } : undefined)
                      }
                      className={`font-label-ui transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface">Contact Info</h3>
            <ul className="space-y-3 text-[15px]">
              <li className="flex items-start gap-3">
                <Phone className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" strokeWidth={1.75} />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-on-surface-variant hover:text-primary transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" strokeWidth={1.75} />
                <a
                  href={CLINIC_INFO.emailHref}
                  className="text-on-surface-variant hover:text-primary transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" strokeWidth={1.75} />
                <span className="text-on-surface-variant">{CLINIC_INFO.locationShort}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface">Working Hours</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li className="flex justify-between items-center gap-4 text-on-surface-variant">
                <span>Mon – Sat</span>
                <span className="text-on-surface font-medium tabular-nums whitespace-nowrap">
                  {CLINIC_INFO.hoursWeekday}
                </span>
              </li>
              <li className="flex justify-between items-center gap-4 text-on-surface-variant">
                <span>Sunday</span>
                <span className="text-secondary font-medium">{CLINIC_INFO.hoursSunday}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-on-surface-variant">
          <p className="text-center sm:text-left">{CLINIC_INFO.copyright}</p>
          <p className="tabular-nums">Monday – Saturday · {CLINIC_INFO.hoursWeekday}</p>
        </div>
      </div>
    </footer>
  );
}
