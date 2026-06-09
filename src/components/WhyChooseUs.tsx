export default function WhyChooseUs() {
  const reasons = [
    {
      number: '01',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z',
      title: 'Erfahrung & Fachkompetenz',
      text: 'Wir wissen, worauf es im Klempnerhandwerk ankommt. Unsere langjährige Erfahrung sorgt für sichere und schnelle Lösungen – gerade im Notfall.',
    },
    {
      number: '02',
      icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
      title: 'Transparente Festpreise',
      text: 'Keine versteckten Kosten, keine bösen Überraschungen. Sie erhalten vorab eine klare Information über alle Kosten – auch im Notdienst.',
    },
    {
      number: '03',
      icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
      title: 'Lokaler Betrieb aus Hamburg',
      text: 'Als regionaler Klempner sind wir schnell vor Ort und kennen die Gegebenheiten in Hamburg genau. Kurze Wege, persönlicher Service.',
    },
    {
      number: '04',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13l-1.41 1.41L12 13.41l-3.59 3.59L7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z',
      title: '100% Kundenorientierung',
      text: 'Wir hören zu, erklären verständlich und arbeiten lösungsorientiert. Ihr Anliegen steht im Mittelpunkt – nicht schnelle Abfertigung.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-title">Warum wir?</p>
            <h2 className="section-heading mb-6">
              Warum Klempner Hamburg 24/7?
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Wir stehen für Qualität, Transparenz und schnelle Hilfe. Als lokaler Familienbetrieb in Hamburg
              legen wir Wert auf persönlichen Service und handwerkliche Exzellenz.
            </p>
            <div className="space-y-3">
              {reasons.map((reason) => (
                <div key={reason.number} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-navy-900 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d={reason.icon} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-1">{reason.title}</h3>
                    <p className="text-gray-500 text-sm">{reason.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-400/10 to-gold-600/10 rounded-[24px]" />
            <div className="relative bg-white rounded-[24px] p-8 shadow-premium-xl border border-gray-100">
              <div className="text-7xl font-bold text-navy-900 leading-none mb-2">4.9</div>
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-500 mb-6">Durchschnittsbewertung aus über 500 Google Rezensionen</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { stat: '500+', label: 'Zufriedene Kunden' },
                  { stat: '24/7', label: 'Erreichbarkeit' },
                  { stat: '30-60', label: 'Minuten vor Ort' },
                  { stat: '100%', label: 'Transparenz' },
                ].map((item) => (
                  <div key={item.label} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-navy-900">{item.stat}</div>
                    <div className="text-gray-500 text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
