'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useCityData } from '@/lib/useCity';
import { getSiteConfig } from '@/data/site';
import { CITIES } from '@/data/cities';
import { getEffectiveTheme } from '@/lib/theme-utils';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { city, citySlug } = useCityData();
  const config = getSiteConfig();
  const theme = getEffectiveTheme(citySlug);
  const headerStyle = theme.header;
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = useCallback(() => {
    if (!citySearch) return CITIES;
    const q = citySearch.toLowerCase();
    return CITIES.filter(c => c.name.toLowerCase().includes(q));
  }, [citySearch]);

  const closeDropdown = () => {
    setCityDropdownOpen(false);
    setCitySearch('');
  };

  const navLinks = [
    { href: '/', label: 'Startseite' },
    { href: '/leistungen', label: 'Leistungen' },
    { href: '/kontakt', label: 'Kontakt' },
    { href: '/bewertungen', label: 'Bewertungen' },
  ];

  const getHeaderClass = () => {
    switch (headerStyle) {
      case 'solid-light':
        return 'bg-white shadow-md';
      case 'solid-dark':
        return 'bg-brand-900 shadow-md';
      case 'colored-scroll':
        return scrolled
          ? 'bg-accent-600/95 backdrop-blur-md shadow-md'
          : 'bg-transparent';
      default:
        return scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent';
    }
  };

  const isLightHeader = headerStyle === 'solid-light' || (headerStyle === 'transparent-scroll' && scrolled);
  const textColor = isLightHeader ? 'text-gray-700' : 'text-white/80';
  const textColorHover = isLightHeader ? 'hover:text-gray-900 hover:bg-gray-100' : 'hover:text-white hover:bg-white/10';
  const brandTextColor = isLightHeader ? 'text-gray-900' : 'text-white';
  const subTextColor = isLightHeader ? 'text-gray-500' : 'text-white/70';
  const menuBtnColor = isLightHeader ? 'text-gray-900' : 'text-white';
  const logoBg = isLightHeader
    ? 'bg-accent-500 shadow-md'
    : 'bg-white/15 backdrop-blur-sm border border-white/20';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getHeaderClass()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent-500 shadow-md group-hover:shadow-lg transition-all">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <div className={`text-lg font-bold leading-tight transition-colors ${brandTextColor}`}>
                {city ? `${config.name} – ${city.name}` : config.name}
              </div>
              <div className={`text-xs transition-colors ${subTextColor}`}>
                {city ? `${config.header.subtitle} in ${city.name}` : config.header.subtitle}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${textColor} ${textColorHover}`}
            >
              Startseite
            </Link>
            <Link
              href="/leistungen"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${textColor} ${textColorHover}`}
            >
              Leistungen
            </Link>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all ${textColor} ${textColorHover}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {city?.name || 'Städte'}
                <svg className={`w-3.5 h-3.5 transition-transform ${cityDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {cityDropdownOpen && (
                <div className="absolute top-full right-0 mt-1 w-72 bg-white rounded-xl shadow-premium-xl border border-gray-100 overflow-hidden z-50">
                  <div className="p-2 border-b border-gray-100">
                    <input
                      type="text"
                      placeholder="Stadt suchen..."
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-gray-50 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-accent-500/30 text-gray-900 placeholder-gray-400"
                      autoFocus
                    />
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {filteredCities().length === 0 ? (
                      <div className="px-4 py-8 text-center text-sm text-gray-400">Keine Stadt gefunden</div>
                    ) : (
                      <div className="py-1">
                        {filteredCities().map((c) => (
                          <Link
                            key={c.slug}
                            href={`/${c.slug}`}
                            onClick={closeDropdown}
                            className={`flex items-center gap-2 px-4 py-2.5 text-sm transition-colors ${
                              c.slug === citySlug
                                ? 'bg-accent-50 text-accent-700 font-semibold'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <svg className={`w-3.5 h-3.5 shrink-0 ${c.slug === citySlug ? 'text-accent-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                            </svg>
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/kontakt"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${textColor} ${textColorHover}`}
            >
              Kontakt
            </Link>
            <Link
              href="/bewertungen"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${textColor} ${textColorHover}`}
            >
              Bewertungen
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${(city?.phone || '0152 12411558').replace(/\s/g, '')}`}
              className={`hidden sm:inline-flex items-center gap-2 font-semibold px-4 py-2.5 rounded-lg transition-all text-sm ${
                isLightHeader
                  ? 'bg-brand-900 text-white hover:bg-brand-800 shadow-md'
                  : logoBg
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              {city?.phone || '0152 12411558'}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2.5 rounded-lg transition-colors ${menuBtnColor} hover:bg-black/5`}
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
        <div className={`lg:hidden border-t ${isLightHeader ? 'bg-white border-gray-100' : 'bg-white border-gray-100'}`}>
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <Link
              href="/"
              className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-accent-50 hover:text-gray-900 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Startseite
            </Link>
            <Link
              href="/leistungen"
              className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-accent-50 hover:text-gray-900 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Leistungen
            </Link>
            <div className="px-4 py-3">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Städte</div>
              <div className="max-h-48 overflow-y-auto space-y-0.5 -mx-1">
                {CITIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}`}
                    onClick={() => { setMenuOpen(false); setCityDropdownOpen(false); }}
                    className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                      c.slug === citySlug
                        ? 'bg-accent-50 text-accent-700 font-semibold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/kontakt"
              className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-accent-50 hover:text-gray-900 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Kontakt
            </Link>
            <Link
              href="/bewertungen"
              className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-accent-50 hover:text-gray-900 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Bewertungen
            </Link>
            <a
              href={`tel:${(city?.phone || '0152 12411558').replace(/\s/g, '')}`}
              className="block text-center bg-brand-900 text-white font-bold px-4 py-3 rounded-lg mt-3"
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
