import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3f9',
          100: '#d9e0ef',
          200: '#b3c1df',
          300: '#8da2cf',
          400: '#6683bf',
          500: '#4064af',
          600: '#1e3a6b',
          700: '#162b50',
          800: '#0f1d35',
          900: '#080f1b',
        },
        gold: {
          50: '#fef9e7',
          100: '#fdf0c4',
          200: '#fce39d',
          300: '#fbd675',
          400: '#fac94e',
          500: '#d4a844',
          600: '#b08a36',
          700: '#8c6c28',
          800: '#684f1a',
          900: '#44330d',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06)',
        'premium-lg': '0 4px 12px rgba(0,0,0,0.05), 0 12px 40px rgba(0,0,0,0.08)',
        'premium-xl': '0 8px 24px rgba(0,0,0,0.06), 0 24px 56px rgba(0,0,0,0.1)',
      },
      borderRadius: {
        'premium': '12px',
        'premium-lg': '16px',
      },
    },
  },
  plugins: [],
};

export default config;
