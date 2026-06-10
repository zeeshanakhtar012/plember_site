import type { Metadata } from 'next';
import { getMetaTitle } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';
import { getSiteConfig } from '@/data/site';

export async function generateMetadata(): Promise<Metadata> {
  const config = getSiteConfig();
  return {
    title: getMetaTitle('Datenschutzrichtlinie'),
  };
}

export default function DatenschutzPage() {
  const config = getSiteConfig();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Startseite', url: `https://${config.domain}` },
          { name: 'Datenschutz', url: `https://${config.domain}/datenschutz` },
        ]}
      />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Datenschutzrichtlinie</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-gray">
          <h2>1. Datenschutz auf einen Blick</h2>
          <h3>Allgemeine Hinweise</h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
            passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
            persönlich identifiziert werden können.
          </p>

          <h3>Datenerfassung auf dieser Website</h3>
          <p>
            <strong>Wer ist verantwortlich für die Datenerfassung?</strong><br />
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten
            können Sie dem Impressum dieser Website entnehmen.
          </p>
          <p>
            <strong>Wie erfassen wir Ihre Daten?</strong><br />
            Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich
            z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
          </p>

          <h2>2. Allgemeine Hinweise und Pflichtinformationen</h2>
          <h3>Datenschutz</h3>
          <p>
            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln
            Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften
            sowie dieser Datenschutzerklärung.
          </p>

          <h2>3. Datenerfassung auf dieser Website</h2>
          <h3>Kontaktformular</h3>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
            Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der
            Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht
            ohne Ihre Einwilligung weiter.
          </p>
        </div>
      </section>
    </>
  );
}
