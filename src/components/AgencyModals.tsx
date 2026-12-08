import { useEffect, useState, type FormEvent } from 'react';
import { X, ArrowUpRight, Phone, MessageSquare, Check, Sparkles } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
  buildWhatsAppHref,
  getServices,
  getTranslations,
} from '../data/fullAgencyData';
import { ProjectCaseStudy } from '../types';

export function FreeAuditModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language } = useAgency();
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Kashipur');
  const [priority, setPriority] = useState<'maps' | 'reels' | 'web' | 'bot'>('maps');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const pillars =
    language === 'hi'
      ? [
          {
            index: '01',
            title: 'वेबसाइट, मोबाइल अनुभव और On-Page SEO जांच',
            detail: 'मोबाइल लोडिंग स्पीड, टाइटल टैग्स और लीड फॉर्म जांच।',
          },
          {
            index: '02',
            title: 'Google Business Account (GBP) और लोकल मैप रैंक',
            detail: 'कैटेगरी, लोकल कीवर्ड्स, फोटो व रिव्यू स्कोर सुधार।',
          },
          {
            index: '03',
            title: 'सोशल मीडिया रील्स, कंटेंट और ब्रांडिंग समीक्षा',
            detail: 'रील्स हुक्स, बायो लीड लिंक और मासिक कंटेंट प्लान।',
          },
          {
            index: '04',
            title: 'WhatsApp Business, ऑटोमेशन और AI ChatBot अवसर',
            detail: 'कैटलॉग, 24/7 FAQ बॉट व ऑटो फॉलो-अप रिपोर्ट।',
          },
        ]
      : [
          {
            index: '01',
            title: 'Website, Mobile UX & On-Page SEO Check',
            detail: 'Mobile speed, metadata tags, and inquiry form conversion review.',
          },
          {
            index: '02',
            title: 'Google Business Profile & Local Map Rank Check',
            detail: 'Categories, local keywords, storefront photos, and review strategy.',
          },
          {
            index: '03',
            title: 'Social Media, Reels Hooks & Content Positioning',
            detail: 'Profile funnel, Reels hook retention, and bio-to-WhatsApp routing.',
          },
          {
            index: '04',
            title: 'WhatsApp Business, Automation & AI ChatBot Readiness',
            detail: 'Catalog structure, instant replies, and 24/7 AI bot workflows.',
          },
        ];

  const priorityOptions =
    language === 'hi'
      ? [
          { id: 'maps' as const, label: 'Google Maps से कॉल्स (₹750 से)' },
          { id: 'reels' as const, label: 'रील्स और विज्ञापन (₹1,999/माह से)' },
          { id: 'web' as const, label: 'वेबसाइट / ई-कॉमर्स (₹3,500 से)' },
          { id: 'bot' as const, label: '24/7 AI ChatBot + ऑटोमेशन (₹2,999 से)' },
        ]
      : [
          { id: 'maps' as const, label: 'Google Maps Calls (From ₹750)' },
          { id: 'reels' as const, label: 'Reels & Local Ads (From ₹1,999/mo)' },
          { id: 'web' as const, label: 'Website / E-Commerce (From ₹3,500)' },
          { id: 'bot' as const, label: '24/7 AI ChatBot + Automation (From ₹2,999)' },
        ];

  const selectedLabel = priorityOptions.find((p) => p.id === priority)?.label ?? '';

  const waMsg =
    language === 'hi'
      ? `नमस्ते Shivay Growth Studio, कृपया मेरे बिज़नेस "${businessName.trim() || 'मेरा व्यवसाय'}" (${city.trim() || 'काशीपुर'}) के लिए फ्री 4-स्तरीय डिजिटल ग्रोथ ऑडिट तैयार करें।\nप्राथमिकता: ${selectedLabel}`
      : `Hello Shivay Growth Studio, please prepare a Free 4-Pillar Digital Growth Audit for "${businessName.trim() || 'My Business'}" (${city.trim() || 'Kashipur'}).\nPriority: ${selectedLabel}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#141416] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#333333] rounded-card shadow-2xl overflow-hidden card-3d">
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <div>
              <p className="text-xs font-semibold multicolor-text inline-block">
                {language === 'hi' ? 'निःशुल्क 4-स्तरीय बिज़नेस जांच' : 'No-Obligation 4-Pillar Diagnostic'}
              </p>
              <h2 id="audit-title" className="mt-1 font-display text-2xl font-bold">
                {language === 'hi'
                  ? 'फ्री डिजिटल ग्रोथ ऑडिट (Complete Audit Brief)'
                  : 'Free Digital Growth Audit'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-200 dark:border-[#333333] bg-neutral-50 dark:bg-[#1C1C22] btn-3d cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3] mb-1">
                  {language === 'hi' ? 'बिज़नेस का नाम' : 'Business Name'}
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. देवदास बेकर्स' : 'e.g. Devidass Bakers'}
                  className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3] mb-1">
                  {language === 'hi' ? 'शहर' : 'City'}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3] mb-2">
                {language === 'hi' ? 'आपकी मुख्य आवश्यकता चुनें:' : 'Select your top priority:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {priorityOptions.map((opt, idx) => {
                  const activeColors = [
                    'bg-cyan-600 text-white border-transparent',
                    'bg-amber-600 text-white border-transparent',
                    'bg-emerald-600 text-white border-transparent',
                    'bg-violet-600 text-white border-transparent',
                  ][idx % 4];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPriority(opt.id)}
                      className={`min-h-[44px] px-3.5 py-2.5 text-left text-xs font-medium rounded-control border btn-3d cursor-pointer ${
                        priority === opt.id
                          ? `${activeColors} font-semibold`
                          : 'bg-neutral-50 dark:bg-[#0A0A0A] border-neutral-200 dark:border-[#333333]'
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
                const pColors = [
                  { top: 'border-t-cyan-500', num: 'text-cyan-600 dark:text-cyan-400' },
                  { top: 'border-t-emerald-500', num: 'text-emerald-600 dark:text-emerald-400' },
                  { top: 'border-t-amber-500', num: 'text-amber-600 dark:text-amber-400' },
                  { top: 'border-t-violet-500', num: 'text-violet-600 dark:text-violet-400' },
                ][idx % 4];
                return (
                  <div
                    key={p.index}
                    className={`p-3.5 rounded-control bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] border-t-2 ${pColors.top}`}
                  >
                    <p className={`text-xs font-mono font-bold ${pColors.num}`}>{p.index}</p>
                    <p className="mt-1 text-sm font-semibold">{p.title}</p>
                    <p className="mt-1 text-xs text-neutral-600 dark:text-[#A3A3A3]">{p.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi'
                ? '24 घंटे में WhatsApp पर पूरा 30-दिन का प्लान प्राप्त करें।'
                : '30-day diagnostic checklist delivered via WhatsApp within 24 hours.'}
            </p>
            <a
              href={buildWhatsAppHref(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap"
            >
              <span>{language === 'hi' ? 'WhatsApp पर फ्री ऑडिट पाएं' : 'Get Free Audit on WhatsApp'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LiveAdvisorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language } = useAgency();
  const t = getTranslations(language);
  const services = getServices(language);

  const [tab, setTab] = useState<'connect' | 'callback'>('connect');
  const [topic, setTopic] = useState(t.liveAdvisor.generalTopic);
  const [note, setNote] = useState('');
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbSlot, setCbSlot] = useState('11:00 AM – 2:00 PM IST');
  const [cbError, setCbError] = useState<string | null>(null);
  const [cbSent, setCbSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const waConnectMsg =
    language === 'hi'
      ? `नमस्ते ${AGENCY_INFO.contactPerson} जी,\nमैं "${topic}" सेवा के बारे में लाइव चर्चा करना चाहता/चाहती हूँ।\n${note.trim() ? `विवरण: ${note.trim()}` : ''}`
      : `Hello ${AGENCY_INFO.contactPerson},\nI would like to discuss "${topic}".\n${note.trim() ? `Note: ${note.trim()}` : ''}`;

  const cbWaMsg =
    language === 'hi'
      ? `कॉलबैक अनुरोध — Shivay Growth Studio:\nनाम: ${cbName}\nफ़ोन: ${cbPhone}\nपसंदीदा समय: ${cbSlot}\nविषय: ${topic}`
      : `Callback Request — Shivay Growth Studio:\nName: ${cbName}\nPhone: ${cbPhone}\nPreferred Time: ${cbSlot}\nTopic: ${topic}`;

  const handleCbSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = cbPhone.replace(/\D/g, '');
    if (!cbName.trim() || digits.length < 10) {
      setCbError(
        language === 'hi'
          ? 'कृपया नाम और सही 10-अंकीय फ़ोन नंबर दर्ज करें।'
          : 'Please enter your name and a valid 10-digit phone number.'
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-[#141416] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#333333] rounded-card shadow-2xl overflow-hidden card-3d">
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <div>
              <h2 id="advisor-title" className="font-display text-xl font-bold">
                {t.liveAdvisor.modalTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold multicolor-text inline-block">{t.liveAdvisor.advisorName}</p>
              <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{t.liveAdvisor.officeHours}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-200 dark:border-[#333333] bg-neutral-50 dark:bg-[#1C1C22] btn-3d cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-1.5 p-1 bg-neutral-100 dark:bg-[#1E1E22] rounded-control">
            <button
              type="button"
              onClick={() => setTab('connect')}
              className={`min-h-[42px] py-2 text-xs font-semibold rounded-control btn-3d cursor-pointer ${
                tab === 'connect' ? 'bg-cyan-600 text-white' : 'text-neutral-600 dark:text-[#B8B8B8]'
              }`}
            >
              {t.liveAdvisor.tabConnect}
            </button>
            <button
              type="button"
              onClick={() => setTab('callback')}
              className={`min-h-[42px] py-2 text-xs font-semibold rounded-control btn-3d cursor-pointer ${
                tab === 'callback' ? 'bg-violet-600 text-white' : 'text-neutral-600 dark:text-[#B8B8B8]'
              }`}
            >
              {t.liveAdvisor.tabCallback}
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3] mb-1">
                {t.liveAdvisor.topicLabel}
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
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
              <>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3] mb-1">
                    {t.liveAdvisor.noteLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.liveAdvisor.notePlaceholder}
                    className="w-full px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                  />
                </div>

                <div className="space-y-2.5 pt-1">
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
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-cyan-500/40 rounded-control font-mono tabular-nums text-cyan-700 dark:text-cyan-300 btn-3d"
                    >
                      <Phone className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{AGENCY_INFO.whatsappBusinessDisplay}</span>
                    </a>
                    <a
                      href={AGENCY_INFO.secondaryPhoneHref}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-amber-500/40 rounded-control font-mono tabular-nums text-amber-700 dark:text-amber-300 btn-3d"
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-500" />
                      <span>{AGENCY_INFO.whatsappSecondaryDisplay}</span>
                    </a>
                  </div>
                </div>
              </>
            ) : cbSent ? (
              <div className="p-4 rounded-control bg-neutral-50 dark:bg-[#0A0A0A] border border-emerald-500/40 space-y-3">
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{t.liveAdvisor.callbackSuccessTitle}</span>
                </p>
                <p className="text-xs text-neutral-600 dark:text-[#B8B8B8]">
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
                    className="min-h-[44px] py-2.5 px-3 text-xs font-medium border border-neutral-300 dark:border-[#333333] rounded-control btn-3d cursor-pointer"
                  >
                    {t.liveAdvisor.anotherCallbackBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCbSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {t.liveAdvisor.callbackNameLabel}
                  </label>
                  <input
                    type="text"
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-violet-500 rounded-control outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {t.liveAdvisor.callbackPhoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm font-mono bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {t.liveAdvisor.callbackSlotLabel}
                  </label>
                  <select
                    value={cbSlot}
                    onChange={(e) => setCbSlot(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                  >
                    <option>10:00 AM – 1:00 PM IST</option>
                    <option>1:00 PM – 4:00 PM IST</option>
                    <option>4:00 PM – 6:30 PM IST</option>
                  </select>
                </div>
                {cbError && <p className="text-xs font-semibold text-rose-500">{cbError}</p>}
                <button
                  type="submit"
                  className="w-full min-h-[48px] py-2.5 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  {t.liveAdvisor.callbackSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AddDemoWorkModal({
  open,
  editingProject,
  onClose,
}: {
  open: boolean;
  editingProject: ProjectCaseStudy | null;
  onClose: () => void;
}) {
  const { language, addCustomDemo, updateCustomDemo } = useAgency();
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState('Web & E-Commerce');
  const [metricValue, setMetricValue] = useState('+120%');
  const [metricLabel, setMetricLabel] = useState('Qualified Inquiries');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title);
      setClient(editingProject.client);
      setCategory(editingProject.category);
      setMetricValue(editingProject.metricValue);
      setMetricLabel(editingProject.metricLabel);
      setSummary(editingProject.summary);
    } else {
      setTitle('');
      setClient('');
      setCategory('Web & E-Commerce');
      setMetricValue('+120%');
      setMetricLabel(language === 'hi' ? 'ग्राहक पूछताछ' : 'Qualified Inquiries');
      setSummary('');
    }
    setError(null);
  }, [editingProject, open, language]);

  if (!open) return null;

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

    const payload: ProjectCaseStudy = {
      id: editingProject?.id || `custom-demo-${Date.now()}`,
      title: title.trim(),
      client: client.trim(),
      industry: category,
      category,
      metricValue: metricValue.trim() || 'Live Demo',
      metricLabel: metricLabel.trim() || 'Business Outcome',
      timeframe: language === 'hi' ? 'कस्टम डेमो' : 'Custom Demo',
      image: AGENCY_MEDIA.portfolioEcommerce,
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
      recommendedServiceId: 'web-agency-services',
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-[#141416] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#333333] rounded-card shadow-2xl overflow-hidden card-3d">
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <h2 id="add-demo-title" className="font-display text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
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
              className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-200 dark:border-[#333333] bg-neutral-50 dark:bg-[#1C1C22] btn-3d cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'hi' ? 'प्रोजेक्ट शीर्षक *' : 'Project Title *'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  language === 'hi' ? 'उदा. काशीपुर साड़ी शोरूम WhatsApp स्टोर' : 'e.g. Kashipur Saree Showroom Store'
                }
                className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'क्लाइंट / ब्रांड *' : 'Client / Brand *'}
                </label>
                <input
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'श्रेणी' : 'Category'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-violet-500 rounded-control outline-hidden"
                >
                  <option value="Web & E-Commerce">Web &amp; E-Commerce</option>
                  <option value="Social & Reels">Social &amp; Reels</option>
                  <option value="WhatsApp & Google Business">WhatsApp &amp; Google Business</option>
                  <option value="Automation & ChatBot">Automation &amp; ChatBot</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'मुख्य परिणाम संख्या' : 'Outcome Metric'}
                </label>
                <input
                  type="text"
                  value={metricValue}
                  onChange={(e) => setMetricValue(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm font-mono bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  {language === 'hi' ? 'परिणाम विवरण' : 'Metric Label'}
                </label>
                <input
                  type="text"
                  value={metricLabel}
                  onChange={(e) => setMetricLabel(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'hi' ? 'संक्षिप्त विवरण *' : 'Summary *'}
              </label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
              />
            </div>

            {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 text-xs font-medium border border-neutral-300 dark:border-[#333333] rounded-control btn-3d cursor-pointer"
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
