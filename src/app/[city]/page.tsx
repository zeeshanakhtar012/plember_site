import type { Metadata } from 'next';
import { CITIES, getCityBySlug } from '@/data/cities';
import { SERVICES, getSiteConfig } from '@/data/site';
import { getMetaTitle, getMetaDescription } from '@/lib/utils';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import EmergencyCTA from '@/components/EmergencyCTA';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import { BreadcrumbSchema, ServiceSchema, LocalBusinessSchema } from '@/components/SchemaMarkup';

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return CITIES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};
  const url = `https://${getSiteConfig().domain}/${slug}`;
  return {
    title: getMetaTitle(`Klempner in ${city.name}`, slug),
    description: getMetaDescription(`Klempner in ${city.name}`, slug),
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: `Klempner in ${city.name} – ${getSiteConfig().name}`,
      description: getMetaDescription(`Klempner in ${city.name}`, slug),
      url,
      siteName: getSiteConfig().name,
      locale: 'de_DE',
      type: 'website',
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return <div className="py-20 text-center text-gray-500">Stadt nicht gefunden.</div>;
  const config = getSiteConfig();

  return (
    <>
      <LocalBusinessSchema citySlug={slug} />
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: city.name, url: `https://${config.domain}/${city.slug}` },
        ]}
      />
      <ServiceSchema title={`Klempner in ${city.name}`} description={city.description} />
      <HeroSection district={city.name} phone={city.phone} citySlug={slug} />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Klempner in ganz {city.name}
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Wir sind in allen {city.name}er Stadtteilen für Sie da. Nur Rohrreinigung & Verstopfungsbeseitigung – darauf sind wir spezialisiert.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Unsere Leistungen in {city.name}
              </h3>
              <div className="space-y-2">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${city.slug}/${service.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gold-50 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gold-100 rounded-lg flex items-center justify-center group-hover:bg-gold-200 transition-colors">
                        <svg className="w-4 h-4 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d={service.icon} />
                        </svg>
                      </div>
                      <span className="font-medium text-gray-900">{service.title}</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-gold-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Stadtteile in {city.name}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {city.districts.map((district) => (
                  <Link
                    key={district}
                    href={`/${city.slug}/${district.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gold-50 transition-colors text-sm"
                  >
                    <svg className="w-3 h-3 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {district}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmergencyCTA district={city.name} phone={city.phone} />
      <ContactForm />
      <FAQ />
    </>
  );
}
