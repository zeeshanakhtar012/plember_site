import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import Reviews from '@/components/Reviews';

export const metadata: Metadata = {
  title: getMetaTitle('Bewertungen'),
  description: 'Kundenbewertungen für Klempner Hamburg 24/7. Lesen Sie, was unsere Kunden über uns sagen.',
};

export default function BewertungenPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: 'https://ruhrpottfix.de' },
          { name: 'Bewertungen', url: 'https://ruhrpottfix.de/bewertungen' },
        ]}
      />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Kundenbewertungen</h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Über 500 zufriedene Kunden in Hamburg vertrauen auf Klempner Hamburg 24/7.
          </p>
        </div>
      </div>
      <Reviews />
    </>
  );
}
