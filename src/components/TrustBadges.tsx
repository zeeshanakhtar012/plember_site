import { TRUST_BADGES } from '@/data/site';

export default function TrustBadges() {
  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs text-gray-400 uppercase tracking-[0.15em] font-semibold mb-6">
          Zertifiziert & geprüft von
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.name} className="flex items-center gap-3 text-gray-400 hover:text-gray-600 transition-colors">
              <div className="w-10 h-10 bg-gray-50 rounded-full border border-gray-100 flex items-center justify-center">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-500">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
