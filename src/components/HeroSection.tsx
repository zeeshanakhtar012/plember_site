import { getSiteConfig } from '@/data/site';
import { CITIES } from '@/data/cities';
import { getEffectiveTheme } from '@/lib/theme-utils';

export default function HeroSection({
  service,
  district,
  phone,
  citySlug,
}: {
  service?: string;
  district?: string;
  phone?: string;
  citySlug?: string;
}) {
  const config = getSiteConfig();
  const theme = getEffectiveTheme(citySlug);
  const heroStyle = theme.hero;
  const location = district || 'Deutschland';
  const titleLine1 = service || 'Ihr Klempner Notdienst';
  const titleLine2 = `in ${location}`;
  const subtitle = service
    ? `Professionelle Hilfe bei ${service.toLowerCase()} in ${location}. 24/7 für Sie da – schnell, kompetent & fair.`
    : `Rohrreinigung & Verstopfungsbeseitigung in ganz ${location}. 24/7 Notdienst. Festpreise, transparent & zuverlässig.`;
  const displayPhone = phone || CITIES[0].phone;

  const StarRating = () => (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className="w-5 h-5" style={{ color: 'var(--accent-400)' }} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <span className="text-white/70 text-sm">
        <span className="text-white font-bold text-lg">4.9</span> / 5.0 – 500+ Bewertungen
      </span>
    </div>
  );

  const Features = () => (
    <div className="flex flex-wrap items-center gap-6 pt-2">
      {[
        { icon: 'M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z', label: '30-60 Min.', sub: 'Reaktionszeit' },
        { icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z', label: 'Garantie', sub: '100% Zufrieden' },
        { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Festpreise', sub: 'Transparent' },
        { icon: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z', label: '24/7', sub: 'Immer da' },
      ].map((item) => (
        <div key={item.label} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 15%, transparent)', borderColor: 'color-mix(in srgb, var(--accent-500) 25%, transparent)' }}>
            <svg className="w-4 h-4" style={{ color: 'var(--accent-400)' }} fill="currentColor" viewBox="0 0 24 24">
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
  );

  if (heroStyle === 'dark-split') {
    return (
      <section className="relative min-h-[90vh] flex items-center overflow-hidden" style={{ backgroundColor: 'var(--brand-900)' }}>
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full blur-3xl" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 8%, transparent)' }} />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full blur-3xl" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 5%, transparent)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 md:py-40">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 10%, transparent)', borderColor: 'color-mix(in srgb, var(--accent-500) 20%, transparent)', color: 'var(--accent-400)' }}>
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-400)' }} />
                24/7 Notdienst – {location}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="text-white">{titleLine1}</span>
                <br />
                <span style={{ color: 'var(--accent-400)' }}>{titleLine2}</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">{subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  {displayPhone}
                </a>
                <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-secondary text-base bg-white/5 text-white border-white/20 hover:bg-white/10">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>
                  Termin vereinbaren
                </a>
              </div>
              <Features />
              <StarRating />
            </div>
            <div className="lg:col-span-5 hidden lg:flex flex-col items-center gap-6">
              <div className="rounded-2xl overflow-hidden w-full max-w-sm shadow-2xl">
                <img src="/images/hero-plumber.jpg" alt="Klempner" className="w-full h-80 object-cover" />
              </div>
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 rounded-2xl blur-xl" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 20%, transparent)' }} />
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center w-full">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: 'var(--accent-500)' }}>
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <div className="text-6xl font-bold mb-1" style={{ color: 'var(--accent-400)' }}>4.9</div>
                  <div className="text-white/60 text-sm mb-3">aus 500+ Google Bewertungen</div>
                  <div className="flex justify-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-5 h-5" style={{ color: 'var(--accent-400)' }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {['TÜV Geprüft', 'IHK Mitglied', 'Festpreis Garantie'].map((text) => (
                      <div key={text} className="flex items-center gap-2 text-sm">
                        <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                        <span className="text-white/70">{text}</span>
                      </div>
                    ))}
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

  if (heroStyle === 'light-centered') {
    return (
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 3%, transparent)' }} />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-3xl opacity-30" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 10%, transparent)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-28 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 10%, transparent)', color: 'var(--accent-600)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-500)' }} />
            24/7 Notdienst – {location}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight" style={{ color: 'var(--brand-900)' }}>
            {titleLine1}<br />
            <span style={{ color: 'var(--accent-500)' }}>{titleLine2}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--brand-400)' }}>{subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              {displayPhone}
            </a>
          </div>
          <div className="flex flex-wrap justify-center pt-8"><Features /></div>
          <div className="flex justify-center pt-6"><StarRating /></div>
        </div>
      </section>
    );
  }

  if (heroStyle === 'dark-pattern') {
    return (
      <section className="relative min-h-[85vh] flex items-center overflow-hidden" style={{ backgroundColor: 'var(--brand-900)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.03) 35px, rgba(255,255,255,0.03) 70px)' }} />
        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: 'var(--accent-500)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-28 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold uppercase tracking-wider mb-6" style={{ backgroundColor: 'var(--accent-500)', color: 'white' }}>
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Notdienst {location}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-white uppercase">
              {titleLine1}<br />
              <span style={{ color: 'var(--accent-400)' }}>{titleLine2}</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed font-medium">{subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base uppercase tracking-wider font-bold">
                Jetzt anrufen
              </a>
              <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-secondary text-base bg-white/10 text-white border-white/30 hover:bg-white/20 uppercase tracking-wider">
                {displayPhone}
              </a>
            </div>
            <div className="pt-6"><StarRating /></div>
          </div>
        </div>
      </section>
    );
  }

  if (heroStyle === 'gradient-bg') {
    return (
      <section className="relative min-h-[85vh] flex items-center overflow-hidden" style={{ background: `linear-gradient(135deg, var(--brand-900), var(--accent-900))` }}>
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-28 md:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                24/7 Notdienst – {location}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white">
                {titleLine1}<br />
                <span className="text-white/80">{titleLine2}</span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">{subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base" style={{ backgroundColor: 'white', color: 'var(--brand-900)' }}>
                  {displayPhone}
                </a>
              </div>
              <Features />
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="rounded-2xl overflow-hidden shadow-2xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
                <img src="/images/hero-plumber.jpg" alt="Klempner" className="w-96 h-96 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (heroStyle === 'minimal-dark') {
    return (
      <section className="relative min-h-[80vh] flex items-center overflow-hidden" style={{ backgroundColor: 'var(--brand-900)' }}>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 25% 50%, var(--accent-500) 0%, transparent 50%)` }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-28 md:py-36">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.15] tracking-tight text-white">
              {titleLine1}<br />
              <span className="font-bold italic" style={{ color: 'var(--accent-400)' }}>{titleLine2}</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/50 max-w-xl leading-relaxed font-light">{subtitle}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base" style={{ borderRadius: '0', letterSpacing: '0.05em' }}>
                {displayPhone}
              </a>
            </div>
            <div className="mt-10"><StarRating /></div>
          </div>
        </div>
      </section>
    );
  }

  if (heroStyle === 'warm-centered') {
    return (
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-b" style={{ backgroundColor: 'var(--brand-50)' }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--accent-500) 15%, transparent) 0%, transparent 70%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-28 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 15%, transparent)', color: 'var(--accent-600)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-500)' }} />
            24/7 Notdienst – {location}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight" style={{ color: 'var(--brand-800)' }}>
            {titleLine1}
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-semibold" style={{ color: 'var(--accent-500)' }}>
            {titleLine2}
          </p>
          <p className="mt-4 text-lg" style={{ color: 'var(--brand-400)' }}>{subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base">
              {displayPhone}
            </a>
          </div>
          <div className="flex flex-wrap justify-center pt-8"><Features /></div>
          <div className="flex justify-center pt-6"><StarRating /></div>
        </div>
      </section>
    );
  }

  if (heroStyle === 'professional-split') {
    return (
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full" style={{ backgroundColor: 'var(--brand-900)' }} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.05) 20px, rgba(255,255,255,0.05) 21px)` }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-28 md:py-36 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 pr-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded text-sm font-semibold" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 10%, transparent)', color: 'var(--accent-600)' }}>
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-500)' }} />
                24/7 Notdienst – {location}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight" style={{ color: 'var(--brand-900)' }}>
                {titleLine1}
              </h1>
              <p className="text-lg md:text-xl leading-relaxed" style={{ color: 'var(--brand-500)' }}>{subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${displayPhone.replace(/\s/g, '')}`} className="btn-accent text-base">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  {displayPhone}
                </a>
              </div>
              <Features />
            </div>
            <div className="hidden lg:flex flex-col items-center gap-6">
              <div className="text-right">
                <div className="text-7xl font-bold leading-none" style={{ color: 'var(--accent-400)' }}>4.9</div>
                <div className="text-white/60 text-sm mt-1">aus 500+ Google Bewertungen</div>
                <div className="flex justify-end gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5" style={{ color: 'var(--accent-400)' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img src="/images/hero-plumber.jpg" alt="Klempner" className="w-full max-w-sm h-72 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
