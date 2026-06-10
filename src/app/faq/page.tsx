import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema, FAQSchema } from '@/components/SchemaMarkup';
import FAQ from '@/components/FAQ';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('FAQ'),
    description: `Häufig gestellte Fragen zum ${config.name} Notdienst.`,
  };
}

export default function FAQPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'FAQ', url: `https://${config.domain}/faq` },
        ]}
      />
      <FAQSchema />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Häufig gestellte Fragen</h1>
          <p className="text-gray-600 text-lg">
            Antworten auf die wichtigsten Fragen rund um unseren {config.header.subtitle}.
          </p>
        </div>
      </div>
      <FAQ />
    </>
  );
}
