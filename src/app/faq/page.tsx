import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema, FAQSchema } from '@/components/SchemaMarkup';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: getMetaTitle('FAQ'),
  description: 'Häufig gestellte Fragen zum Klempner Notdienst in Hamburg.',
};

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: 'https://ruhrpottfix.de' },
          { name: 'FAQ', url: 'https://ruhrpottfix.de/faq' },
        ]}
      />
      <FAQSchema />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Häufig gestellte Fragen</h1>
          <p className="text-gray-600 text-lg">
            Antworten auf die wichtigsten Fragen rund um unseren Klempner Notdienst in Hamburg.
          </p>
        </div>
      </div>
      <FAQ />
    </>
  );
}
