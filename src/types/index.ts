export interface Program {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  sessionsRange: string;
  priceRange?: string;
  ageGroup: string;
  level: string;
  features: string[];
  image: string;
  badges: string[];
  popular: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
  isLocalGuide: boolean;
  source: 'Google' | 'TripAdvisor' | 'Facebook';
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'coaching' | 'kids' | 'adults' | 'pool' | 'aquagym' | 'group' | 'all';
  featured?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'lessons' | 'booking' | 'pricing' | 'facilities';
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface AcademyInfo {
  name: string;
  tagline: string;
  secondaryTagline: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
  };
  locatedIn: string;
  areasServed: string[];
  phone: string;
  whatsapp: string;
  whatsappLink: string;
  email: string;
  hours: {
    weekday: string;
    sunday: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: {
    value: number;
    count: number;
  };
  social: {
    instagram: string;
    facebook: string;
    tripadvisor: string;
  };
  headCoach: {
    name: string;
    title: string;
    experience: string;
  };
  services: string[];
  policies: string[];
  payment: string[];
}

export interface CoachInfo {
  name: string;
  title: string;
  experience: string;
  bio: string[];
  credentials: string[];
  specialties: string[];
  quote: string;
  image: string;
  teachingPhilosophy: string;
}

export interface Schedule {
  day: string;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  program: string;
  preferredDate: string;
  preferredTime: string;
  experience: string;
  message?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}
