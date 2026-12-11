export type Language = 'en' | 'hi' | 'hing';
export type LanguagePreference = 'auto' | 'en' | 'hi' | 'hing';
export type ThemeMode = 'dark' | 'light';
export type ColorTheme = 'saffron' | 'classic';
export type DesignTemplate = 'growth' | 'editorial' | 'swiss';

export type RouteState =
  | { page: 'home' }
  | { page: 'services'; serviceId?: string }
  | { page: 'portfolio' }
  | { page: 'project'; projectId: string }
  | { page: 'gallery' }
  | { page: 'about' }
  | { page: 'blog' }
  | { page: 'post'; articleId: string }
  | { page: 'contact'; serviceId?: string }
  | { page: 'legal'; docId: 'privacy' | 'terms' | 'cookies' | 'accessibility' }
  | { page: 'bakery' }
  | { page: 'medical' }
  | { page: 'gym' }
  | { page: 'widget-demo' }
  | { page: 'bakeflow' }
  | { page: 'live-agent' }
  | { page: 'yash-cloth' }
  | { page: 'restaurant' }
  | { page: 'clothing-saas' }
  | { page: 'crm' };

export interface ServiceItem {
  id: string;
  index: string;
  pillar: string;
  title: string;
  tagline: string;
  turnaround: string;
  startingPrice: string;
  outcomeHighlight: string;
  summary: string;
  problemSolved: string;
  idealFor: string;
  deliverables: string[];
  outcomes: string[];
  relatedProjectId: string;
  featured?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  category: string;
  client: string;
  industry: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  timeframe: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  recommendedServiceId: string;
  demoRoute?: RouteState;
  liveUrl?: string;
  isCustomDemo?: boolean;
}

export interface GalleryMedia {
  id: string;
  category: string;
  title: string;
  location: string;
  caption: string;
  src: string;
  alt: string;
  linkedPage: RouteState;
  linkedLabel: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  avatar?: string;
}

export interface BlogArticle {
  id: string;
  topic: string;
  title: string;
  author: string;
  publishedLabel: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedServiceId: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  audience: string;
  price: string;
  billing: string;
  turnaround: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}
