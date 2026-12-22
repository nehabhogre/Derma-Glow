import { ArrowDown, ArrowRight, Calendar, CheckCircle2, Leaf } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { HERO_MEDIA, SERVICES } from '../data/clinicData';
import { NavigateOptions, PageRoute } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const scrollToServicesList = () => {
    const el = document.getElementById('services-list');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-surface pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-10 bg-secondary-fixed-dim" />
                <span className="font-label-eyebrow text-secondary uppercase">
                  Bespoke Dermatology
                </span>
              </div>
              <h1 className="font-display-hero text-on-surface">
                Advanced Skin &amp; Hair Treatments.
              </h1>
              <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl">
                Discover personalized dermatology solutions designed around your skin’s unique
                needs.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToServicesList}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Treatments</span>
                  <ArrowDown className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { sectionId: 'booking-form' })}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-secondary-fixed-dim text-on-surface font-label-ui hover:bg-surface-container transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  Consult Our Dermatologist
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden ambient-shadow bg-surface-container-lowest p-3 border border-outline-variant/20">
                <ClinicImage
                  src={HERO_MEDIA.servicesHero}
                  alt={HERO_MEDIA.servicesHeroAlt}
                  fallbackTitle="Treatment Sanctuary"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Eight Alternating Image-and-Text Service Sections */}
      <div id="services-list">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          const sectionBg = isEven ? 'bg-surface-container-low' : 'bg-surface';

          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-16 md:py-24 scroll-mt-20 ${sectionBg}`}
            >
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div
                    className={`lg:col-span-6 ${isEven ? '' : 'order-1 lg:order-2'}`}
                  >
                    <div className="rounded-2xl overflow-hidden ambient-shadow bg-surface-container-lowest p-2.5 border border-outline-variant/20">
                      <ClinicImage
                        src={service.serviceImage}
                        alt={service.serviceImageAlt}
                        fallbackTitle={service.title}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="w-full aspect-[16/10] object-cover rounded-xl"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${isEven ? '' : 'order-2 lg:order-1'}`}
                  >
                    <p className="font-label-eyebrow text-secondary uppercase tabular-nums">
                      {service.number}. {service.eyebrow}
                    </p>
                    <h2 className="font-headline text-3xl md:text-[32px] leading-tight text-on-surface">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-on-surface-variant">
                      {service.fullDescription}
                    </p>
                    <ul className="space-y-3 pt-4 border-t border-secondary-fixed-dim/45">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle2
                            className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0"
                            strokeWidth={1.75}
                          />
                          <span className="text-[15px] leading-relaxed text-on-surface">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('contact', {
                            sectionId: 'booking-form',
                            treatment: service.bookingValue,
                          })
                        }
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-label-ui transition-all duration-200 ease-out cursor-pointer whitespace-nowrap ${
                          isEven
                            ? 'bg-primary-container text-on-primary hover:bg-primary hover:-translate-y-0.5'
                            : 'border border-secondary-fixed-dim text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        <span>Book Consultation</span>
                        <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Consultation CTA Section */}
      <section className="py-20 md:py-28 bg-surface-container" id="consultation-cta">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="rounded-2xl bg-surface-container-lowest p-8 md:p-16 text-center ambient-shadow border border-secondary-fixed-dim/30 space-y-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-fixed text-primary">
              <Leaf className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h2 className="font-headline-section text-on-surface max-w-2xl mx-auto">
              Not Sure Which Treatment Is Right for You?
            </h2>
            <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
              Every skin journey begins with a thorough clinical diagnosis. Schedule a private
              one-on-one consultation with our dermatologist to receive a tailored treatment plan.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', {
                    sectionId: 'booking-form',
                    treatment: 'General Dermatology Consultation',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer whitespace-nowrap"
              >
                <span>Consult Our Dermatologist</span>
                <Calendar className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
