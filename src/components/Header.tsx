'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCityData } from '@/lib/useCity';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { city, citySlug } = useCityData();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Startseite' },
    { href: '/leistungen', label: 'Leistungen' },
    { href: citySlug ? `/${citySlug}` : '/standorte', label: city?.name || 'Städte' },
    { href: '/kontakt', label: 'Kontakt' },
    { href: '/bewertungen', label: 'Bewertungen' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-premium'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-gold-400 to-gold-600 shadow-md group-hover:shadow-lg transition-all">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <div className={`text-lg font-bold leading-tight transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`}>
                {city ? `RuhrPottFix – ${city.name}` : 'RuhrPottFix'}
              </div>
              <div className={`text-xs transition-colors ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
                {city ? `Ihr Notdienst in ${city.name}` : 'Ihr Notdienst in Deutschland'}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  scrolled
                    ? 'text-gray-700 hover:text-navy-900 hover:bg-gray-100'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${(city?.phone || '0152 12411558').replace(/\s/g, '')}`}
              className={`hidden sm:inline-flex items-center gap-2 font-semibold px-4 py-2.5 rounded-premium transition-all text-sm ${
                scrolled
                  ? 'bg-navy-900 text-white hover:bg-navy-800 shadow-premium'
                  : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm border border-white/20'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              {city?.phone || '0152 12411558'}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2.5 rounded-lg transition-colors ${
                scrolled ? 'hover:bg-gray-100 text-navy-900' : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Menü"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-premier-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gold-50 hover:text-navy-900 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${(city?.phone || '0152 12411558').replace(/\s/g, '')}`}
              className="block text-center bg-navy-900 text-white font-bold px-4 py-3 rounded-premium mt-3"
              onClick={() => setMenuOpen(false)}
            >
              {city?.phone || '0152 12411558'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
