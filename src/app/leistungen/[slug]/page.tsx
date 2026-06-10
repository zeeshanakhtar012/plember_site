import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES, getSiteConfig } from '@/data/site';
import { CITIES } from '@/data/cities';
import { getMetaTitle, getMetaDescription } from '@/lib/utils';
import HeroSection from '@/components/HeroSection';
import EmergencyCTA from '@/components/EmergencyCTA';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import { BreadcrumbSchema, ServiceSchema } from '@/components/SchemaMarkup';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: getMetaTitle(service.title),
    description: getMetaDescription(service.title),
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <div className="py-20 text-center text-gray-500">Leistung nicht gefunden.</div>;
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Leistungen', url: `https://${config.domain}/leistungen` },
          { name: service.title, url: `https://${config.domain}/leistungen/${service.slug}` },
        ]}
      />
      <ServiceSchema title={service.title} description={service.description} />
      <HeroSection service={service.title} district="Hamburg" />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="section-title">{service.title}</p>
            <h2 className="section-heading mb-6">
              {service.title} in Hamburg – Professionelle Hilfe
            </h2>
          </div>
          <div className="text-gray-500 text-lg leading-relaxed space-y-4">
            <p>
              Sie benötigen {service.title.toLowerCase()} in Hamburg? Unser erfahrenes Team ist für Sie da –
              schnell, zuverlässig und zu transparenten Festpreisen.
            </p>
            <p>
              Wir sind spezialisiert auf Rohrreinigung und Verstopfungsbeseitigung – das ist alles, was wir machen.
              Aber das dafür mit modernster Technik und langjähriger Erfahrung.
            </p>
            <p>
              <strong className="text-navy-900">Rufen Sie uns jetzt an: Wir sind innerhalb von 30-60 Minuten bei Ihnen.</strong>
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="tel:04012345678" className="btn-primary">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Jetzt anrufen: 040 12345678
            </a>
            <Link href="/kontakt" className="btn-secondary">
              Kontaktformular
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">
            {service.title} in Hamburg – Unsere Stadtteile
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {CITIES[1].districts.slice(0, 15).map((district) => (
              <Link
                key={district}
                href={`/hamburg/${district.toLowerCase().replace(/[\s/]+/g, '-')}`}
                className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-gray-100 hover:border-gold-300 hover:shadow-premium transition-all text-sm"
              >
                <svg className="w-3 h-3 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                {district}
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
