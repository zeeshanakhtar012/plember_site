import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import WhyChooseUs from '@/components/WhyChooseUs';

export const metadata: Metadata = {
  title: getMetaTitle('Über uns'),
  description: 'Klempner Hamburg 24/7 – Ihr zuverlässiger Klempner Notdienst in Hamburg. Erfahren Sie mehr über unser Team.',
};

export default function UeberUnsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: 'https://ruhrpottfix.de' },
          { name: 'Über uns', url: 'https://ruhrpottfix.de/ueber-uns' },
        ]}
      />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Über Klempner Hamburg 24/7</h1>
          <p className="text-gray-600 text-lg">
            Ihr zuverlässiger Partner für Klempnerarbeiten, Rohrreinigung und Notdienst in Hamburg.
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-gray">
          <p>
            Als lokaler Klempnerbetrieb in Hamburg sind wir rund um die Uhr für Sie da. Unser Team besteht aus
            erfahrenen Fachkräften, die sich auf Rohrreinigung, Abflussverstopfung, Rohrbruchreparatur und
            sanitäre Notfälle spezialisiert haben.
          </p>
          <p>
            Wir legen großen Wert auf transparente Preise, schnelle Reaktionszeiten und saubere Arbeit. 
            Jeder Einsatz wird vorab mit Ihnen besprochen – keine versteckten Kosten, keine bösen Überraschungen.
          </p>
          <p>
            Ob Privathaushalt, Gewerbebetrieb oder Hausverwaltung: Wir sind der richtige Ansprechpartner für
            alle Klempnerarbeiten in Hamburg und Umgebung.
          </p>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
