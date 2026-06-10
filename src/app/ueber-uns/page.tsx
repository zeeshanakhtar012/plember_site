import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import WhyChooseUs from '@/components/WhyChooseUs';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('Über uns'),
    description: `${config.name} – Ihr zuverlässiger Klempner Notdienst. Erfahren Sie mehr über unser Team.`,
  };
}

export default function UeberUnsPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Über uns', url: `https://${config.domain}/ueber-uns` },
        ]}
      />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{config.about.title}</h1>
          <p className="text-gray-600 text-lg">
            {config.about.subtitle}
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-gray">
          {config.about.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
