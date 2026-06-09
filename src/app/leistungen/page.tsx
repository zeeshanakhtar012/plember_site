import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/site';
import { getMetaTitle, getMetaDescription } from '@/lib/utils';
import { BreadcrumbSchema, ServiceSchema } from '@/components/SchemaMarkup';
import EmergencyCTA from '@/components/EmergencyCTA';

export const metadata: Metadata = {
  title: getMetaTitle('Leistungen'),
  description: getMetaDescription('Alle Klempnerleistungen'),
};

export default function LeistungenPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: 'https://ruhrpottfix.de' },
          { name: 'Leistungen', url: 'https://ruhrpottfix.de/leistungen' },
        ]}
      />
      <section className="bg-navy-900 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Unsere Leistungen</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Wir bieten Ihnen ein breites Spektrum an Klempnerleistungen in Hamburg – vom Notdienst bis zur geplanten Sanitärarbeit.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/leistungen/${service.slug}`}
                className="card-premium group"
              >
                <ServiceSchema title={service.title} description={service.description} />
                <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d={service.icon} />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
                  {service.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
