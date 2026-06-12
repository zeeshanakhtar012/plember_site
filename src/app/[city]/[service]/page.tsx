import type { Metadata } from 'next';
import { CITIES, getCityBySlug } from '@/data/cities';
import { SERVICES, getSiteConfig } from '@/data/site';
import { getMetaDescription } from '@/lib/utils';
import HeroSection from '@/components/HeroSection';
import EmergencyCTA from '@/components/EmergencyCTA';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import { BreadcrumbSchema, ServiceSchema, LocalBusinessSchema } from '@/components/SchemaMarkup';

interface Props {
  params: Promise<{ city: string; service: string }>;
}

export async function generateStaticParams() {
  const paths: { city: string; service: string }[] = [];
  for (const city of CITIES) {
    for (const service of SERVICES) {
      paths.push({ city: city.slug, service: service.slug });
    }
    for (const district of city.districts) {
      paths.push({ city: city.slug, service: district.toLowerCase().replace(/\s+/g, '-') });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: slug } = await params;
  const city = getCityBySlug(citySlug);
  const service = city ? SERVICES.find((s) => s.slug === slug) : null;
  const district = city ? city.districts.find((d) => d.toLowerCase().replace(/\s+/g, '-') === slug) : null;
  const config = getSiteConfig();
  const baseUrl = `https://${config.domain}`;

  if (!city) return {};
  if (service) {
    const url = `${baseUrl}/${citySlug}/${slug}`;
    const title = `${service.title} in ${city.name} – ${config.name} ${city.name}`;
    const description = getMetaDescription(`${service.title} in ${city.name}`, citySlug);
    return {
      title,
      description,
      robots: { index: true, follow: true },
      alternates: { canonical: url },
      openGraph: { title, description, url, siteName: config.name, locale: 'de_DE', type: 'website' },
    };
  }
  if (district) {
    const url = `${baseUrl}/${citySlug}/${slug}`;
    const title = `${config.name} in ${district} (${city.name})`;
    const description = getMetaDescription(`Klempner in ${district}, ${city.name}`, citySlug);
    return {
      title,
      description,
      robots: { index: true, follow: true },
      alternates: { canonical: url },
      openGraph: { title, description, url, siteName: config.name, locale: 'de_DE', type: 'website' },
    };
  }
  return { title: `${config.name} in ${city.name}` };
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: slug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return <div className="py-20 text-center text-gray-500">Stadt nicht gefunden.</div>;

  const service = SERVICES.find((s) => s.slug === slug);
  const district = city.districts.find(
    (d) => d.toLowerCase().replace(/\s+/g, '-') === slug
  );
  const config = getSiteConfig();
  const baseUrl = `https://${config.domain}`;

  if (service) {
    return (
      <>
        <LocalBusinessSchema citySlug={citySlug} />
        <BreadcrumbSchema
          items={[
            { name: 'Startseite', url: baseUrl },
            { name: city.name, url: `${baseUrl}/${city.slug}` },
            { name: service.title, url: `${baseUrl}/${city.slug}/${service.slug}` },
          ]}
        />
        <ServiceSchema
          title={`${service.title} in ${city.name}`}
          description={`${service.description} in ${city.name}. ${city.description}`}
        />
        <HeroSection service={service.title} district={city.name} phone={city.phone} citySlug={citySlug} />

        {service.image && (
          <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <div className="rounded-2xl overflow-hidden shadow-premium">
                <img
                  src={service.image}
                  alt={`${service.title} in ${city.name}`}
                  className="w-full h-72 md:h-96 object-cover"
                />
              </div>
            </div>
          </section>
        )}

        <section className="pb-16">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {service.title} in {city.name}
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                Sie benötigen {service.title.toLowerCase()} in {city.name}? Unser erfahrenes Team ist
                für Sie da – schnell, zuverlässig und zu transparenten Festpreisen. Wir sind
                spezialisiert auf Rohrreinigung und Verstopfungsbeseitigung in ganz {city.name} und Umgebung.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Vertrauen Sie auf unsere langjährige Erfahrung und moderne Ausstattung. Wir lösen Ihr
                Problem fachgerecht und nachhaltig – 24 Stunden am Tag, 7 Tage die Woche.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Rufen Sie uns jetzt an: Wir sind innerhalb von 30-60 Minuten bei Ihnen in {city.name}.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">
              {service.title} in diesen {city.name}er Stadtteilen
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {city.districts.map((d) => {
                const districtSlug = d.toLowerCase().replace(/\s+/g, '-');
                return (
                  <a
                    key={d}
                    href={`/${city.slug}/${districtSlug}`}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-gray-100 hover:border-gold-300 hover:shadow-premium transition-all text-sm"
                  >
                    <svg className="w-3 h-3 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {d}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <EmergencyCTA district={city.name} phone={city.phone} />
        <ContactForm />
        <FAQ />
      </>
    );
  }

  if (district) {
    return (
      <>
        <LocalBusinessSchema citySlug={citySlug} />
        <BreadcrumbSchema
          items={[
            { name: 'Startseite', url: baseUrl },
            { name: city.name, url: `${baseUrl}/${city.slug}` },
            { name: district, url: `${baseUrl}/${city.slug}/${slug}` },
          ]}
        />
        <HeroSection district={district} phone={city.phone} citySlug={citySlug} />

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Klempner in {district} ({city.name}) – Ihr Notdienst vor Ort
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                Sie wohnen in {district} und brauchen Rohrreinigung oder Verstopfungsbeseitigung? Wir sind für Sie da –
                schnell, zuverlässig und mit kurzer Anfahrt. Als lokaler Betrieb kennen wir
                {district} und die umliegenden Stadtteile in {city.name} bestens.
              </p>
              <ul className="text-gray-600 space-y-2 mb-4">
                <li>✓ Rohrreinigung</li>
                <li>✓ Verstopfungsbeseitigung</li>
                <li>✓ Abflussreinigung</li>
                <li>✓ 24/7 Notdienst</li>
                <li>✓ Transparente Festpreise</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                Rufen Sie uns jetzt an – wir sind in kürzester Zeit bei Ihnen in {district},
                {city.name}.
              </p>
            </div>
          </div>
        </section>

        <EmergencyCTA district={district} phone={city.phone} />
        <ContactForm />
        <FAQ />
      </>
    );
  }

  return <div className="py-20 text-center text-gray-500">Seite nicht gefunden.</div>;
}
