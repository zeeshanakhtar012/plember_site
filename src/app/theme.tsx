'use client';
import { useEffect } from 'react';
import { getSiteConfig } from '@/data/site';
import { THEMES } from '@/lib/themes';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const config = getSiteConfig();
  const brand = config.brand;
  const accent = config.accent;
  const theme = THEMES[config.theme];

  useEffect(() => {
    document.documentElement.dataset.theme = config.theme;
  }, [config.theme]);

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
