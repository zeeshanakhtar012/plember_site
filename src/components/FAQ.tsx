'use client';
import { useState } from 'react';
import { FAQS } from '@/data/site';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="section-title">FAQ</p>
          <h2 className="section-heading">
            Häufige Fragen an Ihren Klempner
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Antworten auf die wichtigsten Fragen rund um unseren Klempner Notdienst in Hamburg.
          </p>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-premium transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-navy-900 pr-4">{faq.question}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${openIndex === index ? 'bg-gold-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <svg
                    className={`w-4 h-4 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 border-t border-gray-50">
                  <p className="text-gray-500 text-sm leading-relaxed mt-4">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
