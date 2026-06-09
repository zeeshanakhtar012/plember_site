import { CITIES } from '@/data/cities';

export default function HeroSection({
  service,
  district,
  phone,
}: {
  service?: string;
  district?: string;
  phone?: string;
}) {
  const location = district || 'Deutschland';
  const titleLine1 = service ? `${service}` : 'Ihr Klempner Notdienst';
  const titleLine2 = `in ${location}`;
  const subtitle = service
    ? `Professionelle Hilfe bei ${service.toLowerCase()} in ${location}. 24/7 für Sie da – schnell, kompetent & fair.`
    : `Rohrreinigung, Abflussverstopfung, Rohrbruch & Wasserschaden. 24/7 Notdienst in ganz ${location}. Festpreise, transparent & zuverlässig.`;
  const displayPhone = phone || CITIES[0].phone;

  return (
    <section className="relative min-h-[90vh] flex items-center bg-navy-900 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-800/90 to-navy-900/95" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 md:py-40">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 text-gold-400 px-4 py-1.5 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              24/7 Notdienst – {location}
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="text-white">{titleLine1}</span>
                <br />
                <span className="text-gold-400">{titleLine2}</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${displayPhone.replace(/\s/g, '')}`}
                className="btn-phone text-base"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {displayPhone}
              </a>
              <a
                href={`tel:${displayPhone.replace(/\s/g, '')}`}
                className="btn-secondary text-base bg-white/5 text-white border-white/20 hover:bg-white/10"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                </svg>
                Termin vereinbaren
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              {[
                { icon: 'M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z', label: '30-60 Min.', sub: 'Reaktionszeit' },
                { icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z', label: 'Garantie', sub: '100% Zufrieden' },
                { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Festpreise', sub: 'Transparent' },
                { icon: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z', label: '24/7', sub: 'Immer da' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{item.label}</div>
                    <div className="text-white/40 text-xs">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <span className="text-white/70 text-sm">
                <span className="text-white font-bold text-lg">4.9</span> / 5.0 – 500+ Bewertungen
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:flex flex-col items-center gap-6">
            <div className="rounded-[24px] overflow-hidden w-full max-w-sm shadow-2xl">
              <img
                src="/images/hero-plumber.jpg"
                alt="Klempner bei der Arbeit"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-gold-600/20 rounded-[24px] blur-xl" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-[24px] p-8 text-center w-full">
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <div className="text-6xl font-bold text-gold-400 mb-1">4.9</div>
                <div className="text-white/60 text-sm mb-3">aus 500+ Google Bewertungen</div>
                <div className="flex justify-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/70">TÜV Geprüft</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/70">IHK Mitglied</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/70">Festpreis Garantie</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
