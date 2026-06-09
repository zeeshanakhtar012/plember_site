'use client';
import { useCityData } from '@/lib/useCity';

export default function ContactForm() {
  const { city } = useCityData();

  return (
    <section id="kontakt" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="section-title">Kontakt</p>
          <h2 className="section-heading">Wir sind für Sie da</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
            Rufen Sie uns an oder schreiben Sie uns – wir melden uns umgehend bei Ihnen.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          <div className="space-y-6">
            <a
              href={`tel:${(city?.phone || '').replace(/\s/g, '')}`}
              className="btn-primary w-full sm:w-auto"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Jetzt anrufen
            </a>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              {[
                {
                  icon: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
                  label: 'Telefon',
                  value: city?.phone || '',
                  href: `tel:${(city?.phone || '').replace(/\s/g, '')}`,
                },
                {
                  icon: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
                  label: 'E-Mail',
                  value: city?.email || '',
                  href: `mailto:${city?.email || ''}`,
                },
                {
                  icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
                  label: 'Adresse',
                  value: city ? `${city.address.street}, ${city.address.zip} ${city.name}` : '',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-bold text-navy-900 text-lg hover:text-gold-600 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-bold text-navy-900">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Name *</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-gray-900"
                  placeholder="Ihr Name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">Telefon *</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-gray-900"
                  placeholder="Ihre Telefonnummer"
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">E-Mail</label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-gray-900"
                placeholder="Ihre E-Mail-Adresse"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">Nachricht *</label>
              <textarea
                id="message"
                rows={4}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-gray-900 resize-none"
                placeholder="Schildern Sie uns Ihr Anliegen..."
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full sm:w-auto"
            >
              Nachricht senden
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
