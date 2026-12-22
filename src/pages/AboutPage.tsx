import {
  Award,
  Eye,
  Heart,
  Leaf,
  Microscope,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { ABOUT_VALUES, CLINIC_SPACES, HERO_MEDIA } from '../data/clinicData';
import { NavigateOptions, PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const VALUE_ICON_MAP = {
  award: Award,
  'shield-check': ShieldCheck,
  heart: Heart,
  sparkles: Sparkles,
  shield: Shield,
};

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 md:mb-14">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-label-eyebrow text-secondary uppercase">About Derma Glow</p>
            <h1 className="font-display-hero text-on-surface">
              A Place Where Skin Health Meets Confidence.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-base leading-relaxed text-on-surface-variant">
              A private sanctuary in Baner, Pune dedicated to bespoke dermatological care,
              restorative aesthetics, and clinical excellence.
            </p>
          </div>
        </div>
        <div className="relative w-full aspect-[16/10] md:aspect-[16/9] max-h-[560px] rounded-2xl overflow-hidden ambient-shadow">
          <ClinicImage
            src={HERO_MEDIA.aboutHero}
            alt={HERO_MEDIA.aboutHeroAlt}
            fallbackTitle="Derma Glow Sanctuary"
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. About The Clinic */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden ambient-shadow aspect-[4/3]">
                <ClinicImage
                  src={HERO_MEDIA.aboutSuite}
                  alt={HERO_MEDIA.aboutSuiteAlt}
                  fallbackTitle="Consultation Suite"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <p className="font-label-eyebrow text-secondary uppercase">Established in 2021</p>
                <h2 className="font-headline-section text-on-surface">
                  Thoughtful Dermatology, Crafted Around You.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                Founded in 2021, Derma Glow Skin Clinic was created with a singular purpose: to
                bridge the gap between evidence-based medical dermatology and the calm, restorative
                atmosphere of a private sanctuary.
              </p>
              <p className="text-base leading-relaxed text-on-surface-variant">
                As a dedicated dermatology-focused clinic, we believe that healthy, radiant skin is
                deeply personal. Rather than offering one-size-fits-all protocols, our specialists
                design personalized skin and hair care journeys tailored to your unique biology,
                lifestyle, and long-term goals.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-secondary-fixed-dim/40">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary">
                    <Microscope className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} />
                    <h3 className="text-base font-medium font-body text-on-surface">
                      Modern Technology
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    US-FDA approved laser systems and diagnostic imaging for precise, gentle
                    outcomes.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary">
                    <Heart className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} />
                    <h3 className="text-base font-medium font-body text-on-surface">
                      Patient-Focused Approach
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    Unhurried consultations where every concern is heard with empathy and clinical
                    clarity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-surface-container-lowest rounded-2xl p-8 md:p-12 ambient-shadow border border-secondary-fixed-dim/30 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <Leaf className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <p className="font-label-eyebrow text-secondary uppercase">Our Mission</p>
              <h3 className="font-headline text-2xl md:text-[30px] leading-snug text-on-surface">
                “To provide professional, personalized and advanced skincare solutions that help
                every individual feel confident.”
              </h3>
            </div>
            <div className="pt-5 border-t border-secondary-fixed-dim/30">
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Every treatment plan is grounded in clinical integrity and tailored to nurture
                natural, lasting skin health.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-8 md:p-12 ambient-shadow border border-secondary-fixed-dim/30 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <Eye className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <p className="font-label-eyebrow text-secondary uppercase">Our Vision</p>
              <h3 className="font-headline text-2xl md:text-[30px] leading-snug text-on-surface">
                “To become a trusted destination for quality dermatology and skincare services.”
              </h3>
            </div>
            <div className="pt-5 border-t border-secondary-fixed-dim/30">
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Setting a benchmark in Pune for ethical aesthetic medicine, transparent guidance,
                and serene patient experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Values (5 Cards Bento Layout) */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-label-eyebrow text-secondary uppercase">Our Guiding Principles</p>
            <h2 className="font-headline-section text-on-surface">
              The Values That Define Our Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {ABOUT_VALUES.map((value) => {
              const Icon = VALUE_ICON_MAP[value.icon];
              return (
                <div
                  key={value.title}
                  className={`${value.span} bg-surface-container-lowest rounded-2xl p-8 ambient-shadow border border-outline-variant/20 space-y-4 hover:-translate-y-1 transition-all duration-200 ease-out`}
                >
                  <div className="w-11 h-11 rounded-full bg-primary-fixed/70 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-headline-card text-on-surface">{value.title}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Clinic Experience Showcase */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-label-eyebrow text-secondary uppercase">The Clinic Experience</p>
            <h2 className="font-headline-section text-on-surface">
              Designed for Calm &amp; Restoration
            </h2>
          </div>
          <p className="text-base leading-relaxed text-on-surface-variant max-w-md">
            Every corner of Derma Glow is thoughtfully curated—from our sunlit reception to our
            private, state-of-the-art treatment suites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLINIC_SPACES.map((space) => (
            <div
              key={space.title}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden ambient-shadow border border-outline-variant/20 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ClinicImage
                  src={space.image}
                  alt={space.alt}
                  fallbackTitle={space.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-headline-card text-on-surface">{space.title}</h3>
                <p className="text-[15px] leading-relaxed text-on-surface-variant">
                  {space.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="bg-surface-container-low rounded-2xl p-10 md:p-16 border border-secondary-fixed-dim/40 ambient-shadow text-center space-y-6">
          <p className="font-label-eyebrow text-secondary uppercase">Begin Your Journey</p>
          <h2 className="font-headline-section text-on-surface max-w-2xl mx-auto">
            Experience Personalized Skin Care in Baner, Pune
          </h2>
          <p className="text-lg leading-relaxed text-on-surface-variant max-w-xl mx-auto">
            Schedule a private consultation with our dermatology specialists and discover a
            treatment plan tailored to your skin.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact', { sectionId: 'booking-form' })}
              className="inline-flex items-center justify-center bg-primary-container text-on-primary px-8 py-3.5 rounded-xl font-label-ui hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center justify-center border border-secondary-fixed-dim text-on-surface px-8 py-3.5 rounded-xl font-label-ui hover:bg-surface-container transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
