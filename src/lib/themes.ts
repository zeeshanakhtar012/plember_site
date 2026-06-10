export type ThemeId = 'premium' | 'modern' | 'bold' | 'natural' | 'elegant' | 'warm' | 'corporate';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  header: 'transparent-scroll' | 'solid-light' | 'solid-dark' | 'colored-scroll';
  hero: 'dark-split' | 'light-centered' | 'dark-pattern' | 'gradient-bg' | 'minimal-dark' | 'warm-centered' | 'professional-split';
  card: 'premium' | 'minimal' | 'bordered' | 'soft' | 'elegant' | 'warm-card' | 'corporate-card';
  button: 'gold' | 'blue' | 'red' | 'green' | 'purple' | 'orange' | 'navy';
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  premium: {
    id: 'premium',
    name: 'Premium',
    header: 'transparent-scroll',
    hero: 'dark-split',
    card: 'premium',
    button: 'gold',
  },
  modern: {
    id: 'modern',
    name: 'Modern',
    header: 'solid-light',
    hero: 'light-centered',
    card: 'minimal',
    button: 'blue',
  },
  bold: {
    id: 'bold',
    name: 'Bold',
    header: 'solid-dark',
    hero: 'dark-pattern',
    card: 'bordered',
    button: 'red',
  },
  natural: {
    id: 'natural',
    name: 'Natural',
    header: 'colored-scroll',
    hero: 'gradient-bg',
    card: 'soft',
    button: 'green',
  },
  elegant: {
    id: 'elegant',
    name: 'Elegant',
    header: 'solid-dark',
    hero: 'minimal-dark',
    card: 'elegant',
    button: 'purple',
  },
  warm: {
    id: 'warm',
    name: 'Warm',
    header: 'colored-scroll',
    hero: 'warm-centered',
    card: 'warm-card',
    button: 'orange',
  },
  corporate: {
    id: 'corporate',
    name: 'Corporate',
    header: 'solid-light',
    hero: 'professional-split',
    card: 'corporate-card',
    button: 'navy',
  },
};
