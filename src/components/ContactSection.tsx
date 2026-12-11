import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Check,
  FileSpreadsheet,
  Copy,
  Download,
  Settings2,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  buildWhatsAppHref,
  getServices,
  getTranslations,
} from '../data/fullAgencyData';

interface SyncedLeadRow {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  business: string;
  service: string;
  notes: string;
}

const LEADS_STORAGE_KEY = 'shivay_synced_leads';
const WEBHOOK_STORAGE_KEY = 'shivay_sheets_webhook_url';

function loadSyncedLeads(): SyncedLeadRow[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadWebhookUrl(): string {
  try {
    return (
      localStorage.getItem(WEBHOOK_STORAGE_KEY) ||
      (import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL as string | undefined) ||
      ''
    );
  } catch {
    return '';
  }
}

export function ContactSection({
  id,
  initialServiceId,
  initialPlanNote,
}: {
  id?: string;
  initialServiceId?: string;
  initialPlanNote?: string;
}) {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const t = getTranslations(language);
  const services = getServices(language);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [serviceId, setServiceId] = useState(initialServiceId || services[0].id);
  const [notes, setNotes] = useState(initialPlanNote || '');
  const [error, setError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<SyncedLeadRow | null>(null);
  const [sheetSyncedStatus, setSheetSyncedStatus] = useState<'local' | 'webhook' | 'sending'>('local');
  const [copiedRow, setCopiedRow] = useState(false);

  const [showWebhookConfig, setShowWebhookConfig] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState<string>(loadWebhookUrl);
  const [recentLeads, setRecentLeads] = useState<SyncedLeadRow[]>(loadSyncedLeads);

  useEffect(() => {
    if (initialServiceId && services.some((s) => s.id === initialServiceId)) {
      setServiceId(initialServiceId);
    }
  }, [initialServiceId, services]);

  useEffect(() => {
    if (initialPlanNote) {
      setNotes(initialPlanNote);
    }
  }, [initialPlanNote]);

  const activeService = services.find((s) => s.id === serviceId) || services[0];

  const handleSaveWebhook = (val: string) => {
    setWebhookUrl(val);
    try {
      localStorage.setItem(WEBHOOK_STORAGE_KEY, val.trim());
    } catch {
      // ignore storage failure
    }
  };

  const handleSubmit = async (e: FormEvent) => {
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

    const row: SyncedLeadRow = {
      id: `lead-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      name: name.trim(),
      phone: phone.trim(),
      business: business.trim(),
      service: activeService.title,
      notes: notes.trim() || 'Requested automated growth consultation',
    };

    const updatedLeads = [row, ...recentLeads].slice(0, 25);
    setRecentLeads(updatedLeads);
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updatedLeads));
    } catch {
      // ignore storage quota errors
    }

    setError(null);
    setSubmittedLead(row);
    setCopiedRow(false);

    const trimmedWebhook = webhookUrl.trim();
    if (trimmedWebhook.startsWith('https://')) {
      setSheetSyncedStatus('sending');
      try {
        await fetch(trimmedWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(row),
        });
        setSheetSyncedStatus('webhook');
      } catch {
        setSheetSyncedStatus('local');
      }
    } else {
      setSheetSyncedStatus('local');
    }
  };

  const handleCopySheetRow = async () => {
    if (!submittedLead) return;
    const tsv = [
      submittedLead.timestamp,
      submittedLead.name,
      submittedLead.phone,
      submittedLead.business,
      submittedLead.service,
      submittedLead.notes,
    ].join('\t');
    try {
      await navigator.clipboard.writeText(tsv);
      setCopiedRow(true);
      setTimeout(() => setCopiedRow(false), 2500);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleExportCsv = () => {
    const rows = recentLeads.length > 0 ? recentLeads : submittedLead ? [submittedLead] : [];
    if (rows.length === 0) return;
    const header = 'Timestamp,Name,Phone,Business,Service,Notes\n';
    const csvLines = rows
      .map((r) =>
        [r.timestamp, r.name, r.phone, r.business, r.service, r.notes]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const blob = new Blob([header + csvLines], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shivay-leads-google-sheets-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const waMessage =
    language === 'hi'
      ? `⚡ इंस्टेंट लीड सिंक — Shivay Growth Studio:\nनाम: ${submittedLead?.name || name || 'नया क्लाइंट'}\nफ़ोन: ${submittedLead?.phone || phone || '—'}\nबिज़नेस: ${submittedLead?.business || business || '—'}\nसेवा: ${submittedLead?.service || activeService.title}\nविवरण: ${submittedLead?.notes || notes || 'परामर्श अनुरोध'}`
      : `⚡ Instant Lead Sync — Shivay Growth Studio:\nName: ${submittedLead?.name || name || 'New Client'}\nPhone: ${submittedLead?.phone || phone || '—'}\nBusiness: ${submittedLead?.business || business || '—'}\nService: ${submittedLead?.service || activeService.title}\nNotes: ${submittedLead?.notes || notes || 'Requesting consultation'}`;

  return (
    <section
      id={id}
      className={`py-16 lg:py-24 hero-3d-mesh border-t transition-colors ${
        isSaffron
          ? 'border-orange-200/80 dark:border-emerald-700/35'
          : 'border-indigo-200/70 dark:border-violet-500/25'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block leading-snug">
              {language === 'hi'
                ? 'स्मार्ट फॉर्म · इंस्टेंट WhatsApp + Google Sheets लीड सिंक'
                : 'Smart Lead Form · Instant WhatsApp + Google Sheets Sync'}
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#0B1F44] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi'
                ? 'फॉर्म भरते ही WhatsApp व Google Sheets पर लाइव सिंक'
                : 'Instant Lead Sync to WhatsApp & Google Sheets'}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'hi'
                ? 'हमारा ऑटोमेशन लाइव देखें — विवरण भरते ही आपकी एंट्री Google Sheets फॉर्मेट और सीधे +91 92596 38078 WhatsApp पर तैयार हो जाती है।'
                : 'Experience our automation live—submit your brief to sync an instant lead row formatted for Google Sheets and one-tap WhatsApp dispatch.'}
            </p>
          </div>

          <div
            className={`surface-3d-gradient border border-t-4 rounded-card p-5 sm:p-6 space-y-4 card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-500/30 border-t-orange-500'
                : 'border-indigo-200/80 dark:border-violet-500/30 border-t-cyan-500'
            }`}
          >
            <div
              className={`p-3.5 rounded-control tile-3d-inset border flex items-start gap-3 ${
                isSaffron
                  ? 'border-orange-200/70 dark:border-emerald-700/35'
                  : 'border-indigo-200/60 dark:border-violet-500/20'
              }`}
            >
              <div className="w-9 h-9 rounded-control icon-3d flex items-center justify-center shrink-0 mt-0.5">
                <MapPin
                  className={`w-4 h-4 ${
                    isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-cyan-600 dark:text-cyan-400'
                  }`}
                />
              </div>
              <div className="text-sm min-w-0">
                <p className="font-semibold text-[#0B1F44] dark:text-white">{AGENCY_INFO.fullName}</p>
                <p className="text-slate-600 dark:text-slate-300">{AGENCY_INFO.addressLine1}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {AGENCY_INFO.addressLine2}
                </p>
                <a
                  href={AGENCY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-1.5 min-h-[36px] inline-flex items-center gap-1 text-xs font-semibold hover:underline ${
                    isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-cyan-700 dark:text-cyan-300'
                  }`}
                >
                  <span>{language === 'hi' ? 'Google Maps पर खोलें' : 'Open on Google Maps'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div
              className={`pt-3 border-t space-y-2.5 text-sm ${
                isSaffron
                  ? 'border-orange-200/75 dark:border-emerald-700/35'
                  : 'border-indigo-200/70 dark:border-violet-500/25'
              }`}
            >
              <p className="flex items-center gap-2 min-h-[36px]">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {AGENCY_INFO.whatsappBusinessDisplay}
                </a>
                <span className="text-xs text-slate-500 dark:text-slate-400">· WhatsApp Business</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <Phone
                  className={`w-4 h-4 shrink-0 ${
                    isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-violet-600 dark:text-violet-400'
                  }`}
                />
                <a
                  href={AGENCY_INFO.secondaryPhoneHref}
                  className={`font-mono tabular-nums font-semibold hover:underline ${
                    isSaffron ? 'text-orange-700 dark:text-orange-300' : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  {AGENCY_INFO.whatsappSecondaryDisplay}
                </a>
                <span className="text-xs text-slate-500 dark:text-slate-400">· Direct</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <Mail
                  className={`w-4 h-4 shrink-0 ${
                    isSaffron ? 'text-emerald-600 dark:text-emerald-400' : 'text-cyan-600 dark:text-cyan-400'
                  }`}
                />
                <a
                  href={`mailto:${AGENCY_INFO.email}`}
                  className="text-[#0B1F44] dark:text-blue-200 hover:underline break-all sm:break-normal"
                >
                  {AGENCY_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <svg className="w-4 h-4 text-rose-500 shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <a
                  href={AGENCY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 dark:text-rose-400 hover:underline"
                >
                  {AGENCY_INFO.instagramHandle}
                </a>
                <span className="text-xs text-slate-500 dark:text-slate-400">· Instagram</span>
              </p>
              <p className="flex items-center gap-2 min-h-[36px]">
                <svg className="w-4 h-4 text-red-600 shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <a
                  href={AGENCY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 dark:text-amber-400 hover:underline"
                >
                  {AGENCY_INFO.youtubeHandle}
                </a>
                <span className="text-xs text-slate-500 dark:text-slate-400">· YouTube</span>
              </p>
            </div>
          </div>
        </div>

        <div
          className={`lg:col-span-7 border rounded-card overflow-hidden panel-3d-glass ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-500/30'
              : 'border-indigo-200/80 dark:border-violet-500/30'
          }`}
        >
          <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
          <div className="p-5 sm:p-8">
            <div
              className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b ${
                isSaffron
                  ? 'border-orange-200/75 dark:border-emerald-700/35'
                  : 'border-indigo-200/70 dark:border-violet-500/25'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold multicolor-text">
                <FileSpreadsheet
                  className={`w-4 h-4 shrink-0 ${
                    isSaffron ? 'text-emerald-600 dark:text-emerald-400' : 'text-cyan-600 dark:text-cyan-400'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {language === 'hi'
                    ? 'WhatsApp + Google Sheets इंस्टेंट सिंक'
                    : 'WhatsApp + Google Sheets Instant Lead Sync'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowWebhookConfig((prev) => !prev)}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-control badge-3d text-slate-700 dark:text-slate-200 cursor-pointer ${
                  isSaffron
                    ? 'hover:text-orange-700 dark:hover:text-emerald-300'
                    : 'hover:text-cyan-700 dark:hover:text-cyan-300'
                }`}
              >
                <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'Google Sheet वेबहुक' : 'Google Sheet Webhook'}
                </span>
              </button>
            </div>

            {showWebhookConfig && (
              <div
                className={`mb-5 p-3.5 rounded-control tile-3d-inset border space-y-2 ${
                  isSaffron
                    ? 'border-orange-200/75 dark:border-emerald-700/35'
                    : 'border-slate-200 dark:border-[#1E3A5F]'
                }`}
              >
                <label className="block text-xs font-semibold text-[#0B1F44] dark:text-white">
                  {language === 'hi'
                    ? 'Google Apps Script Web App URL (वैकल्पिक लाइव सिंक)'
                    : 'Google Apps Script Web App URL (Optional Live Sheet Auto-POST)'}
                </label>
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => handleSaveWebhook(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-xs font-mono input-3d rounded-control"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'hi'
                    ? 'यदि URL नहीं डाला गया है, तो भी हर लीड Google Sheets CSV और कॉपी-रेडी पंक्ति के रूप में तुरंत सेव होगी।'
                    : 'Even without a webhook URL, every submission automatically logs a Google Sheets-ready row and WhatsApp brief.'}
                </p>
              </div>
            )}

            {submittedLead ? (
              <div className="py-4 space-y-5">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>
                    {sheetSyncedStatus === 'webhook'
                      ? language === 'hi'
                        ? 'Google Sheets वेबहुक पर सिंक हो गया · WhatsApp तैयार'
                        : 'Synced to Google Sheets Webhook · WhatsApp Dispatch Ready'
                      : language === 'hi'
                        ? 'इंस्टेंट लीड सिंक तैयार (WhatsApp + Google Sheets रो)'
                        : 'Instant Lead Sync Ready (WhatsApp + Google Sheets Row)'}
                  </span>
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0B1F44] dark:text-white">
                  {language === 'hi'
                    ? 'धन्यवाद! आपका डेटा ऑटोमैटिक सिंक हो गया है'
                    : 'Lead Captured & Formatted Automatically'}
                </h3>

                <div
                  className={`overflow-x-auto rounded-control border tile-3d-inset ${
                    isSaffron
                      ? 'border-orange-200/75 dark:border-emerald-700/35'
                      : 'border-slate-200 dark:border-[#1E3A5F]'
                  }`}
                >
                  <table className="w-full text-left text-xs">
                    <thead
                      className={`border-b text-slate-500 dark:text-slate-400 ${
                        isSaffron
                          ? 'border-orange-200/70 dark:border-emerald-700/35'
                          : 'border-slate-200 dark:border-[#1E3A5F]'
                      }`}
                    >
                      <tr>
                        <th className="py-2 px-3 font-semibold">Timestamp</th>
                        <th className="py-2 px-3 font-semibold">Name</th>
                        <th className="py-2 px-3 font-semibold">Phone</th>
                        <th className="py-2 px-3 font-semibold">Business</th>
                        <th className="py-2 px-3 font-semibold">Service</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="text-[#0B1F44] dark:text-slate-100">
                        <td className="py-2.5 px-3 font-mono tabular-nums whitespace-nowrap">
                          {submittedLead.timestamp}
                        </td>
                        <td className="py-2.5 px-3 font-semibold">{submittedLead.name}</td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">{submittedLead.phone}</td>
                        <td className="py-2.5 px-3">{submittedLead.business}</td>
                        <td
                          className={`py-2.5 px-3 font-medium ${
                            isSaffron
                              ? 'text-orange-700 dark:text-emerald-300'
                              : 'text-[#1E3A8A] dark:text-blue-300'
                          }`}
                        >
                          {submittedLead.service}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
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
                    onClick={handleCopySheetRow}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {copiedRow
                        ? language === 'hi'
                          ? 'शीट रो कॉपी हो गई!'
                          : 'Copied Sheet Row!'
                        : language === 'hi'
                          ? 'Google Sheet के लिए कॉपी करें'
                          : 'Copy Row for Sheets'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'CSV डाउनलोड' : 'Download Sheets CSV'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                  >
                    {language === 'hi' ? 'नया अनुरोध' : 'New Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] sm:text-xs font-semibold mb-1.5 text-[#0B1F44] dark:text-slate-200">
                      {language === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={language === 'hi' ? 'उदा. अनुज विश्नोई' : 'e.g. Rajesh Agarwal'}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm input-3d rounded-control"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] sm:text-xs font-semibold mb-1.5 text-[#0B1F44] dark:text-slate-200">
                      {language === 'hi' ? 'WhatsApp / फ़ोन नंबर *' : 'WhatsApp / Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm font-mono input-3d rounded-control"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] sm:text-xs font-semibold mb-1.5 text-[#0B1F44] dark:text-slate-200">
                      {language === 'hi' ? 'बिज़नेस का नाम और शहर *' : 'Business Name & City *'}
                    </label>
                    <input
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder={language === 'hi' ? 'उदा. यश क्लॉथ हाउस, काशीपुर' : 'e.g. Yash Cloth House, Kashipur'}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm input-3d rounded-control"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] sm:text-xs font-semibold mb-1.5 text-[#0B1F44] dark:text-slate-200">
                      {language === 'hi' ? 'सेवा चुनें' : 'Select Service'}
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm input-3d rounded-control"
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
                  <label className="block text-[13px] sm:text-xs font-semibold mb-1.5 text-[#0B1F44] dark:text-slate-200">
                    {language === 'hi' ? 'आपका लक्ष्य / प्लान विवरण (वैकल्पिक)' : 'Selected Plan or Goal (Optional)'}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      language === 'hi'
                        ? 'उदा. ₹3,500 वेबसाइट + WhatsApp और AI बॉट के लिए कोट चाहिए'
                        : 'e.g. Need quote for Starter Website @ ₹3,500 + AI Chatbot'
                    }
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm input-3d rounded-control"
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
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 py-3 px-5 text-sm font-semibold bg-[#25D366] hover:bg-[#1EB956] text-[#052E16] rounded-control btn-3d"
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
