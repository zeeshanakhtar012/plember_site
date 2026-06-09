import { REVIEWS } from '@/data/site';

export default function Reviews() {
  const ratings = [5, 4, 3, 2, 1];
  const ratingPercentages = ratings.map((r) => {
    const count = REVIEWS.filter((rev) => rev.rating === r).length;
    return Math.round((count / REVIEWS.length) * 100);
  });

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="section-title">Bewertungen</p>
          <h2 className="section-heading">
            Das sagen unsere Kunden
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Über 500 zufriedene Kunden in Hamburg vertrauen auf uns.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-gray-50 rounded-[24px] p-6 text-center sticky top-24">
              <div className="text-5xl font-bold text-navy-900 mb-2">4.9</div>
              <div className="flex justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-500 text-sm mb-6">520+ Google Bewertungen</p>
              <div className="space-y-2">
                {ratings.map((rating, i) => (
                  <div key={rating} className="flex items-center gap-2 text-sm">
                    <span className="text-gray-400 w-3">{rating}</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-400 rounded-full transition-all duration-500"
                        style={{ width: `${ratingPercentages[i]}%` }}
                      />
                    </div>
                    <span className="text-gray-400 text-xs w-8">{ratingPercentages[i]}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {REVIEWS.map((review, i) => (
              <div key={i} className="card-premium">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy-900 flex items-center justify-center text-white font-bold text-sm">
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-navy-900">{review.name}</div>
                      <div className="text-xs text-gray-400">{review.date}</div>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="text-xs text-green-600 font-medium flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      Verifiziert
                    </span>
                  )}
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-4 h-4 ${star <= review.rating ? 'text-gold-400' : 'text-gray-200'}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
