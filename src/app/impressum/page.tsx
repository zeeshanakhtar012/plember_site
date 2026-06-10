import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('Impressum'),
  };
}

export default function ImpressumPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Impressum', url: `https://${config.domain}/impressum` },
        ]}
      />
      <section className="bg-navy-900 py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Impressum</h1>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 prose prose-gray max-w-none">
          <h2 className="text-navy-900">Angaben gemäß § 5 TMG</h2>
          <p>
            Klempner 24/7 GmbH<br />
            Mönckebergstraße 10<br />
            20095 Hamburg
          </p>

          <h2 className="text-navy-900">Kontakt</h2>
          <p>
            Telefon: 040 12345678<br />
            E-Mail: info@klempner-247.de
          </p>

          <h2 className="text-navy-900">Vertreten durch</h2>
          <p>Geschäftsführer: [Name]</p>

          <h2 className="text-navy-900">Handelsregister</h2>
          <p>Handelsregister Hamburg, HRB [Nummer]</p>

          <h2 className="text-navy-900">Umsatzsteuer-ID</h2>
          <p>USt-IdNr.: DE [Nummer]</p>

          <h2 className="text-navy-900">Haftungsausschluss</h2>
          <p>
            Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.
            Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
          </p>

          <h2 className="text-navy-900">Urheberrecht</h2>
          <p>
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
            deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet.
          </p>
        </div>
      </section>
    </>
  );
}
