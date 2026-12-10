import { ShieldCheck } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { getTestimonials } from '../data/fullAgencyData';
import { SmartImage } from './SmartImage';

export function TrustSection() {
  const { language } = useAgency();
  const testimonials = getTestimonials(language);

  const clientLogos =
    language === 'hi'
      ? [
          {
            id: 'yash-cloth',
            name: 'Yash Cloth House',
            sector: 'रिटेल एवं वेडिंग शोरूम · काशीपुर',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#0B1F44" />
                <path
                  d="M10 10L18 20L26 10M18 20V27"
                  stroke="#93C5FD"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            ),
          },
          {
            id: 'devidass-bakers',
            name: 'Devidass Bakers',
            sector: 'बेकरी एवं कन्फेक्शनरी · काशीपुर',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#1E3A8A" />
                <path
                  d="M11 24H25M12 20C12 15.5 14.7 12 18 12C21.3 12 24 15.5 24 20H12Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            ),
          },
          {
            id: 'kumaon-dental',
            name: 'Kumaon Dental Care',
            sector: 'हेल्थकेयर एवं क्लीनिक · उत्तराखंड',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#1D4ED8" />
                <path
                  d="M18 10V26M10 18H26"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            ),
          },
        ]
      : [
          {
            id: 'yash-cloth',
            name: 'Yash Cloth House',
            sector: 'Retail & Wedding Showroom · Kashipur',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#0B1F44" />
                <path
                  d="M10 10L18 20L26 10M18 20V27"
                  stroke="#93C5FD"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            ),
          },
          {
            id: 'devidass-bakers',
            name: 'Devidass Bakers',
            sector: 'Bakery & Confectionery · Kashipur',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#1E3A8A" />
                <path
                  d="M11 24H25M12 20C12 15.5 14.7 12 18 12C21.3 12 24 15.5 24 20H12Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            ),
          },
          {
            id: 'kumaon-dental',
            name: 'Kumaon Dental Care',
            sector: 'Healthcare & Clinic · Uttarakhand',
            mark: (
              <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#1D4ED8" />
                <path
                  d="M18 10V26M10 18H26"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            ),
          },
        ];

  return (
    <section
      aria-label={language === 'hi' ? 'विश्वास और क्लाइंट परिणाम' : 'Trust & Client Proof'}
      className="py-14 lg:py-16 hero-3d-mesh border-y border-indigo-200/70 dark:border-violet-500/25 transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Client Logos Strip */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold multicolor-text inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'काशीपुर व उत्तराखंड के प्रमुख व्यवसायों का भरोसा'
                  : 'Trusted by Growing Local & Regional Businesses'}
              </span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'hi'
                ? 'सत्यापित स्थानीय ब्रांड पार्टनर्स'
                : 'Verified Brand Partners · Measurable Monthly Leads'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {clientLogos.map((logo, idx) => {
              const topAccent = ['border-t-cyan-500', 'border-t-violet-500', 'border-t-pink-500'][idx % 3];
              return (
                <div
                  key={logo.id}
                  className={`flex items-center gap-3.5 px-4 py-3.5 surface-3d-gradient border border-indigo-200/70 dark:border-violet-500/30 border-t-4 ${topAccent} rounded-card card-3d`}
                >
                  {logo.mark}
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#0B1F44] dark:text-white truncate">
                      {logo.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                      {logo.sector}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified Testimonials Grid */}
        <div className="pt-2 border-t border-indigo-200/70 dark:border-violet-500/25">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pt-6">
            <div>
              <p className="text-xs font-semibold multicolor-text inline-block">
                {language === 'hi' ? 'सत्यापित क्लाइंट परिणाम' : 'Verified Client Outcomes'}
              </p>
              <h2
                className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F44] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {language === 'hi'
                  ? 'हमारे क्लाइंट्स के वास्तविक अनुभव और परिणाम'
                  : 'Real Lead Growth Reported by Business Owners'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => {
              const initials = item.author
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')
                .toUpperCase();
              const topBorders = ['border-t-cyan-500', 'border-t-violet-500', 'border-t-pink-500'][idx % 3];
              return (
                <article
                  key={item.id}
                  className={`surface-3d-gradient border border-indigo-200/70 dark:border-violet-500/30 border-t-4 ${topBorders} rounded-card p-6 flex flex-col justify-between gap-5 card-3d`}
                >
                  <div className="space-y-3">
                    <p className="font-mono tabular-nums text-xs font-bold multicolor-text inline-block">
                      {item.metric}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-indigo-200/70 dark:border-violet-500/25 flex items-center gap-3.5">
                    {item.avatar ? (
                      <div className="w-12 h-12 rounded-control overflow-hidden border border-cyan-400/50 bg-slate-100 dark:bg-[#0B1F44] shrink-0">
                        <SmartImage
                          src={item.avatar}
                          alt={`${item.author} — ${item.company}`}
                          fallbackTitle={item.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-control bg-gradient-to-br from-cyan-600 via-blue-600 to-violet-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-md"
                      >
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#0B1F44] dark:text-white truncate">
                        {item.author}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                        {item.role} · {item.company}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
