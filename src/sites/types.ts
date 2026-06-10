import type { ThemeId } from '@/lib/themes';

export interface SiteConfig {
  id: string;
  name: string;
  domain: string;
  phone: string;
  email: string;
  businessLegal: string;
  priceRange: string;
  openingHours: string;
  theme: ThemeId;

  brand: {
    50: string; 100: string; 200: string; 300: string; 400: string;
    500: string; 600: string; 700: string; 800: string; 900: string;
  };
  accent: {
    50: string; 100: string; 200: string; 300: string; 400: string;
    500: string; 600: string; 700: string; 800: string; 900: string;
  };

  header: {
    logo: string;
    subtitle: string;
  };

  hero: {
    badge: string;
    h1: string;
    h1Span: string;
    subtitle: string;
    features: Array<{ icon: string; label: string; sub: string }>;
  };

  services: Array<{
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    icon: string;
    featured: boolean;
    image: string;
  }>;

  reviews: Array<{
    name: string;
    date: string;
    rating: number;
    text: string;
    verified: boolean;
    reply?: string;
  }>;

  faqs: Array<{
    question: string;
    answer: string;
  }>;

  trustBadges: Array<{
    name: string;
    src: string;
  }>;

  whyChooseUs: {
    title: string;
    subtitle: string;
    reasons: Array<{
      number: string;
      icon: string;
      title: string;
      text: string;
    }>;
    stats: Array<{ stat: string; label: string }>;
    rating: { score: string; count: string; label: string };
  };

  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };

  footer: {
    description: string;
    copyright: string;
  };

  meta: {
    defaultTitle: string;
    defaultDescription: string;
    titleTemplate: string;
  };

  cityDetailList: string[];
}
