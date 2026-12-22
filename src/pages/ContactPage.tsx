import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  Trash2,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { CLINIC_INFO, HERO_MEDIA, TIME_SLOTS, TREATMENT_OPTIONS } from '../data/clinicData';
import { AppointmentRequest } from '../types';

interface ContactPageProps {
  preselectedTreatment?: string;
}

const STORAGE_KEY = 'derma_glow_appointments';

function loadSavedAppointments(): AppointmentRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactPage({ preselectedTreatment }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(preselectedTreatment || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<AppointmentRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<AppointmentRequest[]>(() =>
    loadSavedAppointments()
  );

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const trimmedPhone = mobileNumber.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[+\d][\d\s-]{7,16}$/.test(trimmedPhone)) {
      setErrorMessage('Please enter a valid mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!treatment) {
      setErrorMessage('Please select a treatment or consultation type.');
      return;
    }
    if (!preferredDate) {
      setErrorMessage('Please choose your preferred appointment date.');
      return;
    }
    if (!preferredTime) {
      setErrorMessage('Please select a preferred time slot.');
      return;
    }

    const request: AppointmentRequest = {
      id: `DG-${Date.now().toString().slice(-5)}`,
      fullName: trimmedName,
      mobileNumber: trimmedPhone,
      email: trimmedEmail,
      treatment,
      preferredDate,
      preferredTime,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextSaved = [request, ...savedRequests].slice(0, 5);
    setSavedRequests(nextSaved);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSaved));
    } catch {
      // Ignore storage quota errors
    }

    setLastSubmitted(request);
    setFullName('');
    setMobileNumber('');
    setEmail('');
    setTreatment('');
    setPreferredDate('');
    setPreferredTime('');
    setMessage('');
  };

  const clearSavedRequests = () => {
    setSavedRequests([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-10 md:pt-20 md:pb-14">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl space-y-5">
            <p className="font-label-eyebrow text-secondary uppercase">Baner, Pune Sanctuary</p>
            <h1 className="font-display-hero text-on-surface">
              Let’s Begin Your Skin Care Journey.
            </h1>
            <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl">
              We are here to help you take the next step towards healthier skin.
            </p>
          </div>
          <div className="mt-10 h-px w-full bg-secondary-fixed-dim/45" />
        </div>
      </section>

      {/* 2. Main Contact & Booking Layout */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 ambient-shadow border border-outline-variant/20 space-y-6">
                <div>
                  <h2 className="font-headline-card text-on-surface mb-1">
                    {CLINIC_INFO.fullName}
                  </h2>
                  <p className="text-[15px] text-on-surface-variant">
                    Bespoke dermatological care &amp; aesthetic sanctuary
                  </p>
                </div>

                <div className="h-px bg-secondary-fixed-dim/35" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium font-body text-on-surface mb-1">
                      Clinic Address
                    </h3>
                    <p className="text-[15px] leading-relaxed text-on-surface-variant">
                      {CLINIC_INFO.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <Phone className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium font-body text-on-surface mb-1">Phone</h3>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="text-[15px] text-on-surface-variant hover:text-primary transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <Mail className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium font-body text-on-surface mb-1">Email</h3>
                    <a
                      href={CLINIC_INFO.emailHref}
                      className="text-[15px] text-on-surface-variant hover:text-primary transition-colors break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <Clock className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <div className="w-full">
                    <h3 className="text-base font-medium font-body text-on-surface mb-2">
                      Working Hours
                    </h3>
                    <div className="space-y-1.5 text-[15px] text-on-surface-variant">
                      <div className="flex justify-between gap-4">
                        <span>Monday to Saturday</span>
                        <span className="text-on-surface font-medium tabular-nums whitespace-nowrap">
                          {CLINIC_INFO.hoursWeekday}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span>Sunday</span>
                        <span className="text-secondary font-medium">
                          {CLINIC_INFO.hoursSunday}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Consultation & Social */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 ambient-shadow border border-outline-variant/20 space-y-6">
                <div>
                  <h3 className="text-xl font-medium font-body text-on-surface mb-2">
                    Instant Consultation
                  </h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant mb-4">
                    Prefer a quick message? Connect directly with our patient care desk on WhatsApp.
                  </p>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full bg-primary text-on-primary px-6 py-3.5 rounded-xl font-label-ui hover:bg-primary-container transition-all duration-200 hover:-translate-y-0.5 ambient-shadow"
                  >
                    <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <div className="h-px bg-secondary-fixed-dim/35" />

                <div className="flex items-center justify-between">
                  <span className="font-label-ui text-on-surface-variant">Follow Us</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={CLINIC_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary transition-colors"
                    >
                      <Camera className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </a>
                    <a
                      href={CLINIC_INFO.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Google Location"
                      className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary transition-colors"
                    >
                      <Globe className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </a>
                    <a
                      href={CLINIC_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Clinic Updates"
                      className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary transition-colors"
                    >
                      <PlayCircle className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Form Column */}
            <div className="lg:col-span-7 scroll-mt-24 space-y-6" id="booking-form">
              <div className="bg-surface-container-lowest rounded-2xl p-6 md:p-10 ambient-shadow border border-outline-variant/20">
                <div className="mb-8">
                  <p className="font-label-eyebrow text-secondary uppercase">Private Appointment</p>
                  <h2 className="font-headline text-3xl text-on-surface mt-2 mb-2">
                    Book Your Consultation
                  </h2>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    Share your details and preferred schedule. Our clinic coordinator will confirm
                    your visit shortly.
                  </p>
                </div>

                {lastSubmitted && (
                  <div
                    role="status"
                    className="mb-6 rounded-xl bg-primary-fixed/45 border border-primary-container/40 p-5 text-on-primary-fixed space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
                      <span>
                        Appointment request received (Ref:{' '}
                        <span className="tabular-nums font-semibold">{lastSubmitted.id}</span>)
                      </span>
                    </div>
                    <p className="text-sm text-on-primary-fixed/85 pl-7">
                      Thank you, {lastSubmitted.fullName}. Our Baner clinic team will reach out to
                      confirm your <strong>{lastSubmitted.treatment}</strong> consultation for{' '}
                      <span className="tabular-nums">{lastSubmitted.preferredDate}</span> (
                      {lastSubmitted.preferredTime}).
                    </p>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-6 rounded-xl bg-error-container border border-error/30 p-4 text-on-error-container text-sm font-medium"
                  >
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ananya Deshmukh"
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="mobile-number"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="mobile-number"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ananya@example.com"
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="treatment"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Select Treatment
                      </label>
                      <select
                        id="treatment"
                        required
                        value={treatment}
                        onChange={(e) => setTreatment(e.target.value)}
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface focus:border-primary-container transition-colors"
                      >
                        <option value="" disabled>
                          Choose a treatment
                        </option>
                        {TREATMENT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Preferred Appointment Date
                      </label>
                      <input
                        id="appointment-date"
                        type="date"
                        required
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface focus:border-primary-container transition-colors tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block font-label-ui text-on-surface mb-2"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="preferred-time"
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface focus:border-primary-container transition-colors"
                      >
                        <option value="" disabled>
                          Select a time slot
                        </option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-label-ui text-on-surface mb-2">
                      Message <span className="text-on-surface-variant font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your skin concerns or any specific questions..."
                      className="w-full rounded-xl bg-surface-container-lowest border border-secondary-fixed-dim/80 px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary px-8 py-4 rounded-xl font-label-ui hover:bg-primary transition-all duration-200 hover:-translate-y-0.5 ambient-shadow cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Appointment</span>
                      <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </button>
                  </div>
                </form>
              </div>

              {savedRequests.length > 0 && (
                <div className="bg-surface-container-low rounded-2xl p-6 border border-secondary-fixed-dim/35 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline text-xl text-on-surface">
                      Your Recent Requests
                    </h3>
                    <button
                      type="button"
                      onClick={clearSavedRequests}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Clear</span>
                    </button>
                  </div>
                  <div className="divide-y divide-secondary-fixed-dim/30">
                    {savedRequests.map((req) => (
                      <div
                        key={req.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                      >
                        <div>
                          <span className="font-medium text-on-surface">{req.treatment}</span>
                          <span className="text-on-surface-variant"> · {req.fullName}</span>
                        </div>
                        <div className="text-on-surface-variant tabular-nums">
                          {req.preferredDate} · Ref {req.id}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Location Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-label-eyebrow text-secondary uppercase">Visit Us</p>
              <h2 className="font-headline text-3xl text-on-surface mt-2">
                Find Our Clinic in Baner, Pune
              </h2>
            </div>
            <a
              href={CLINIC_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label-ui text-primary hover:text-primary-container transition-colors whitespace-nowrap"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-surface-container-lowest ambient-shadow border border-outline-variant/20 aspect-[16/10] md:aspect-[16/9] max-h-[600px]">
            <ClinicImage
              src={HERO_MEDIA.contactMap}
              alt={HERO_MEDIA.contactMapAlt}
              fallbackTitle="Baner Business Center, Pune"
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="w-full h-full object-cover"
            />
            <div className="hidden sm:block absolute bottom-6 left-6 bg-surface-container-lowest/95 backdrop-blur-md rounded-xl p-5 ambient-shadow-lg border border-secondary-fixed-dim/30 max-w-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="text-base font-medium text-on-surface">Baner Business Center</p>
                  <p className="text-sm text-on-surface-variant mt-1">
                    {CLINIC_INFO.addressLine1}, {CLINIC_INFO.locationShort} – 411045
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
