import { useState, type FormEvent } from 'react';
import { ArrowUpRight, MapPin, Phone, Mail, Check } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  buildWhatsAppHref,
  getServices,
  getTranslations,
} from '../data/fullAgencyData';

export function ContactSection({
  id,
  initialServiceId,
}: {
  id?: string;
  initialServiceId?: string;
}) {
  const { language } = useAgency();
  const t = getTranslations(language);
  const services = getServices(language);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [serviceId, setServiceId] = useState(initialServiceId || services[0].id);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const activeService = services.find((s) => s.id === serviceId) || services[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || !business.trim() || !digits) {
      setError(
        language === 'hi'
          ? 'कृपया नाम, फ़ोन नंबर और बिज़नेस का नाम दर्ज करें।'
          : 'Please complete your name, phone number, and business name.'
      );
      return;
    }
    if (digits.length < 10) {
      setError(
        language === 'hi'
          ? 'कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const waMessage =
    language === 'hi'
      ? `नमस्ते Shivay Growth Studio,\nनाम: ${name || 'नया क्लाइंट'}\nफ़ोन: ${phone || '—'}\nबिज़नेस: ${business || '—'}\nसेवा: ${activeService.title}\nविवरण: ${notes || 'परामर्श अनुरोध'}`
      : `Hello Shivay Growth Studio,\nName: ${name || 'New Client'}\nPhone: ${phone || '—'}\nBusiness: ${business || '—'}\nService: ${activeService.title}\nNotes: ${notes || 'Requesting consultation'}`;

  return (
    <section
      id={id}
      className="py-16 lg:py-24 bg-neutral-50 dark:bg-[#111111] border-t border-neutral-200 dark:border-[#262626] transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold multicolor-text inline-block">
              {language === 'hi' ? 'संपर्क करें · काशीपुर स्टूडियो' : 'Contact Us · Kashipur Studio'}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi'
                ? 'अपने बिज़नेस के लिए ग्रोथ प्लान और प्रस्ताव प्राप्त करें'
                : 'Get a Tailored Growth Plan & Proposal'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
              {language === 'hi'
                ? 'नीचे अपना विवरण भरें या सीधे +91 92596 38078 पर कॉल/WhatsApp करें।'
                : 'Share your details below or call/WhatsApp +91 92596 38078 directly for a same-day response.'}
            </p>
          </div>

          <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-emerald-500 rounded-card p-6 space-y-4 card-3d">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-rose-500 shrink-0" />
              <div className="text-sm">
                <p className="font-semibold">{AGENCY_INFO.fullName}</p>
                <p className="text-neutral-600 dark:text-[#B8B8B8]">{AGENCY_INFO.addressLine1}</p>
                <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                  {AGENCY_INFO.addressLine2}
                </p>
                <a
                  href={AGENCY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 min-h-[36px] inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  <span>{language === 'hi' ? 'Google Maps पर खोलें' : 'Open on Google Maps'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-2.5 text-sm">
              <p className="flex items-center gap-2 min-h-[36px]">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={AGENCY_INFO.phoneHref} className="font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                  {AGENCY_INFO.whatsappBusinessDisplay}
                </a>
                <span className="text-xs text-neutral-500">· WhatsApp Business</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
                <a href={AGENCY_INFO.secondaryPhoneHref} className="font-mono tabular-nums font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
                  {AGENCY_INFO.whatsappSecondaryDisplay}
                </a>
                <span className="text-xs text-neutral-500">· Direct</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${AGENCY_INFO.email}`} className="text-amber-700 dark:text-amber-400 hover:underline truncate">
                  {AGENCY_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <svg className="w-4 h-4 text-rose-500 shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <a href={AGENCY_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-rose-600 dark:text-rose-400 hover:underline">
                  {AGENCY_INFO.instagramHandle}
                </a>
                <span className="text-xs text-neutral-500">· Instagram</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <svg className="w-4 h-4 text-red-600 shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <a href={AGENCY_INFO.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 hover:underline">
                  {AGENCY_INFO.youtubeHandle}
                </a>
                <span className="text-xs text-neutral-500">· YouTube</span>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden card-3d">
          <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 space-y-4">
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{language === 'hi' ? 'प्रस्ताव अनुरोध तैयार है' : 'Request Recorded'}</span>
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {language === 'hi'
                    ? 'धन्यवाद! आपकी जानकारी दर्ज हो गई है'
                    : 'Thank You — Your Brief Is Ready'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-[#B8B8B8]">
                  {language === 'hi'
                    ? 'तुरंत प्रतिक्रिया के लिए नीचे दिए गए बटन से अपना विवरण सीधे WhatsApp पर भेजें।'
                    : 'Tap below to send your pre-filled brief straight to Anuj Vishnoi on WhatsApp for an immediate reply.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppHref(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn"
                  >
                    <span>{language === 'hi' ? 'WhatsApp पर भेजें' : 'Send on WhatsApp'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[44px] px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#3A3A3A] rounded-control btn-3d cursor-pointer"
                  >
                    {language === 'hi' ? 'नया अनुरोध' : 'New Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {language === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {language === 'hi' ? 'WhatsApp / फ़ोन नंबर *' : 'WhatsApp / Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm font-mono bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {language === 'hi' ? 'बिज़नेस का नाम और शहर *' : 'Business Name & City *'}
                    </label>
                    <input
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {language === 'hi' ? 'सेवा चुनें' : 'Select Service'}
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-violet-500 rounded-control outline-hidden"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.index}. {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {language === 'hi' ? 'आपका लक्ष्य / विवरण (वैकल्पिक)' : 'Project Goal or Notes (Optional)'}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] py-3 px-5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                  >
                    {t.common.requestConsultation}
                  </button>
                  <a
                    href={buildWhatsAppHref(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 py-3 px-5 text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-control btn-3d"
                  >
                    <span>{language === 'hi' ? 'सीधे WhatsApp भेजें' : 'Direct WhatsApp'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
