import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Heart,
  Leaf,
  Microscope,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { CLINIC_INFO, HERO_MEDIA, SERVICES, TESTIMONIALS } from '../data/clinicData';
import { NavigateOptions, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const WHY_CHOOSE_US = [
  {
    title: 'Experienced Dermatologist',
    description:
      'Led by Dr. Aditi Sharma (MD Dermatology) with 10+ years of specialized clinical and aesthetic expertise.',
    Icon: Stethoscope,
  },
  {
    title: 'Advanced Skin Technology',
    description:
      'US-FDA approved lasers, medical-grade peels, and diagnostic imaging for safe, predictable outcomes.',
    Icon: Microscope,
  },
  {
    title: 'Personalized Treatment Plans',
    description:
      'No one-size-fits-all packages—every protocol is tailored to your skin type, tone, and lifestyle.',
    Icon: UserCheck,
  },
  {
    title: 'Comfortable Clinic Environment',
    description:
      'A tranquil, private sanctuary in Baner designed to make every visit feel restorative and unhurried.',
    Icon: Leaf,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const showPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const showNext = () => {
    setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[currentSlide];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-20 md:pt-14 md:pb-24" id="home">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-7">
              <p className="font-label-eyebrow text-secondary uppercase">
                {CLINIC_INFO.tagline}
              </p>
              <h1 className="font-display-hero text-on-surface">
                Reveal Your Natural Glow.
              </h1>
              <p className="text-lg leading-relaxed text-on-surface-variant max-w-xl">
                Personalized dermatology and advanced skincare solutions designed to help you feel
                confident in your skin.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { sectionId: 'booking-form' })}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary transition-all duration-200 ease-out hover:-translate-y-0.5 ambient-shadow cursor-pointer whitespace-nowrap"
                >
                  <span>Book Your Consultation</span>
                  <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-secondary-fixed-dim text-on-surface font-label-ui hover:bg-surface-container-low transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  Explore Our Treatments
                </button>
              </div>

              <div className="pt-6 border-t border-secondary-fixed-dim/50 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-on-surface-variant">
                  <ShieldCheck className="w-[18px] h-[18px] text-primary shrink-0" strokeWidth={1.75} />
                  <span>10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-on-surface-variant">
                  <Heart className="w-[18px] h-[18px] text-primary shrink-0" strokeWidth={1.75} />
                  <span>Personalized Care</span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-on-surface-variant">
                  <Sparkles className="w-[18px] h-[18px] text-primary shrink-0" strokeWidth={1.75} />
                  <span>Advanced Technology</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative rounded-[24px] overflow-hidden ambient-shadow-lg bg-surface-container-low aspect-[16/10] lg:aspect-[3/2]">
                <ClinicImage
                  src={HERO_MEDIA.homePortrait}
                  alt={HERO_MEDIA.homePortraitAlt}
                  fallbackTitle="Natural Radiance"
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="hidden md:flex items-center gap-4 absolute -bottom-6 -left-6 bg-surface-container-lowest/95 backdrop-blur-md px-6 py-4 rounded-2xl ambient-shadow border border-secondary-fixed-dim/35">
                <div className="w-11 h-11 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                  <Award className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-base font-medium text-on-surface">{CLINIC_INFO.locationShort}</p>
                  <p className="text-xs text-on-surface-variant">Private Dermatology Sanctuary</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Introduction */}
      <section className="py-20 md:py-28 bg-surface-container-low" id="about">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-[24px] overflow-hidden ambient-shadow bg-surface-container-lowest aspect-[4/3]">
                <ClinicImage
                  src={HERO_MEDIA.homeClinicIntro}
                  alt={HERO_MEDIA.homeClinicIntroAlt}
                  fallbackTitle="Derma Glow Clinic Interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-8 space-y-6">
              <p className="font-label-eyebrow text-secondary uppercase">About Derma Glow</p>
              <h2 className="font-headline-section text-on-surface">
                Your Skin Deserves Expert Care.
              </h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                At Derma Glow Skin Clinic in Baner, Pune, we blend clinical dermatological precision
                with the calm of a private wellness sanctuary. Every consultation begins with
                listening—understanding your skin’s unique biology, lifestyle, and goals.
              </p>
              <p className="text-base leading-relaxed text-on-surface-variant">
                Using US-FDA approved technologies and evidence-based medical protocols, we craft
                gentle, sustainable treatment plans that restore your skin’s natural radiance
                without harshness.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-secondary-fixed-dim text-on-surface font-label-ui hover:bg-surface-container-lowest transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section (8 Refined Cards) */}
      <section className="py-20 md:py-28" id="services">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="font-label-eyebrow text-secondary uppercase">Bespoke Treatments</p>
              <h2 className="font-headline-section text-on-surface">
                Curated Dermatological Care
              </h2>
            </div>
            <p className="text-base leading-relaxed text-on-surface-variant max-w-md">
              Eight specialized clinical and aesthetic pathways tailored to restore clarity, balance,
              and youthful vitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-surface-container-lowest rounded-2xl overflow-hidden ambient-shadow border border-outline-variant/20 hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                  <ClinicImage
                    src={service.homeImage}
                    alt={service.homeImageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-headline-card text-on-surface">{service.title}</h3>
                    <p className="text-[15px] leading-relaxed text-on-surface-variant">
                      {service.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', { sectionId: service.id })}
                    className="inline-flex items-center gap-1.5 font-label-ui text-primary hover:text-primary-container transition-colors cursor-pointer self-start whitespace-nowrap"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Doctor Introduction */}
      <section className="py-20 md:py-28 bg-surface-container-low" id="doctor">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden ambient-shadow-lg bg-surface-container-lowest aspect-[4/3]">
                <ClinicImage
                  src={HERO_MEDIA.doctorPortrait}
                  alt={HERO_MEDIA.doctorPortraitAlt}
                  fallbackTitle="Dr. Aditi Sharma"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-8 space-y-6">
              <p className="font-label-eyebrow text-secondary uppercase">
                Meet Our Lead Dermatologist
              </p>
              <div className="space-y-2">
                <h2 className="font-headline-section text-on-surface">Dr. Aditi Sharma</h2>
                <p className="text-xl font-medium text-primary">MBBS, MD – Dermatology</p>
                <p className="text-base text-on-surface-variant">
                  Consultant Dermatologist &amp; Skin Specialist · 10+ Years of Experience
                </p>
              </div>
              <div className="w-16 h-px bg-secondary-fixed-dim" />
              <p className="text-lg leading-relaxed text-on-surface-variant">
                With over a decade of clinical excellence, Dr. Aditi Sharma is dedicated to ethical,
                science-backed dermatology. She believes in enhancing your natural features rather
                than altering them, combining medical rigor with an artist’s eye for balance.
              </p>
              <p className="text-base leading-relaxed text-on-surface-variant">
                Her patient-first philosophy ensures every individual receives unhurried attention,
                honest guidance, and a customized roadmap to lifelong skin health.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { sectionId: 'booking-form' })}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-container text-on-primary font-label-ui hover:bg-primary transition-all duration-200 ease-out hover:-translate-y-0.5 ambient-shadow cursor-pointer whitespace-nowrap"
                >
                  <span>Book Consultation with Dr. Aditi</span>
                  <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 md:py-28" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="font-label-eyebrow text-secondary uppercase">The Derma Glow Standard</p>
            <h2 className="font-headline-section text-on-surface">Why Choose Us</h2>
            <p className="text-base leading-relaxed text-on-surface-variant">
              Every detail of our clinic is thoughtfully designed around clinical safety, comfort,
              and visible, natural-looking results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow border border-secondary-fixed-dim/25 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-headline-card text-on-surface">{title}</h3>
                <p className="text-[15px] leading-relaxed text-on-surface-variant">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Patient Testimonials Carousel */}
      <section className="py-20 md:py-28 bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="text-center space-y-3 mb-12">
            <p className="font-label-eyebrow text-secondary uppercase">Patient Stories</p>
            <h2 className="font-headline-section text-on-surface">Trusted by Our Community</h2>
          </div>

          <div className="relative bg-surface-container-lowest rounded-[24px] p-8 md:p-14 ambient-shadow border border-secondary-fixed-dim/30">
            <div
              className="min-h-[200px] flex flex-col items-center justify-center text-center space-y-6 max-w-2xl mx-auto"
              aria-live="polite"
            >
              <div className="flex justify-center gap-1 text-primary" aria-label={`${activeTestimonial.rating} out of 5 stars`}>
                {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="w-[18px] h-[18px] fill-current" strokeWidth={1.5} />
                ))}
              </div>
              <blockquote className="font-headline text-2xl md:text-[26px] leading-snug text-on-surface italic">
                “{activeTestimonial.quote}”
              </blockquote>
              <div>
                <p className="text-base font-medium text-on-surface">{activeTestimonial.author}</p>
                <p className="text-sm text-on-surface-variant mt-0.5">{activeTestimonial.role}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous Testimonial"
                className="w-10 h-10 rounded-full border border-secondary-fixed-dim flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => {
                  const active = idx === currentSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`View testimonial from ${item.author}`}
                      aria-pressed={active}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                        active ? 'bg-primary w-6' : 'bg-outline-variant w-2.5 hover:bg-secondary'
                      }`}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next Testimonial"
                className="w-10 h-10 rounded-full border border-secondary-fixed-dim flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Appointment CTA */}
      <section className="py-20 md:py-28" id="appointment">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="relative rounded-[28px] bg-primary text-on-primary p-10 md:p-16 lg:p-20 overflow-hidden ambient-shadow-lg">
            <div className="relative z-10 max-w-2xl space-y-6">
              <p className="font-label-eyebrow text-primary-fixed uppercase">
                Begin Your Transformation
              </p>
              <h2 className="font-headline-section text-on-primary">
                Your Journey to Healthy Skin Starts Here.
              </h2>
              <p className="text-lg leading-relaxed text-primary-fixed">
                Schedule a private consultation with Dr. Aditi Sharma at our Baner, Pune clinic and
                discover a personalized skincare plan crafted just for you.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { sectionId: 'booking-form' })}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-surface-container-lowest text-on-surface font-label-ui hover:bg-secondary-container transition-all duration-200 ease-out hover:-translate-y-0.5 ambient-shadow cursor-pointer whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <Calendar className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
