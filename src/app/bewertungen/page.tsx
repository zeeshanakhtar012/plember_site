import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import Reviews from '@/components/Reviews';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('Bewertungen'),
    description: `Kundenbewertungen für ${config.name}. Lesen Sie, was unsere Kunden über uns sagen.`,
  };
}

export default function BewertungenPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Bewertungen', url: `https://${config.domain}/bewertungen` },
        ]}
      />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Kundenbewertungen</h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Über {config.whyChooseUs.rating.count} zufriedene Kunden vertrauen auf {config.name}.
          </p>
        </div>
      </div>
      <Reviews />
    </>
  );
}
