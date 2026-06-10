import { CITIES } from '@/data/cities';
import { getSiteConfig } from '@/data/site';

export default function EmergencyCTA({ district, phone }: { district?: string; phone?: string }) {
  const config = getSiteConfig();
  const displayPhone = phone || CITIES[0].phone;
  const location = district || 'Deutschland';

  return (
    <section className="relative py-20 md:py-28 bg-navy-900 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, var(--brand-900), var(--brand-800), var(--brand-900))' }} />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-500) 5%, transparent)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
          Notfall? Wir sind sofort für Sie da!
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
          {config.name} 24/7
          <br />
          <span style={{ color: 'var(--accent-400)' }}>in {location}</span>
        </h2>
        <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
          {config.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${displayPhone.replace(/\s/g, '')}`}
            className="btn-accent text-lg px-8 py-4"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            Jetzt anrufen – {displayPhone}
          </a>
          <a
            href={`tel:${displayPhone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-premium text-lg transition-all border border-white/20"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
            </svg>
            Kostenlose Beratung
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/40">
          <span>✓ 30-60 Min. Reaktionszeit</span>
          <span>✓ Transparente Festpreise</span>
          <span>✓ 24/7 auch an Feiertagen</span>
        </div>
      </div>
    </section>
  );
}
