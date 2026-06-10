import { CITIES } from '@/data/cities';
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

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="section-title">Unsere Standorte</p>
            <h2 className="section-heading">{config.name} in Ihrer Nähe</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
              Wir sind für Sie in ganz Deutschland da. In über 20 Städten sind wir für Sie im Einsatz.
              Wählen Sie Ihre Stadt.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/${city.slug}`}
                className="group relative bg-white border border-gray-100 rounded-xl p-5 hover:border-gold-300 hover:shadow-premium transition-all text-center"
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-gold-100 flex items-center justify-center group-hover:bg-gold-200 transition-colors">
                  <svg className="w-5 h-5 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <span className="text-gray-900 font-semibold group-hover:text-navy-900 transition-colors">
                  {city.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
