import { getSiteConfig } from '@/data/site';

export default function WhyChooseUs() {
  const config = getSiteConfig();

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-title">{config.whyChooseUs.title}</p>
            <h2 className="section-heading mb-6">
              {config.whyChooseUs.subtitle}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              {config.about.paragraphs[0]}
            </p>
            <div className="space-y-3">
              {config.whyChooseUs.reasons.map((reason) => (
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
              <div className="text-7xl font-bold text-navy-900 leading-none mb-2">{config.whyChooseUs.rating.score}</div>
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-500 mb-6">Durchschnittsbewertung aus {config.whyChooseUs.rating.count} {config.whyChooseUs.rating.label}</p>
              <div className="grid grid-cols-2 gap-4">
                {config.whyChooseUs.stats.map((item) => (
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
