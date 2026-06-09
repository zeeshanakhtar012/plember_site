'use client';
import Link from 'next/link';
import { useCityData } from '@/lib/useCity';
import { SERVICES } from '@/data/site';

export default function Footer() {
  const { city, citySlug } = useCityData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
              <div className="text-lg font-bold">{city ? `RuhrPottFix – ${city.name}` : 'RuhrPottFix'}</div>
              <div className="text-xs text-white/50">{city ? `Ihr Klempner in ${city.name}` : 'Klempner Notdienst & Rohrreinigung 24/7'}</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              {city
                ? `RuhrPottFix – Ihr zuverlässiger Klempnerbetrieb in ${city.name}. 24/7 Notdienst, Festpreise, schnelle Hilfe.`
                : 'RuhrPottFix – Ihr zuverlässiger Klempnerbetrieb in 20 deutschen Städten. 24/7 Notdienst, Festpreise, schnelle Hilfe.'}
            </p>
            <div className="flex gap-3">
              <a
                href={`tel:${(city?.phone || '').replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold px-5 py-2.5 rounded-premium text-sm transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {city?.phone || ''}
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Leistungen</h4>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={citySlug ? `/${citySlug}/${service.slug}` : `/leistungen/${service.slug}`}
                    className="text-white/50 hover:text-gold-400 text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Schnelllinks</h4>
            <ul className="space-y-2.5">
              <li><Link href="/leistungen" className="text-white/50 hover:text-gold-400 text-sm transition-colors">Leistungen</Link></li>
              <li><Link href={citySlug ? `/${citySlug}` : '/'} className="text-white/50 hover:text-gold-400 text-sm transition-colors">{city ? city.name : 'Städte'}</Link></li>
              <li><Link href="/kontakt" className="text-white/50 hover:text-gold-400 text-sm transition-colors">Kontakt</Link></li>
              <li><Link href="/faq" className="text-white/50 hover:text-gold-400 text-sm transition-colors">FAQ</Link></li>
              <li><Link href="/bewertungen" className="text-white/50 hover:text-gold-400 text-sm transition-colors">Bewertungen</Link></li>
              <li><Link href="/ueber-uns" className="text-white/50 hover:text-gold-400 text-sm transition-colors">Über uns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Kontakt</h4>
            <ul className="space-y-2.5 text-white/50 text-sm">
              {city && (
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span>{city.address.street}, {city.address.zip} {city.name}</span>
                </li>
              )}
              {city && (
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>{city.phone}</span>
                </li>
              )}
              {city && (
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>{city.email}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {currentYear} RuhrPottFix – Rohrreinigung in ganz Deutschland. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="text-white/30 hover:text-white/50 text-sm transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-white/30 hover:text-white/50 text-sm transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
