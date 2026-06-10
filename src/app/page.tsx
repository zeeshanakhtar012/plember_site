import { SERVICES, getSiteConfig } from '@/data/site';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import EmergencyCTA from '@/components/EmergencyCTA';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';

export default function HomePage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[{ name: 'Startseite', url: `https://${config.domain}` }]}
      />

      <HeroSection />



      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 text-gold-600 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
              {config.services[0].title} & Verstopfung
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Unsere Dienstleistungen
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              {config.hero.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/leistungen/${service.slug}`}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:border-gold-300 hover:shadow-premium transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center mb-4 group-hover:bg-gold-200 transition-colors">
                  <svg className="w-6 h-6 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d={service.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EmergencyCTA />
      <ContactForm />
      <FAQ />
    </>
  );
}
