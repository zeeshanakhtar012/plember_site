'use client';
import { useEffect } from 'react';
import { getSiteConfig } from '@/data/site';
import { getCityBySlug } from '@/data/cities';
import { CITY_PROFILES } from '@/data/city-profiles';
import { THEMES } from '@/lib/themes';
import { useCityFromPath } from '@/lib/useCity';

import { getEffectiveTheme } from '@/lib/theme-utils';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const config = getSiteConfig();
  const citySlug = useCityFromPath();
  const city = citySlug ? getCityBySlug(citySlug) : undefined;
  const profile = city ? CITY_PROFILES.find(p => p.id === city.profileId) : undefined;

  const brand = profile?.brand || config.brand;
  const accent = profile?.accent || config.accent;
  const themeId = profile?.theme || config.theme;

  useEffect(() => {
    document.documentElement.dataset.theme = themeId;
  }, [themeId]);

  const cssVars = `
:root {
  --brand-50: ${brand[50]};
  --brand-100: ${brand[100]};
  --brand-200: ${brand[200]};
  --brand-300: ${brand[300]};
  --brand-400: ${brand[400]};
  --brand-500: ${brand[500]};
  --brand-600: ${brand[600]};
  --brand-700: ${brand[700]};
  --brand-800: ${brand[800]};
  --brand-900: ${brand[900]};
  --accent-50: ${accent[50]};
  --accent-100: ${accent[100]};
  --accent-200: ${accent[200]};
  --accent-300: ${accent[300]};
  --accent-400: ${accent[400]};
  --accent-500: ${accent[500]};
  --accent-600: ${accent[600]};
  --accent-700: ${accent[700]};
  --accent-800: ${accent[800]};
  --accent-900: ${accent[900]};
}
`;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      {children}
    </>
  );
}
