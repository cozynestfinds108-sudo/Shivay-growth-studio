import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { X, ArrowUpRight, Phone, MessageSquare, Check, Sparkles, Upload } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
  SERVICE_DEMO_CATEGORIES,
  buildWhatsAppHref,
  getServices,
  getTranslations,
} from '../data/fullAgencyData';
import { ProjectCaseStudy } from '../types';

/* ------------------------------------------------------------------ */
/* Shared modal accessibility hook                                     */
/* - Escape to close                                                   */
/* - Body scroll lock                                                  */
/* - Initial focus inside panel                                        */
/* - Focus trap on Tab/Shift+Tab                                       */
/* - Focus restoration on close                                        */
/* ------------------------------------------------------------------ */
function useModalA11y(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const FOCUSABLE =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !panelRef.current.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);

    const t = window.setTimeout(() => {
      if (!panelRef.current) return;
      const first = panelRef.current.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
  }, [open, onClose]);

  return panelRef;
}

/* ------------------------------------------------------------------ */
/* Free Audit Modal                                                    */
/* ------------------------------------------------------------------ */
export function FreeAuditModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [priority, setPriority] = useState<'social' | 'ads' | 'seo' | 'content'>('social');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const panelRef = useModalA11y(open, onClose);

  // Reset form whenever the modal is (re)opened
  useEffect(() => {
    if (!open) return;
    setName('');
    setPhone('');
    setBusinessType('');
    setPriority('social');
    setError(null);
    setSubmitted(false);
  }, [open]);

  if (!open) return null;

  const pillars =
    language === 'hi'
      ? [
          {
            index: '01',
            title: 'दैनिक सोशल मीडिया व रील्स ऑडिट',
            detail: 'प्रोफाइल बायो, रील्स हुक्स व रोज़ाना पोस्टिंग कैलेंडर जांच।',
          },
          {
            index: '02',
            title: 'Google व Meta परफॉर्मेंस एड्स समीक्षा',
            detail: 'लोकल टारगेटिंग, कॉस्ट-पर-लीड व WhatsApp लीड फ़नल जांच।',
          },
          {
            index: '03',
            title: 'लोकल SEO व Google Maps रैंकिंग जांच',
            detail: '“Near Me” कीवर्ड्स, कैटेगरी और रिव्यू स्कोर सुधार।',
          },
          {
            index: '04',
            title: '15-मिनट कस्टम ग्रोथ रोडमैप',
            detail: 'अगले 30 दिनों में 3x लीड्स बढ़ाने का स्पष्ट एक्शन प्लान।',
          },
        ]
      : [
          {
            index: '01',
            title: 'Daily Social Media & Reels Audit',
            detail: 'Profile funnel, daily content cadence, and Reels hook retention review.',
          },
          {
            index: '02',
            title: 'Performance Ads (Google & Meta) Check',
            detail: 'Geo-targeting efficiency, CPL reduction, and Click-to-WhatsApp routing.',
          },
          {
            index: '03',
            title: 'Local SEO & Google Maps Rank Check',
            detail: 'Categories, local buyer keywords, and 5-star review velocity.',
          },
          {
            index: '04',
            title: '15-Min Custom Strategy Roadmap',
            detail: 'Actionable 30-day blueprint tailored to triple qualified inquiries.',
          },
        ];

  const priorityOptions =
    language === 'hi'
      ? [
          { id: 'social' as const, label: 'दैनिक सोशल मीडिया (₹1,999/माह से)' },
          { id: 'ads' as const, label: 'Google व Meta एड्स (₹2,499/माह से)' },
          { id: 'seo' as const, label: 'लोकल SEO व Maps (₹1,499 से)' },
          { id: 'content' as const, label: 'दैनिक कंटेंट व रील्स (₹999 से)' },
        ]
      : [
          { id: 'social' as const, label: 'Daily Social Media (From ₹1,999/mo)' },
          { id: 'ads' as const, label: 'Google & Meta Ads (From ₹2,499/mo)' },
          { id: 'seo' as const, label: 'Local SEO & Maps (From ₹1,499)' },
          { id: 'content' as const, label: 'Daily Content Creation (From ₹999)' },
        ];

  const selectedLabel = priorityOptions.find((p) => p.id === priority)?.label ?? '';

  const waMsg =
    language === 'hi'
      ? `फ्री 15-मिनट स्ट्रेटेजी कॉल व ऑडिट अनुरोध — Shivay Growth Studio:\nनाम: ${name.trim() || '—'}\nफ़ोन: ${phone.trim() || '—'}\nबिज़नेस प्रकार: ${businessType.trim() || '—'}\nप्राथमिकता: ${selectedLabel}`
      : `Free 15-Min Strategy Call & Audit Request — Shivay Growth Studio:\nName: ${name.trim() || '—'}\nPhone: ${phone.trim() || '—'}\nBusiness Type: ${businessType.trim() || '—'}\nPriority: ${selectedLabel}`;

  const handleAuditSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10 || !businessType.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया आपका नाम, 10-अंकीय फ़ोन नंबर और बिज़नेस का प्रकार भरें।'
          : 'Please enter your Name, a valid 10-digit Phone Number, and your Business Type.'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/75 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden panel-3d-glass text-[#0B1F44] dark:text-[#F8FAFC] border rounded-card ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/45'
            : 'border-indigo-200/80 dark:border-violet-500/35'
        }`}
      >
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-8">
          <div
            className={`flex items-start justify-between gap-4 pb-5 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <div>
              <p className="text-xs font-semibold multicolor-text inline-block">
                {language === 'hi' ? 'निःशुल्क 15-मिनट डिजिटल ऑडिट' : 'Free 15-Min Diagnostic & Strategy Session'}
              </p>
              <h2 id="audit-title" className="mt-1 font-display text-2xl font-bold">
                {language === 'hi'
                  ? 'फ्री स्ट्रेटेजी कॉल व ग्रोथ ऑडिट'
                  : 'Book Your Free 15-Min Audit'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer shrink-0 ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/40'
                  : 'border-indigo-200/70 dark:border-violet-500/30'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 p-5 rounded-card tile-3d-inset border border-emerald-500/40 space-y-4">
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'आपकी फ्री स्ट्रेटेजी कॉल का विवरण तैयार है!'
                    : 'Your Free Strategy Call Brief Is Ready!'}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'hi'
                  ? `${name} (${businessType}) — तुरंत स्लॉट कन्फर्म करने के लिए नीचे क्लिक करके WhatsApp पर भेजें।`
                  : `${name} (${businessType}) — tap below to send your audit request straight to our Kashipur team on WhatsApp for immediate scheduling.`}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppHref(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{language === 'hi' ? 'WhatsApp पर कन्फर्म करें' : 'Confirm on WhatsApp'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[46px] px-4 py-2.5 text-xs font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
                >
                  {language === 'hi' ? 'विवरण बदलें' : 'Edit Details'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAuditSubmit} noValidate className="mt-5 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="audit-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {language === 'hi' ? 'आपका नाम *' : 'Name *'}
                  </label>
                    <input
                    id="audit-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'hi' ? 'उदा. अनुज विश्नोई' : 'e.g. Rajesh Agarwal'}
                    className="w-full min-h-[46px] px-3.5 py-2 text-base sm:text-sm input-3d rounded-control"
                  />
                </div>
                <div>
                  <label
                    htmlFor="audit-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {language === 'hi' ? 'फ़ोन नंबर *' : 'Phone *'}
                  </label>
                  <input
                    id="audit-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full min-h-[46px] px-3.5 py-2 text-base sm:text-sm font-mono input-3d rounded-control"
                  />
                </div>
                <div>
                  <label
                    htmlFor="audit-business"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                  >
                    {language === 'hi' ? 'बिज़नेस का प्रकार *' : 'Business Type *'}
                  </label>
                  <input
                    id="audit-business"
                    type="text"
                    required
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    placeholder={language === 'hi' ? 'उदा. शोरूम, बेकरी, क्लीनिक' : 'e.g. Retail Store, Clinic, Bakery'}
                    className="w-full min-h-[46px] px-3.5 py-2 text-base sm:text-sm input-3d rounded-control"
                  />
                </div>
              </div>

              <div>
                <p id="audit-priority-label" className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'hi' ? 'आपकी मुख्य आवश्यकता चुनें:' : 'Select your top growth priority:'}
                </p>
                <div
                  role="radiogroup"
                  aria-labelledby="audit-priority-label"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {priorityOptions.map((opt) => {
                    const checked = priority === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() => setPriority(opt.id)}
                        className={`min-h-[44px] px-3.5 py-2.5 text-left text-xs font-medium rounded-control border btn-3d cursor-pointer ${
                          checked
                            ? 'multicolor-btn border-transparent font-semibold'
                            : isSaffron
                              ? 'surface-3d-gradient border-orange-200/80 dark:border-emerald-700/40 hover:border-orange-500'
                              : 'surface-3d-gradient border-indigo-200/70 dark:border-violet-500/25 hover:border-cyan-500'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pillars.map((p, idx) => {
                  const pTop = (isSaffron
                    ? ['border-t-orange-500', 'border-t-emerald-600', 'border-t-amber-500', 'border-t-green-600']
                    : ['border-t-cyan-500', 'border-t-violet-500', 'border-t-pink-500', 'border-t-amber-500'])[idx % 4];
                  return (
                    <div
                      key={p.index}
                      className={`p-3.5 rounded-control tile-3d-inset border border-t-4 ${
                        isSaffron
                          ? 'border-orange-200/80 dark:border-emerald-700/40'
                          : 'border-indigo-200/70 dark:border-violet-500/25'
                      } ${pTop}`}
                    >
                      <span className="badge-3d px-2 py-0.5 rounded-control text-xs font-mono font-bold multicolor-text inline-block">{p.index}</span>
                      <p className="mt-1.5 text-sm font-semibold">{p.title}</p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{p.detail}</p>
                    </div>
                  );
                })}
              </div>

              {error && (
                <p
                  id="audit-error"
                  role="alert"
                  aria-live="polite"
                  className="text-xs font-semibold text-rose-600 dark:text-rose-400"
                >
                  {error}
                </p>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-[#1E3A5F] flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  {language === 'hi'
                    ? '15-मिनट का स्पष्ट ग्रोथ रोडमैप बिना किसी बाध्यता के।'
                    : 'Clear 15-minute growth roadmap with zero obligation.'}
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap cursor-pointer"
                >
                  <span>{language === 'hi' ? 'फ्री स्ट्रेटेजी कॉल पाएं' : 'Get Free Strategy Call'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Live Advisor Modal                                                  */
/* ------------------------------------------------------------------ */
const CALLBACK_SLOTS = ['10:00 AM – 1:00 PM IST', '1:00 PM – 4:00 PM IST', '4:00 PM – 6:30 PM IST'] as const;
const DEFAULT_CALLBACK_SLOT = CALLBACK_SLOTS[0];

export function LiveAdvisorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const t = getTranslations(language);
  const services = getServices(language);

  const [tab, setTab] = useState<'callback' | 'connect'>('callback');
  const [topic, setTopic] = useState(t.liveAdvisor.generalTopic);
  const [note, setNote] = useState('');
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbBusinessType, setCbBusinessType] = useState('');
  const [cbSlot, setCbSlot] = useState<string>(DEFAULT_CALLBACK_SLOT);
  const [cbError, setCbError] = useState<string | null>(null);
  const [cbSent, setCbSent] = useState(false);

  const panelRef = useModalA11y(open, onClose);

  // Reset state whenever the modal is (re)opened
  useEffect(() => {
    if (!open) return;
    setTab('callback');
    setTopic(t.liveAdvisor.generalTopic);
    setNote('');
    setCbName('');
    setCbPhone('');
    setCbBusinessType('');
    setCbSlot(DEFAULT_CALLBACK_SLOT);
    setCbError(null);
    setCbSent(false);
    // Intentionally not depending on `t.liveAdvisor.generalTopic` so a live
    // language toggle does not wipe in-progress input.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const waConnectMsg =
    language === 'hi'
      ? `नमस्ते ${AGENCY_INFO.contactPerson} जी,\nमैं "${topic}" सेवा के बारे में लाइव चर्चा करना चाहता/चाहती हूँ।\n${note.trim() ? `विवरण: ${note.trim()}` : ''}`
      : `Hello ${AGENCY_INFO.contactPerson},\nI would like to discuss "${topic}".\n${note.trim() ? `Note: ${note.trim()}` : ''}`;

  const cbWaMsg =
    language === 'hi'
      ? `फ्री स्ट्रेटेजी कॉल अनुरोध — Shivay Growth Studio:\nनाम: ${cbName.trim()}\nफ़ोन: ${cbPhone.trim()}\nबिज़नेस प्रकार: ${cbBusinessType.trim()}\nपसंदीदा समय: ${cbSlot}\nविषय: ${topic}`
      : `Free Strategy Call Request — Shivay Growth Studio:\nName: ${cbName.trim()}\nPhone: ${cbPhone.trim()}\nBusiness Type: ${cbBusinessType.trim()}\nPreferred Time: ${cbSlot}\nTopic: ${topic}`;

  const handleCbSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = cbPhone.replace(/\D/g, '');
    if (!cbName.trim() || digits.length < 10 || !cbBusinessType.trim()) {
      setCbError(
        language === 'hi'
          ? 'कृपया आपका नाम, सही 10-अंकीय फ़ोन नंबर और बिज़नेस प्रकार दर्ज करें।'
          : 'Please enter your Name, a valid 10-digit Phone Number, and your Business Type.'
      );
      return;
    }
    setCbError(null);
    setCbSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="advisor-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/75 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto overflow-x-hidden panel-3d-glass text-[#0B1F44] dark:text-[#F8FAFC] border rounded-card ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/45'
            : 'border-indigo-200/80 dark:border-violet-500/35'
        }`}
      >
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-6">
          <div
            className={`flex items-start justify-between gap-4 pb-4 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <div>
              <h2 id="advisor-title" className="font-display text-xl font-bold">
                {t.liveAdvisor.modalTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold multicolor-text inline-block">
                {t.liveAdvisor.advisorName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-300">{t.liveAdvisor.officeHours}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer shrink-0 ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/40'
                  : 'border-indigo-200/70 dark:border-violet-500/30'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Contact mode"
            className={`mt-4 track-3d grid grid-cols-2 gap-1.5 p-1.5 border rounded-control ${
              isSaffron
                ? 'border-orange-200/70 dark:border-emerald-700/35'
                : 'border-indigo-200/60 dark:border-violet-500/25'
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'callback'}
              aria-controls="advisor-callback-panel"
              onClick={() => setTab('callback')}
              className={`min-h-[44px] py-2 text-xs font-semibold rounded-control cursor-pointer ${
                tab === 'callback' ? 'multicolor-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {language === 'hi' ? 'स्ट्रेटेजी कॉल फॉर्म' : 'Strategy Call Form'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'connect'}
              aria-controls="advisor-connect-panel"
              onClick={() => setTab('connect')}
              className={`min-h-[44px] py-2 text-xs font-semibold rounded-control cursor-pointer ${
                tab === 'connect' ? 'multicolor-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.liveAdvisor.tabConnect}
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="advisor-topic"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1"
              >
                {t.liveAdvisor.topicLabel}
              </label>
              <select
                id="advisor-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
              >
                <option value={t.liveAdvisor.generalTopic}>{t.liveAdvisor.generalTopic}</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.index}. {s.title}
                  </option>
                ))}
              </select>
            </div>

            {tab === 'connect' ? (
              <div id="advisor-connect-panel" role="tabpanel">
                <div>
                  <label
                    htmlFor="advisor-note"
                    className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1"
                  >
                    {t.liveAdvisor.noteLabel}
                  </label>
                  <textarea
                    id="advisor-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.liveAdvisor.notePlaceholder}
                    className="w-full px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                  />
                </div>

                <div className="space-y-2.5 pt-3">
                  <a
                    href={buildWhatsAppHref(waConnectMsg, AGENCY_INFO.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-control multicolor-btn"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.liveAdvisor.waBusinessCta}</span>
                  </a>
                  <a
                    href={buildWhatsAppHref(waConnectMsg, AGENCY_INFO.whatsappSecondaryNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-control btn-3d"
                  >
                    <span>
                      {t.liveAdvisor.waDirectCta} ({AGENCY_INFO.whatsappSecondaryDisplay})
                    </span>
                  </a>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                    <a
                      href={AGENCY_INFO.phoneHref}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-slate-300 dark:border-[#1E3A5F] rounded-control font-mono tabular-nums text-[#0B1F44] dark:text-blue-200 btn-3d"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-blue-400" />
                      <span>{AGENCY_INFO.whatsappBusinessDisplay}</span>
                    </a>
                    <a
                      href={AGENCY_INFO.secondaryPhoneHref}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-slate-300 dark:border-[#1E3A5F] rounded-control font-mono tabular-nums text-[#0B1F44] dark:text-blue-200 btn-3d"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-blue-400" />
                      <span>{AGENCY_INFO.whatsappSecondaryDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div id="advisor-callback-panel" role="tabpanel">
                {cbSent ? (
                  <div className="p-4 rounded-control tile-3d-inset border border-emerald-500/40 space-y-3">
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <Check className="w-4 h-4" />
                      <span>{t.liveAdvisor.callbackSuccessTitle}</span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {t.liveAdvisor.callbackSuccessBody}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href={buildWhatsAppHref(cbWaMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold rounded-control multicolor-btn"
                      >
                        <span>{t.liveAdvisor.sendOnWaBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setCbSent(false)}
                        className="min-h-[44px] py-2.5 px-3 text-xs font-medium border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
                      >
                        {t.liveAdvisor.anotherCallbackBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleCbSubmit} noValidate className="space-y-3">
                    <div>
                      <label htmlFor="advisor-name" className="block text-xs font-semibold mb-1">
                        {language === 'hi' ? 'आपका नाम *' : 'Name *'}
                      </label>
                      <input
                        id="advisor-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={cbName}
                        onChange={(e) => setCbName(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. यश विश्नोई' : 'e.g. Yash Vishnoi'}
                        className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="advisor-phone" className="block text-xs font-semibold mb-1">
                        {language === 'hi' ? 'फ़ोन नंबर *' : 'Phone *'}
                      </label>
                      <input
                        id="advisor-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        value={cbPhone}
                        onChange={(e) => setCbPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm font-mono input-3d rounded-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="advisor-business" className="block text-xs font-semibold mb-1">
                        {language === 'hi' ? 'बिज़नेस का प्रकार *' : 'Business Type *'}
                      </label>
                      <input
                        id="advisor-business"
                        type="text"
                        required
                        value={cbBusinessType}
                        onChange={(e) => setCbBusinessType(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. शोरूम, बेकरी, क्लीनिक' : 'e.g. Cloth Showroom, Clinic, Bakery'}
                        className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="advisor-slot" className="block text-xs font-semibold mb-1">
                        {t.liveAdvisor.callbackSlotLabel}
                      </label>
                      <select
                        id="advisor-slot"
                        value={cbSlot}
                        onChange={(e) => setCbSlot(e.target.value)}
                        className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                      >
                        {CALLBACK_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    {cbError && (
                      <p role="alert" aria-live="polite" className="text-xs font-semibold text-rose-500">
                        {cbError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full min-h-[48px] py-2.5 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                    >
                      {language === 'hi' ? 'फ्री स्ट्रेटेजी कॉल पाएं' : 'Get Free Strategy Call'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Add / Edit Demo Work Modal                                          */
/* ------------------------------------------------------------------ */
export function AddDemoWorkModal({
  open,
  editingProject,
  initialCategory,
  onClose,
}: {
  open: boolean;
  editingProject: ProjectCaseStudy | null;
  initialCategory?: string;
  onClose: () => void;
}) {
  const { language, addCustomDemo, updateCustomDemo, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState(SERVICE_DEMO_CATEGORIES[0].id);
  const [metricValue, setMetricValue] = useState('+120%');
  const [metricLabel, setMetricLabel] = useState('Qualified Inquiries');
  const [liveUrl, setLiveUrl] = useState('');
  const [image, setImage] = useState(AGENCY_MEDIA.portfolioEcommerce);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState<string | null>(null);

  const panelRef = useModalA11y(open, onClose);

  // Reinitialize when the modal opens OR the edit-target / category changes.
  // Deliberately NOT keyed on `language`, so toggling language mid-edit
  // does not wipe the user's in-progress work.
  useEffect(() => {
    if (!open) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setClient(editingProject.client);
      setCategory(editingProject.category);
      setMetricValue(editingProject.metricValue);
      setMetricLabel(editingProject.metricLabel);
      setLiveUrl(editingProject.liveUrl || '');
      setImage(editingProject.image || AGENCY_MEDIA.portfolioEcommerce);
      setSummary(editingProject.summary);
    } else {
      setTitle('');
      setClient('');
      setCategory(initialCategory || SERVICE_DEMO_CATEGORIES[0].id);
      setMetricValue('+120%');
      setMetricLabel(language === 'hi' ? 'ग्राहक पूछताछ' : 'Qualified Inquiries');
      setLiveUrl('');
      setImage(AGENCY_MEDIA.portfolioEcommerce);
      setSummary('');
    }
    setError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editingProject?.id, initialCategory]);

  if (!open) return null;

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setError(
        language === 'hi'
          ? 'कृपया 1.5 MB से छोटी इमेज अपलोड करें या नीचे इमेज लिंक डालें।'
          : 'Please upload an image under 1.5 MB or paste an image URL below.'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !client.trim() || !summary.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया शीर्षक, क्लाइंट नाम और संक्षिप्त विवरण भरें।'
          : 'Please enter a project title, client name, and summary.'
      );
      return;
    }

    const cleanLiveUrl = liveUrl.trim();
    const payload: ProjectCaseStudy = {
      id: editingProject?.id || `custom-demo-${Date.now()}`,
      title: title.trim(),
      client: client.trim(),
      industry: category,
      category,
      metricValue: metricValue.trim() || 'Live Demo',
      metricLabel: metricLabel.trim() || 'Business Outcome',
      timeframe: language === 'hi' ? 'कस्टम डेमो' : 'Custom Demo',
      image: image.trim() || AGENCY_MEDIA.portfolioEcommerce,
      imageAlt: `${title.trim()} preview`,
      summary: summary.trim(),
      challenge:
        language === 'hi'
          ? 'मैनुअल पूछताछ और धीमी डिजिटल उपस्थिति के कारण लीड लॉस।'
          : 'Slow manual intake and fragmented digital discovery.',
      solution:
        language === 'hi'
          ? 'Shivay Growth Studio द्वारा कस्टम डिजिटल वर्कफ़्लो और लीड कैप्चर लागू किया गया।'
          : 'Implemented custom conversion funnel and WhatsApp automation by Shivay Growth Studio.',
      deliverables: [
        language === 'hi' ? 'मोबाइल-फर्स्ट वेबसाइट / ऑटोमेशन' : 'Mobile-first Web & Lead Funnel',
        language === 'hi' ? 'WhatsApp बिजनेस इंटीग्रेशन' : 'WhatsApp Business Integration',
      ],
      recommendedServiceId: 'performance-marketing',
      liveUrl: cleanLiveUrl ? cleanLiveUrl : undefined,
      isCustomDemo: true,
    };

    if (editingProject) {
      updateCustomDemo(payload);
    } else {
      addCustomDemo(payload);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-demo-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/75 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto overflow-x-hidden panel-3d-glass text-[#0B1F44] dark:text-[#F8FAFC] border rounded-card ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/45'
            : 'border-indigo-200/80 dark:border-violet-500/35'
        }`}
      >
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-6">
          <div
            className={`flex items-center justify-between pb-4 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <h2 id="add-demo-title" className="font-display text-xl font-bold flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${isSaffron ? 'text-orange-600 dark:text-emerald-400' : 'text-cyan-600 dark:text-cyan-400'}`} />
              <span className="multicolor-text">
                {editingProject
                  ? language === 'hi'
                    ? 'डेमो वर्क एडिट करें'
                    : 'Edit Demo Work'
                  : language === 'hi'
                    ? 'अपना डेमो वर्क जोड़ें'
                    : 'Add My Demo Work'}
              </span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer shrink-0 ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/40'
                  : 'border-indigo-200/70 dark:border-violet-500/30'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
            <div>
              <label htmlFor="demo-title" className="block text-xs font-semibold mb-1">
                {language === 'hi' ? 'प्रोजेक्ट / डेमो शीर्षक *' : 'Project / Demo Title *'}
              </label>
              <input
                id="demo-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  language === 'hi' ? 'उदा. काशीपुर साड़ी शोरूम WhatsApp स्टोर' : 'e.g. Kashipur Saree Showroom Store'
                }
                className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="demo-client" className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'क्लाइंट / ब्रांड *' : 'Client / Brand *'}
                </label>
                <input
                  id="demo-client"
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                />
              </div>
              <div>
                <label htmlFor="demo-category" className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'सर्विस चुनें' : 'Select Service'}
                </label>
                <select
                  id="demo-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                >
                  {SERVICE_DEMO_CATEGORIES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {language === 'hi' ? svc.labelHi : svc.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="demo-metric-value" className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'मुख्य परिणाम संख्या' : 'Outcome Metric'}
                </label>
                <input
                  id="demo-metric-value"
                  type="text"
                  value={metricValue}
                  onChange={(e) => setMetricValue(e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm font-mono input-3d rounded-control"
                />
              </div>
              <div>
                <label htmlFor="demo-metric-label" className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'परिणाम विवरण' : 'Metric Label'}
                </label>
                <input
                  id="demo-metric-label"
                  type="text"
                  value={metricLabel}
                  onChange={(e) => setMetricLabel(e.target.value)}
                  className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm input-3d rounded-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="demo-live-url" className="block text-xs font-semibold mb-1">
                {language === 'hi' ? 'लाइव डेमो लिंक (वैकल्पिक)' : 'Live Demo URL (Optional)'}
              </label>
              <input
                id="demo-live-url"
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full min-h-[46px] px-3 py-2 text-base sm:text-sm font-mono input-3d rounded-control"
              />
            </div>

            <div
              className={`p-3.5 rounded-control tile-3d-inset border space-y-2.5 ${
                isSaffron
                  ? 'border-orange-200/75 dark:border-emerald-700/35'
                  : 'border-slate-200 dark:border-[#1E3A5F]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="demo-image-file" className="text-xs font-semibold">
                  {language === 'hi' ? 'डेमो इमेज / पोस्टर अपलोड करें (9:16 या फोटो)' : 'Demo Image / Poster (Upload or URL)'}
                </label>
                <label
                  htmlFor="demo-image-file"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold multicolor-btn rounded-control cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'फोटो चुनें' : 'Upload Photo'}</span>
                  <input
                    id="demo-image-file"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 aspect-[9/16] rounded-control overflow-hidden bg-slate-200 dark:bg-[#071224] border border-slate-300 dark:border-[#1E3A5F] shrink-0">
                  <img src={image} alt="Demo preview" className="w-full h-full object-cover" />
                </div>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://... or uploaded image"
                  aria-label={language === 'hi' ? 'इमेज URL' : 'Image URL'}
                  className="flex-1 min-h-[42px] px-3 py-1.5 text-base sm:text-xs font-mono input-3d rounded-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="demo-summary" className="block text-xs font-semibold mb-1">
                {language === 'hi' ? 'संक्षिप्त विवरण *' : 'Summary *'}
              </label>
              <textarea
                id="demo-summary"
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 text-base sm:text-sm input-3d rounded-control"
              />
            </div>

            {error && (
              <p role="alert" aria-live="polite" className="text-xs font-semibold text-rose-500">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 text-xs font-medium border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
              >
                {language === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                {language === 'hi' ? 'सेव करें' : 'Save Demo Work'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
