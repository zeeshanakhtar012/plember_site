import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import ContactForm from '@/components/ContactForm';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('Kontakt'),
    description: `Kontakt zum ${config.name} Notdienst. 24/7 erreichbar.`,
  };
}

export default function KontaktPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Kontakt', url: `https://${config.domain}/kontakt` },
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
