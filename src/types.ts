export type PageRoute = 'home' | 'about' | 'services' | 'gallery' | 'contact';

export type GalleryCategory = 'all' | 'clinic' | 'treatments' | 'technology' | 'consultation';

export interface ServiceItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  homeImage: string;
  homeImageAlt: string;
  serviceImage: string;
  serviceImageAlt: string;
  bookingValue: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  heightClass: string;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
}

export interface NavigateOptions {
  sectionId?: string;
  treatment?: string;
}
