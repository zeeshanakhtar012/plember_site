import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: getMetaTitle('Kontakt'),
  description: 'Kontakt zum Klempner Notdienst in Hamburg. 24/7 erreichbar.',
};

export default function KontaktPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: 'https://ruhrpottfix.de' },
          { name: 'Kontakt', url: 'https://ruhrpottfix.de/kontakt' },
        ]}
      />
      <section className="bg-navy-900 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Kontakt</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Sie erreichen uns 24 Stunden, 7 Tage die Woche. Bei akuten Notfällen rufen Sie uns bitte direkt an.
          </p>
        </div>
      </section>
      <ContactForm />
    </>
  );
}
