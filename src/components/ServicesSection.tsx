import Link from 'next/link';
import { SERVICES } from '@/data/site';

export default function ServicesSection({ showAll }: { showAll?: boolean }) {
  const services = showAll ? SERVICES : SERVICES.filter((s) => s.featured);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold-500 font-semibold text-sm uppercase tracking-[0.15em] mb-3">Unsere Leistungen</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
            Alle Klempnerleistungen aus einer Hand
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Wir bieten vielfältige Dienstleistungen rund um Klempnerei, Rohrreinigung und Hilfe bei Verstopfungen in Hamburg.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/leistungen/${service.slug}`}
              className="card-premium group relative overflow-hidden"
            >
              {service.image && (
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              )}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-50 rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d={service.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-1 text-gold-500 font-semibold text-sm group-hover:gap-2 transition-all">
                  <span>Mehr erfahren</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <Link href="/leistungen" className="btn-secondary">
              Alle Leistungen ansehen
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
