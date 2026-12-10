import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  MessageSquare,
  Check,
  Plus,
  Pencil,
  Trash2,
  Bot,
  Globe,
  MapPin,
  MessageCircle,
  TrendingUp,
  Palette,
  Smartphone,
  Workflow,
  Zap,
  Target,
  Clock,
  Rocket,
  BarChart3,
  Languages,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
  SERVICE_DEMO_CATEGORIES,
  buildWhatsAppHref,
  getBlogArticles,
  getGalleryMedia,
  getLegalDocs,
  getPortfolioProjects,
  getPricingPackages,
  getServices,
  getTestimonials,
  getTranslations,
  navigateTo,
  routeToHash,
} from '../data/fullAgencyData';
import { ProjectCaseStudy, RouteState } from '../types';
import { SmartImage } from './SmartImage';
import { TrustSection } from './TrustSection';
import { ContactSection } from './ContactSection';

export function HomePage({
  onOpenFreeAudit,
  onOpenLiveAdvisor,
  onOpenAddDemo,
}: {
  onOpenFreeAudit: () => void;
  onOpenLiveAdvisor: () => void;
  onOpenAddDemo: (editing?: ProjectCaseStudy, defaultCategory?: string) => void;
}) {
  const { language, designTemplate } = useAgency();
  const t = getTranslations(language);
  const services = getServices(language);
  const testimonials = getTestimonials(language);
  const articles = getBlogArticles(language);
  const packages = getPricingPackages(language);

  const [tIdx, setTIdx] = useState(0);
  const [selectedContactService, setSelectedContactService] = useState<string | undefined>(undefined);
  const [selectedPlanNote, setSelectedPlanNote] = useState<string | undefined>(undefined);
  const activeTestimonial = testimonials[tIdx] || testimonials[0];

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToQuoteForm = (serviceId?: string, planNote?: string) => {
    if (serviceId) setSelectedContactService(serviceId);
    if (planNote) setSelectedPlanNote(planNote);
    scrollToSection('home-contact');
  };

  const kpis =
    language === 'hi'
      ? [
          { value: '₹3,500', label: 'वेबसाइट + WhatsApp शुरू', detail: '2 सेकंड से कम लोड स्पीड' },
          { value: '24/7', label: 'AI चैटबॉट सपोर्ट', detail: 'हिंदी, हिंग्लिश व English' },
          { value: '15 KM', label: 'जिओ-टारगेटेड लीड्स', detail: 'Meta व Google Ads फोकस' },
          { value: 'Instant', label: 'WhatsApp + Sheets सिंक', detail: 'ज़ीरो मैनुअल डेटा एंट्री' },
        ]
      : [
          { value: '₹3,500', label: 'Websites Starting From', detail: 'Loads Under 2s + UPI' },
          { value: '24/7', label: 'Automated AI Support', detail: 'Hindi, Hinglish & English' },
          { value: '15 KM', label: 'Geo-Targeted Lead Gen', detail: 'High-Intent Local Ads' },
          { value: 'Instant', label: 'WhatsApp + Sheets Sync', detail: 'Zero Manual Data Entry' },
        ];

  const heroActions = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenFreeAudit}
          className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.hero.freeAuditBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('services-grid')}
          className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F44] dark:text-blue-200 bg-slate-100 dark:bg-[#0F2347] border border-slate-300 dark:border-[#1E3A5F] hover:border-[#1E3A8A] rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.hero.exploreServicesBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
        <button
          type="button"
          onClick={onOpenLiveAdvisor}
          className="min-h-[40px] inline-flex items-center gap-1.5 font-semibold text-[#1E3A8A] dark:text-blue-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          <span>{t.liveAdvisor.triggerLabel}</span>
        </button>
        <a
          href={routeToHash({ page: 'gallery' })}
          className="min-h-[40px] inline-flex items-center font-semibold text-slate-700 dark:text-slate-200 hover:underline underline-offset-4 whitespace-nowrap"
        >
          {t.hero.viewGalleryBtn}
        </a>
        <a
          href="#pricing"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('pricing');
          }}
          className="min-h-[40px] inline-flex items-center font-medium text-slate-700 dark:text-slate-300 hover:underline underline-offset-4 whitespace-nowrap"
        >
          {language === 'hi' ? 'प्राइसिंग (₹3,500 से)' : 'Pricing (From ₹3,500)'}
        </a>
      </div>
    </div>
  );

  const crestLockup = (
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-control overflow-hidden border border-neutral-300 dark:border-[#333333] bg-[#F5F5F5] shrink-0">
        <SmartImage
          src={AGENCY_MEDIA.officialLogoPng}
          alt="SHIVAY GROWTH STUDIO crest"
          fallbackTitle="SHIVAY"
          className="w-full h-full object-contain p-0.5"
        />
      </div>
      <div>
        <p className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
          {t.hero.crestTitle}
        </p>
        <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{t.hero.crestSubtitle}</p>
      </div>
    </div>
  );

  return (
    <div>
      {/* HERO SECTION */}
      <section className="py-10 lg:py-16 bg-white dark:bg-[#071224] transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {designTemplate === 'editorial' ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-neutral-200 dark:border-[#262626]">
                <div className="lg:col-span-7 space-y-5">
                  {crestLockup}
                  <h1
                    className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.hero.headline}
                  </h1>
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <p className="text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed">
                    {t.hero.subheadline}
                  </p>
                  {heroActions}
                </div>
              </div>
              <div className="aspect-video lg:aspect-[21/9] overflow-hidden rounded-card border border-neutral-200 dark:border-[#2E2E2E] bg-neutral-100 dark:bg-[#131720]">
                <SmartImage
                  src={AGENCY_MEDIA.heroStudio}
                  alt="Shivay Digital Agency studio workspace"
                  fallbackTitle="Shivay Digital Agency Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : designTemplate === 'swiss' ? (
            <div className="border border-neutral-300 dark:border-[#333338] bg-white dark:bg-[#0B0B0E]">
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-300 dark:divide-[#333338] items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    {crestLockup}
                    <h1
                      className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.02] tracking-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      {t.hero.headline}
                    </h1>
                    <p className="text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[54ch]">
                      {t.hero.subheadline}
                    </p>
                  </div>
                  {heroActions}
                </div>
                <div className="lg:col-span-5 flex items-center justify-center p-4 bg-neutral-100 dark:bg-[#141418]">
                  <SmartImage
                    src={AGENCY_MEDIA.heroStudio}
                    alt="Shivay Digital Agency studio workspace"
                    fallbackTitle="Shivay Digital Agency Studio"
                    className="aspect-[9/16] w-full max-w-[320px] object-cover object-center rounded-card"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  {crestLockup}
                  <h1
                    className="mt-5 font-display text-[clamp(2.25rem,4.4vw,3.85rem)] font-bold leading-[1.04] tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.hero.headline}
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[56ch]">
                    {t.hero.subheadline}
                  </p>
                </div>
                <div className="mt-8">{heroActions}</div>
              </div>
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[380px] aspect-[9/16] overflow-hidden rounded-card border border-cyan-500/30 dark:border-cyan-400/25 bg-[#09181c] card-3d">
                  <SmartImage
                    src="/src/assets/images/hero_vertical_916_1796794274341.jpg"
                    alt="Shivay Growth Studio — Driving Predictable Business Growth"
                    fallbackTitle="Shivay Growth Studio"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          )}

          {/* KPI STRIP */}
          <div
            className={
              designTemplate === 'swiss'
                ? 'grid grid-cols-2 lg:grid-cols-4 border-x border-b border-slate-300 dark:border-[#1E3A5F] divide-y lg:divide-y-0 divide-x divide-slate-300 dark:divide-[#1E3A5F]'
                : 'mt-12 pt-8 border-t border-slate-200 dark:border-[#1E3A5F] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'
            }
          >
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className={
                  designTemplate === 'swiss'
                    ? 'p-4 sm:p-6 space-y-1 border-t-2 border-t-[#1E3A8A] dark:border-t-blue-400'
                    : 'p-4 sm:p-5 rounded-card bg-slate-50/90 dark:bg-[#0B1933] border border-slate-200 dark:border-[#1E3A5F] border-t-2 border-t-[#1E3A8A] dark:border-t-blue-400 card-3d space-y-1'
                }
              >
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold tracking-tight text-[#1E3A8A] dark:text-blue-300">
                  {kpi.value}
                </p>
                <p className="text-sm font-semibold text-[#0B1F44] dark:text-white">{kpi.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-300">{kpi.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <TrustSection />

      {/* 8 SERVICES — 4x2 IMPACT GRID */}
      <section id="services-grid" className="bg-white dark:bg-[#071224] transition-colors">
        <div
          className={
            designTemplate === 'editorial'
              ? 'bg-white dark:bg-[#0B1933] border-b border-slate-200 dark:border-[#1E3A5F]'
              : 'bg-[#0B1F44] dark:bg-[#0F2347] text-white border-b border-[#1E3A8A]'
          }
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className={
                  designTemplate === 'editorial'
                    ? 'text-xs font-medium text-slate-500 dark:text-slate-300'
                    : 'text-xs font-medium text-blue-200'
                }
              >
                {t.common.servicesEyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.common.servicesHeading}
              </h2>
            </div>
            <a
              href={routeToHash({ page: 'services' })}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                designTemplate === 'editorial' ? 'text-accent-ink' : 'text-white'
              }`}
            >
              <span>{t.common.exploreAllServices}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const serviceIconMap: Record<string, typeof Bot> = {
                'ai-chatbots-automation': Bot,
                'high-speed-websites': Globe,
                'google-business-gbp': MapPin,
                'whatsapp-business-setup': MessageCircle,
                'performance-marketing': TrendingUp,
                'content-branding': Palette,
                'social-media-management': Smartphone,
                'workflows-saas': Workflow,
              };
              const ServiceIcon = serviceIconMap[service.id] || Bot;
              return (
                <article
                  key={service.id}
                  className="bg-slate-50 dark:bg-[#0F2347] border border-slate-200 dark:border-[#1E3A5F] border-t-2 border-t-[#1E3A8A] dark:border-t-blue-400 rounded-card p-5 flex flex-col justify-between card-3d"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-control bg-[#1E3A8A]/10 dark:bg-blue-500/20 text-[#1E3A8A] dark:text-blue-300 inline-flex items-center justify-center shrink-0">
                        <ServiceIcon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono tabular-nums text-xs font-bold text-[#1E3A8A] dark:text-blue-300">
                        {service.startingPrice}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#0B1F44] dark:text-white leading-snug">
                      {service.index}. {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 leading-snug">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-[#1E3A5F] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'services', serviceId: service.id })}
                      className="min-h-[36px] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#1E3A8A] dark:hover:text-blue-300 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {language === 'hi' ? 'विवरण' : 'Scope'}
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToQuoteForm(service.id)}
                      className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#1E3A8A] hover:bg-[#172E6E] dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-control btn-3d cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{t.common.requestProposal}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* KEY HIGHLIGHTS / USP SECTION */}
      <section
        id="highlights"
        className="py-14 lg:py-20 bg-slate-50 dark:bg-[#0B1933] border-t border-slate-200 dark:border-[#1E3A5F] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-8 border-b border-slate-200 dark:border-[#1E3A5F]">
            <p className="text-xs font-semibold text-[#1E3A8A] dark:text-blue-300">
              {language === 'hi' ? 'हमारी मुख्य विशेषताएं (Key USP)' : 'Key Highlights · Why Businesses Choose Us'}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F44] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi'
                ? 'रफ़्तार, ऑटोमेशन और वास्तविक कमाई के लिए निर्मित'
                : 'Engineered for Speed, Automation & Daily Revenue'}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(language === 'hi'
              ? [
                  {
                    icon: Zap,
                    title: '1-क्लिक WhatsApp ऑर्डर रसीद',
                    detail: 'ग्राहक 30 सेकंड में आइटम चुनकर साफ-सुथरा बिल सीधे आपके WhatsApp पर भेजें।',
                  },
                  {
                    icon: Target,
                    title: '15KM जिओ-टारगेटेड लीड जनरेशन',
                    detail: 'आपकी दुकान और शहर के 15 किमी दायरे में खरीदने वाले असली ग्राहकों तक सटीक विज्ञापन।',
                  },
                  {
                    icon: Clock,
                    title: '24/7 ऑटोमेटेड ग्राहक सपोर्ट',
                    detail: 'रात या छुट्टी के समय भी आपका AI सहायक रेट, लोकेशन और बुकिंग संभाले।',
                  },
                  {
                    icon: Rocket,
                    title: '2 सेकंड से कम में खुलने वाली वेबसाइट',
                    detail: 'धीमे मोबाइल नेटवर्क पर भी बिजली जैसी तेज़ लोडिंग और तुरंत कन्वर्जन।',
                  },
                  {
                    icon: BarChart3,
                    title: 'क्लीन ओनर व रेवेन्यू डैशबोर्ड',
                    detail: 'दैनिक लीड्स, ऑर्डर्स, रिन्यूअल और मासिक कमाई एक साफ डैशबोर्ड पर देखें।',
                  },
                  {
                    icon: Languages,
                    title: 'द्विभाषी (English + हिंदी) सपोर्ट',
                    detail: 'हर ग्राहक अपनी पसंदीदा भाषा (हिंदी, हिंग्लिश या English) में आसानी से संवाद करे।',
                  },
                ]
              : [
                  {
                    icon: Zap,
                    title: '1-Click WhatsApp Order Receipts',
                    detail: 'Buyers pick products and dispatch clean formatted order bills straight to your WhatsApp.',
                  },
                  {
                    icon: Target,
                    title: '15KM Geo-Targeted Lead Gen',
                    detail: 'Laser-focused Meta & Google ads targeting real local buyers around your showroom.',
                  },
                  {
                    icon: Clock,
                    title: '24/7 Automated Customer Support',
                    detail: 'AI chatbots answer fees, stock, and timings non-stop—even after business hours.',
                  },
                  {
                    icon: Rocket,
                    title: 'Websites Loading Under 2 Seconds',
                    detail: 'Ultra-lightweight builds engineered for instant mobile browsing and UPI checkout.',
                  },
                  {
                    icon: BarChart3,
                    title: 'Clean Owner & Revenue Dashboards',
                    detail: 'Track inquiries, renewals, daily sales, and campaign ROI without messy spreadsheets.',
                  },
                  {
                    icon: Languages,
                    title: 'Bilingual (English + Hindi) Support',
                    detail: 'Seamless switching across English, Hindi, and Hinglish for maximum local conversion.',
                  },
                ]
            ).map((usp) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.title}
                  className="p-6 rounded-card bg-white dark:bg-[#0F2347] border border-slate-200 dark:border-[#1E3A5F] card-3d flex items-start gap-4"
                >
                  <span className="w-11 h-11 rounded-control bg-[#1E3A8A] dark:bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1F44] dark:text-white">
                      {usp.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {usp.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING SECTION (STARTING FROM ₹3,500) */}
      <section
        id="pricing"
        className="py-16 lg:py-20 bg-white dark:bg-[#071224] border-t border-slate-200 dark:border-[#1E3A5F]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-slate-200 dark:border-[#1E3A5F]">
            <p className="text-xs font-semibold text-[#1E3A8A] dark:text-blue-300">
              {t.common.pricingEyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F44] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {t.common.pricingHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => {
              const targetServiceId =
                idx === 0
                  ? 'high-speed-websites'
                  : idx === 1
                    ? 'ai-chatbots-automation'
                    : 'workflows-saas';
              return (
                <article
                  key={pkg.id}
                  className={`relative rounded-card p-6 sm:p-7 flex flex-col justify-between border card-3d ${
                    pkg.recommended
                      ? 'bg-[#0B1F44] dark:bg-[#0F2347] text-white border-blue-500/60 shadow-lg'
                      : 'bg-slate-50 dark:bg-[#0B1933] text-[#0B1F44] dark:text-white border-slate-200 dark:border-[#1E3A5F] border-t-4 border-t-[#1E3A8A] dark:border-t-blue-400'
                  }`}
                >
                  {pkg.recommended && (
                    <div className="absolute top-0 inset-x-0 h-1.5 multicolor-bar" aria-hidden="true" />
                  )}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-mono ${
                          pkg.recommended ? 'text-blue-200' : 'text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        {pkg.turnaround}
                      </span>
                      {pkg.recommended && (
                        <span className="font-semibold text-blue-300">
                          {language === 'hi' ? 'सबसे लोकप्रिय' : 'Recommended'}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold">{pkg.name}</h3>
                    <p
                      className={`mt-1 text-xs ${
                        pkg.recommended ? 'text-blue-100/85' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pkg.audience}
                    </p>
                    <div
                      className={`mt-5 pb-5 border-b flex items-baseline gap-2 flex-wrap ${
                        pkg.recommended ? 'border-blue-400/25' : 'border-slate-200 dark:border-[#1E3A5F]'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums text-3xl font-bold ${
                          pkg.recommended ? 'text-white' : 'text-[#1E3A8A] dark:text-blue-300'
                        }`}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className={`text-xs ${
                          pkg.recommended ? 'text-blue-200' : 'text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        {pkg.billing}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-start gap-2 text-sm ${
                            pkg.recommended ? 'text-blue-50' : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              pkg.recommended ? 'text-emerald-400' : 'text-[#1E3A8A] dark:text-blue-400'
                            }`}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToQuoteForm(targetServiceId, `${pkg.name} (${pkg.price})`)}
                    className={`mt-7 w-full min-h-[46px] py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-control cursor-pointer ${
                      pkg.recommended
                        ? 'bg-white text-[#0B1F44] hover:bg-blue-50 btn-3d'
                        : 'multicolor-btn'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE DEMOS & WORK GALLERY SPOTLIGHT */}
      <section
        id="portfolio"
        className="py-14 lg:py-18 bg-slate-50 dark:bg-[#0B1933] border-t border-slate-200 dark:border-[#1E3A5F] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1F44] dark:bg-[#0F2347] text-white border border-blue-900/60 dark:border-blue-400/25 rounded-card p-6 sm:p-10 card-3d flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-blue-200">
                {language === 'hi'
                  ? 'लाइव SaaS पोर्टल · वेबसाइट व केस स्टडीज़'
                  : 'Live SaaS Portals · Client Websites & Case Studies'}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {language === 'hi'
                  ? 'सभी लाइव डेमो वर्क अब हमारी गैलरी में उपलब्ध हैं'
                  : 'All Live Demos, SaaS Portals & Client Websites Are Now in Our Gallery'}
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                {language === 'hi'
                  ? 'Devidass Bakery SaaS, Shivay Clinic AI, Shivay Gym AI, Yash Cloth House लाइव वेबसाइट और अपने कस्टम डेमो को एक ही स्थान पर देखें व टेस्ट करें।'
                  : 'Browse and test Devidass Bakery SaaS, Shivay Clinic AI, Shivay Gym AI, Yash Cloth House live site, AI Chat Widget, and your own custom demos together in Gallery.'}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  { label: 'AI Live Voice Agent', route: { page: 'live-agent' } as const },
                  { label: 'Devidass Bakery SaaS', route: { page: 'bakery' } as const },
                  { label: 'Shivay Clinic AI', route: { page: 'medical' } as const },
                  { label: 'Shivay Gym AI', route: { page: 'gym' } as const },
                  { label: 'AI Chat Widget', route: { page: 'widget-demo' } as const },
                ].map((portal) => (
                  <button
                    key={portal.label}
                    type="button"
                    onClick={() => navigateTo(portal.route)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 border border-blue-300/25 rounded-control text-blue-50 transition-colors cursor-pointer"
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
                <a
                  href="https://yashcloth.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 border border-blue-300/25 rounded-control text-blue-50 transition-colors"
                >
                  <span>Yash Cloth House Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'gallery' })}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-control bg-white text-[#0B1F44] hover:bg-blue-50 btn-3d cursor-pointer whitespace-nowrap"
              >
                <span>{language === 'hi' ? 'गैलरी में सभी लाइव डेमो देखें' : 'Open Gallery & Live Demos'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAddDemo()}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-control multicolor-btn cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'hi' ? 'गैलरी में अपना डेमो जोड़ें' : 'Add Demo to Gallery'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="py-16 lg:py-20 bg-neutral-50 dark:bg-[#111111] border-t border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-neutral-200 dark:border-[#262626]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {t.common.testimonialsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t.common.testimonialsHeading}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setTIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-300 dark:border-[#3A3A3A] hover:border-cyan-500 bg-white dark:bg-[#161616] btn-3d cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTIdx((i) => (i + 1) % testimonials.length)}
                className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-300 dark:border-[#3A3A3A] hover:border-violet-500 bg-white dark:bg-[#161616] btn-3d cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <blockquote className="mt-8 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-cyan-500 rounded-card p-6 sm:p-10 space-y-6 card-3d">
            <p className="font-display text-xl sm:text-2xl font-medium leading-relaxed">
              “{activeTestimonial.quote}”
            </p>
            <footer className="pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold">{activeTestimonial.author}</p>
                <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                  {activeTestimonial.role} · {activeTestimonial.company}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {activeTestimonial.metric}
              </span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* KNOWLEDGE BASE BLOG PREVIEW */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-neutral-200 dark:border-[#262626]">
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {t.common.insightsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t.common.insightsHeading}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'about' })}
                className="min-h-[42px] px-4 py-2 text-xs font-medium border border-neutral-300 dark:border-[#454545] hover:border-amber-500 bg-white dark:bg-[#161616] rounded-control btn-3d cursor-pointer"
              >
                {t.nav.about}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'blog' })}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                <span>{t.common.viewAllInsights}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-7 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-amber-500 rounded-card overflow-hidden flex flex-col card-3d">
              <div className="aspect-video overflow-hidden border-b border-neutral-200 dark:border-[#2E2E2E]">
                <SmartImage
                  src={articles[0].coverImage}
                  alt={articles[0].coverAlt}
                  fallbackTitle={articles[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    {articles[0].topic} · {articles[0].author} · {articles[0].publishedLabel} ·{' '}
                    <span className="font-mono text-amber-600 dark:text-amber-400">{articles[0].readTime}</span>
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold">{articles[0].title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8]">
                    {articles[0].excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-[#262626]">
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: articles[0].id })}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    <span>{t.common.readFullBrief}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-6">
              {articles.slice(1).map((a, bIdx) => {
                const barClass = bIdx % 2 === 0 ? 'border-t-emerald-500' : 'border-t-violet-500';
                const txtClass =
                  bIdx % 2 === 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-violet-600 dark:text-violet-400';
                return (
                  <article
                    key={a.id}
                    className={`flex-1 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 ${barClass} rounded-card p-6 flex flex-col justify-between card-3d`}
                  >
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        {a.topic} · {a.author} · <span className={`font-mono ${txtClass}`}>{a.readTime}</span>
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold">{a.title}</h3>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-[#B8B8B8]">{a.excerpt}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-[#262626] flex items-center justify-between">
                      <span className="text-xs text-neutral-500">{a.publishedLabel}</span>
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'post', articleId: a.id })}
                        className={`min-h-[40px] inline-flex items-center gap-1 text-sm font-semibold ${txtClass} hover:underline cursor-pointer`}
                      >
                        <span>{t.common.readArticle}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactSection
        id="home-contact"
        initialServiceId={selectedContactService}
        initialPlanNote={selectedPlanNote}
      />
    </div>
  );
}

export function ServicesPage({
  initialServiceId,
  onOpenFreeAudit,
}: {
  initialServiceId?: string;
  onOpenFreeAudit: () => void;
}) {
  const { language } = useAgency();
  const services = getServices(language);
  const [selectedId, setSelectedId] = useState(initialServiceId || services[0].id);
  const active = services.find((s) => s.id === selectedId) || services[0];

  useEffect(() => {
    if (initialServiceId) setSelectedId(initialServiceId);
  }, [initialServiceId]);

  return (
    <div className="bg-white dark:bg-[#071224]">
      <section className="bg-[#0B1F44] dark:bg-[#0F2347] text-white border-b border-[#1E3A8A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-blue-200">
              {language === 'hi' ? '8 सेवाएं · संपूर्ण विवरण' : '8 Core Automation & Growth Services · Full Scope'}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight">
              {language === 'hi' ? 'सभी 8 सेवाएं और डिलीवरेबल्स' : 'All 8 Services & Deliverables'}
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenFreeAudit}
            className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn border border-white/20 cursor-pointer self-start"
          >
            {language === 'hi' ? 'फ्री ऑडिट पाएं' : 'Get a Free Audit'}
          </button>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`min-h-[48px] min-w-[220px] lg:min-w-0 lg:w-full text-left p-4 rounded-card border btn-3d shrink-0 cursor-pointer ${
                s.id === active.id
                  ? 'bg-[#1E3A8A] dark:bg-blue-600 text-white border-transparent'
                  : 'bg-slate-50 dark:bg-[#0F2347] border-slate-200 dark:border-[#1E3A5F] hover:border-[#1E3A8A]'
              }`}
            >
              <p className="text-xs font-mono opacity-85">
                {s.index} · {s.startingPrice}
              </p>
              <p className="mt-1 font-display font-bold text-sm sm:text-base">{s.title}</p>
            </button>
          ))}
        </aside>

        <div className="lg:col-span-8 bg-slate-50 dark:bg-[#0F2347] border border-slate-200 dark:border-[#1E3A5F] border-t-4 border-t-[#1E3A8A] dark:border-t-blue-400 rounded-card p-6 sm:p-10 space-y-6 card-3d">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-slate-200 dark:border-[#1E3A5F]">
            <div>
              <p className="text-xs font-mono text-[#1E3A8A] dark:text-blue-300 font-semibold">
                {active.index} · {active.pillar} · {active.turnaround}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1F44] dark:text-white">
                {active.title}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-[#1E40AF] dark:text-blue-300">
                {active.outcomeHighlight}
              </p>
            </div>
            <span className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400">
              {active.startingPrice}
            </span>
          </div>

          <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {active.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-control bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] border-t-2 border-t-amber-500">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {language === 'hi' ? 'समस्या समाधान' : 'Problem Solved'}
              </p>
              <p className="mt-1.5 text-sm">{active.problemSolved}</p>
            </div>
            <div className="p-4 rounded-control bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] border-t-2 border-t-violet-500">
              <p className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                {language === 'hi' ? 'यह सेवा किसके लिए है' : 'Ideal For'}
              </p>
              <p className="mt-1.5 text-sm">{active.idealFor}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-3">
              {language === 'hi' ? 'मुख्य सेवा डिलीवरेबल्स' : 'Included Deliverables'}
            </h3>
            <ul className="space-y-2.5">
              {active.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm">
                  <Check className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo({ page: 'contact', serviceId: active.id })}
              className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
            >
              {language === 'hi' ? 'इस सेवा का प्रस्ताव मांगें' : 'Request Proposal for This Service'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ page: 'project', projectId: active.relatedProjectId })}
              className="min-h-[44px] px-5 py-2.5 text-sm font-semibold border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#111115] rounded-control btn-3d cursor-pointer"
            >
              {language === 'hi' ? 'संबंधित केस स्टडी देखें' : 'View Related Case Study'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const { language, customDemos } = useAgency();
  const projects = [...customDemos, ...getPortfolioProjects(language)];
  const project = projects.find((p) => p.id === projectId) || projects[0];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] py-12 lg:py-16">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'gallery' })}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#1E3A8A] dark:text-blue-300 border border-slate-200 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'गैलरी व लाइव डेमो पर वापस जाएं' : 'Back to Gallery & Demos'}</span>
        </button>

        <div className="space-y-4">
          <p className="text-xs font-semibold multicolor-text inline-block">
            {project.category} · {project.client} · {project.timeframe}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{project.title}</h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div
          className={`overflow-hidden rounded-card border border-neutral-200 dark:border-[#333333] border-t-4 border-t-cyan-500 card-3d ${
            project.id === 'devidass-bakery-saas' ||
            project.id === 'shivay-clinic-ai' ||
            project.id === 'shivay-gym-ai' ||
            project.id === 'yash-cloth-house-web'
              ? `aspect-[9/16] max-w-sm mx-auto ${
                  project.id === 'shivay-gym-ai'
                    ? 'bg-[#07152e]'
                    : project.id === 'devidass-bakery-saas'
                      ? 'bg-[#14151a]'
                      : project.id === 'yash-cloth-house-web'
                        ? 'bg-[#0c261f]'
                        : 'bg-[#f0f5fb] dark:bg-[#0e1726]'
                }`
              : 'aspect-video'
          }`}
        >
          <SmartImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className={`w-full h-full ${
              project.id === 'devidass-bakery-saas' ||
              project.id === 'shivay-clinic-ai' ||
              project.id === 'shivay-gym-ai' ||
              project.id === 'yash-cloth-house-web'
                ? 'object-contain'
                : 'object-cover'
            }`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-card bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-emerald-500 card-3d">
            <p className="text-xs text-neutral-500">{project.metricLabel}</p>
            <p className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{project.metricValue}</p>
          </div>
          <div className="p-6 rounded-card bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-amber-500 card-3d">
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              {language === 'hi' ? 'चुनौती' : 'Challenge'}
            </p>
            <p className="mt-2 text-sm">{project.challenge}</p>
          </div>
          <div className="p-6 rounded-card bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-violet-500 card-3d">
            <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
              {language === 'hi' ? 'समाधान' : 'Solution'}
            </p>
            <p className="mt-2 text-sm">{project.solution}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-control multicolor-btn"
            >
              <span>{language === 'hi' ? 'लाइव वेबसाइट खोलें' : 'Visit Live Website'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.demoRoute && (
            <button
              type="button"
              onClick={() => navigateTo(project.demoRoute!)}
              className="min-h-[48px] px-5 py-3 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
            >
              {language === 'hi' ? 'लाइव इंटरैक्टिव डेमो खोलें' : 'Launch Interactive Live Demo'}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigateTo({ page: 'contact', serviceId: project.recommendedServiceId })}
            className="min-h-[48px] px-5 py-3 text-sm font-semibold border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#161616] rounded-control btn-3d cursor-pointer"
          >
            {language === 'hi' ? 'ऐसा सिस्टम अपने बिज़नेस के लिए बनवाएं' : 'Build Something Similar'}
          </button>
        </div>
      </div>
    </div>
  );
}

type UnifiedGalleryCard = {
  id: string;
  kind: 'demo' | 'media';
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
  location: string;
  linkedPage: RouteState;
  linkedLabel: string;
  metricValue?: string;
  metricLabel?: string;
  timeframe?: string;
  demoRoute?: RouteState;
  liveUrl?: string;
  isVerticalBanner?: boolean;
  sourceDemo?: ProjectCaseStudy;
};

export function GalleryPage({
  onOpenAddDemo,
}: {
  onOpenAddDemo: (editing?: ProjectCaseStudy, defaultCategory?: string) => void;
}) {
  const { language, customDemos, deleteCustomDemo } = useAgency();
  const projects = getPortfolioProjects(language);
  const studioMedia = getGalleryMedia(language);
  const [cat, setCat] = useState('All');
  const [viewMode, setViewMode] = useState<'all' | 'demos' | 'media'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const verticalProjectIds = new Set([
    'devidass-bakery-saas',
    'shivay-clinic-ai',
    'shivay-gym-ai',
    'yash-cloth-house-web',
  ]);

  const projectCards: UnifiedGalleryCard[] = [...customDemos, ...projects].map((project) => ({
    id: project.id,
    kind: 'demo',
    src: project.image,
    alt: project.imageAlt,
    title: project.title,
    caption: project.summary,
    category: project.category,
    location: project.client,
    linkedPage: { page: 'project', projectId: project.id },
    linkedLabel: language === 'hi' ? 'पूरी केस स्टडी देखें' : 'View Case Study',
    metricValue: project.metricValue,
    metricLabel: project.metricLabel,
    timeframe: project.timeframe,
    demoRoute: project.demoRoute,
    liveUrl: project.liveUrl,
    isVerticalBanner: Boolean(project.isCustomDemo || verticalProjectIds.has(project.id)),
    sourceDemo: project.isCustomDemo ? project : undefined,
  }));

  const mediaCards: UnifiedGalleryCard[] = studioMedia.map((item) => ({
    id: item.id,
    kind: 'media',
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    category: item.category,
    location: item.location,
    linkedPage: item.linkedPage,
    linkedLabel: item.linkedLabel,
  }));

  const combinedItems: UnifiedGalleryCard[] = [...projectCards, ...mediaCards];

  const totalCount = combinedItems.length;
  const demoCount = projectCards.length;
  const mediaCount = mediaCards.length;

  const filters = [
    {
      id: 'All',
      label: language === 'hi' ? `सभी सेवाएं (${totalCount})` : `All Services (${totalCount})`,
    },
    ...SERVICE_DEMO_CATEGORIES.map((svc) => ({
      id: svc.id,
      label: language === 'hi' ? svc.labelHi : svc.labelEn,
    })),
  ];

  const visible = combinedItems.filter((item) => {
    const matchesCat = cat === 'All' || item.category === cat;
    const matchesView =
      viewMode === 'all' ||
      (viewMode === 'demos' && item.kind === 'demo') ||
      (viewMode === 'media' && item.kind === 'media');
    return matchesCat && matchesView;
  });

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null || visible.length === 0 ? null : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null || visible.length === 0 ? null : (i - 1 + visible.length) % visible.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visible.length]);

  const activeImg = lightboxIdx !== null ? visible[lightboxIdx] : null;

  const quickPortals: { label: string; route?: RouteState; href?: string }[] = [
    { label: 'AI Live Voice Agent', route: { page: 'live-agent' } },
    { label: 'Devidass Bakery SaaS', route: { page: 'bakery' } },
    { label: 'Shivay Clinic AI', route: { page: 'medical' } },
    { label: 'Shivay Gym AI', route: { page: 'gym' } },
    { label: 'BakeFlow Counter SaaS', route: { page: 'bakeflow' } },
    { label: 'AI Chat Widget Demo', route: { page: 'widget-demo' } },
    { label: 'Yash Cloth House Live', href: 'https://yashcloth.vercel.app/' },
  ];

  const getMediaSurfaceClass = (item: UnifiedGalleryCard) => {
    if (item.id === 'shivay-gym-ai') return 'bg-[#07152e]';
    if (item.id === 'devidass-bakery-saas') return 'bg-[#14151a]';
    if (item.id === 'shivay-clinic-ai') return 'bg-[#f0f5fb] dark:bg-[#0e1726]';
    if (item.id === 'yash-cloth-house-web') return 'bg-[#0c261f]';
    if (item.id === 'gal-crest') return 'bg-[#F5F5F5]';
    return 'bg-slate-200 dark:bg-[#071224]';
  };

  return (
    <div className="bg-white dark:bg-[#071224]">
      <section className="bg-[#0B1F44] dark:bg-[#0F2347] text-white border-b border-blue-900/40 dark:border-[#1E3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-200">
                {language === 'hi'
                  ? 'लाइव SaaS डेमो · वेबसाइट पोर्टफोलियो व स्टूडियो गैलरी'
                  : 'Live SaaS Demos · Client Websites & Studio Gallery'}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold">
                {language === 'hi'
                  ? 'Shivay लाइव डेमो व वर्क गैलरी'
                  : 'Shivay Live Demos & Work Gallery'}
              </h1>
              <p className="mt-3 text-base text-blue-100/90">
                {language === 'hi'
                  ? 'सभी लाइव SaaS पोर्टल, क्लाइंट वेबसाइट्स, केस स्टडीज़ और स्टूडियो ब्लूप्रिंट एक ही जगह देखें, या किसी भी सर्विस में अपना नया डेमो जोड़ें।'
                  : 'Explore all interactive SaaS portals, live client websites, case studies, and studio blueprints in one unified gallery — or upload your own demo under any service.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAddDemo(undefined, cat !== 'All' ? cat : undefined)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'hi' ? 'अपना डेमो जोड़ें' : 'Add My Demo Work'}</span>
            </button>
          </div>

          {/* 1-Click Interactive Portals Strip */}
          <div className="pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/90 mb-2">
              {language === 'hi' ? '1-क्लिक लाइव इंटरैक्टिव पोर्टल खोलें' : 'Launch Interactive Live Portals'}
            </p>
            <div className="flex flex-wrap gap-2">
              {quickPortals.map((portal) =>
                portal.href ? (
                  <a
                    key={portal.label}
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-blue-300/30 rounded-control transition-colors"
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={portal.label}
                    type="button"
                    onClick={() => portal.route && navigateTo(portal.route)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-blue-300/30 rounded-control transition-colors cursor-pointer"
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* View Mode + Service Filters */}
          <div className="flex flex-col gap-3">
            <div
              role="group"
              aria-label="Filter by gallery type"
              className="inline-flex flex-wrap gap-1.5 p-1 bg-[#07152E] dark:bg-[#071224] border border-blue-400/25 rounded-control self-start"
            >
              {[
                {
                  id: 'all' as const,
                  label: language === 'hi' ? `सब कुछ (${totalCount})` : `All (${totalCount})`,
                },
                {
                  id: 'demos' as const,
                  label:
                    language === 'hi'
                      ? `लाइव डेमो व वेबसाइट (${demoCount})`
                      : `Live Demos & Websites (${demoCount})`,
                },
                {
                  id: 'media' as const,
                  label:
                    language === 'hi'
                      ? `स्टूडियो व ब्लूप्रिंट (${mediaCount})`
                      : `Studio & Blueprints (${mediaCount})`,
                },
              ].map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setViewMode(tab.id);
                      setLightboxIdx(null);
                    }}
                    aria-pressed={active}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-control transition-transform active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0B1F44] font-bold shadow-xs'
                        : 'text-blue-100/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filter gallery by service"
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#07152E] dark:bg-[#071224] border border-blue-400/20 rounded-control self-start"
            >
              {filters.map((f) => {
                const active = cat === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setCat(f.id);
                      setLightboxIdx(null);
                    }}
                    aria-pressed={active}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-control transition-transform active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-[#1E3A8A] dark:bg-blue-600 text-white font-semibold shadow-xs ring-1 ring-blue-400/50'
                        : 'text-blue-100/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-6">
        {visible.length === 0 ? (
          <div className="md:col-span-12 p-10 text-center rounded-card bg-slate-50 dark:bg-[#0F2347] border border-slate-200 dark:border-[#1E3A5F] space-y-4">
            <p className="font-display text-xl font-bold text-[#0B1F44] dark:text-white">
              {language === 'hi'
                ? 'इस फ़िल्टर में अभी कोई डेमो नहीं है'
                : 'No demos matched under this filter yet'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              {language === 'hi'
                ? 'नीचे क्लिक करके इस सर्विस के लिए अपना पहला डेमो जोड़ें या सभी आइटम देखें।'
                : 'Upload your first project preview or live link for this service, or switch back to All.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setCat('All');
                  setViewMode('all');
                }}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control bg-white dark:bg-[#071224] text-[#0B1F44] dark:text-white cursor-pointer"
              >
                {language === 'hi' ? 'सभी दिखाएं' : 'Show All Work'}
              </button>
              <button
                type="button"
                onClick={() => onOpenAddDemo(undefined, cat !== 'All' ? cat : undefined)}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'hi' ? 'इस सर्विस में डेमो जोड़ें' : 'Add Demo to This Service'}</span>
              </button>
            </div>
          </div>
        ) : (
          visible.map((item, idx) => {
            const isSpecialBlueprint = item.id === 'gal-crest' || item.id.startsWith('gal-bp-');
            const isCustom = Boolean(item.sourceDemo);
            const borderTop =
              idx % 2 === 0
                ? 'border-t-[#1E3A8A] dark:border-t-blue-400'
                : 'border-t-blue-600 dark:border-t-cyan-400';

            return (
              <figure
                key={item.id}
                className={`md:col-span-6 bg-slate-50 dark:bg-[#0F2347] border border-slate-200 dark:border-[#1E3A5F] border-t-2 ${borderTop} rounded-card overflow-hidden flex flex-col justify-between card-3d`}
              >
                <div
                  className={`relative ${
                    item.isVerticalBanner
                      ? 'aspect-[9/16] max-h-[460px] mx-auto w-full'
                      : 'aspect-4/3'
                  } overflow-hidden border-b border-slate-200 dark:border-[#1E3A5F] ${getMediaSurfaceClass(
                    item
                  )}`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className={`w-full h-full ${
                      item.isVerticalBanner
                        ? 'object-contain'
                        : isSpecialBlueprint
                          ? 'object-contain p-3'
                          : 'object-cover'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="min-h-[40px] absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'फुल साइज़' : 'Full Size'}</span>
                  </button>
                </div>

                <figcaption className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#1E3A8A] dark:text-blue-300">
                        {isCustom && (
                          <span className="font-bold mr-1.5">
                            {language === 'hi' ? 'मेरा डेमो ·' : 'My Demo ·'}
                          </span>
                        )}
                        {item.category} · {item.location}
                      </p>

                      {item.sourceDemo && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenAddDemo(item.sourceDemo)}
                            className="min-h-[34px] px-2 inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-blue-300 hover:underline cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>{language === 'hi' ? 'बदलें' : 'Edit'}</span>
                          </button>
                          {confirmDeleteId === item.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                deleteCustomDemo(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="min-h-[34px] px-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                            >
                              {language === 'hi' ? 'हटाएं (Confirm)' : 'Confirm Delete'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              aria-label="Delete demo"
                              className="min-h-[34px] w-8 inline-flex items-center justify-center text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1F44] dark:text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.caption}
                    </p>

                    {item.metricValue && (
                      <div className="pt-3 border-t border-slate-200 dark:border-[#1E3A5F] flex items-baseline justify-between gap-3">
                        <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#1E3A8A] dark:text-blue-300">
                          {item.metricValue}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                          {item.metricLabel}
                          {item.timeframe ? ` · ${item.timeframe}` : ''}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-[#1E3A5F] flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTo(item.linkedPage)}
                      className="min-h-[40px] inline-flex items-center text-xs font-semibold text-[#1E3A8A] dark:text-blue-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {item.linkedLabel}
                    </button>

                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white btn-3d whitespace-nowrap"
                      >
                        <span>
                          {language === 'hi' ? 'लाइव वेबसाइट खोलें' : 'Visit Live Website'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : item.demoRoute ? (
                      <button
                        type="button"
                        onClick={() => navigateTo(item.demoRoute!)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white btn-3d whitespace-nowrap cursor-pointer"
                      >
                        <span>{language === 'hi' ? 'लाइव डेमो खोलें' : 'Open Live Demo'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </figcaption>
              </figure>
            );
          })
        )}
      </section>

      {activeImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={(e) => e.target === e.currentTarget && setLightboxIdx(null)}
        >
          <div className="relative w-full max-w-4xl bg-white dark:bg-[#0F2347] rounded-card overflow-hidden border border-slate-700">
            <div className="p-4 flex items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1E3A5F]">
              <p className="font-display font-bold text-[#0B1F44] dark:text-white truncate">
                {activeImg.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="w-9 h-9 inline-flex items-center justify-center rounded-control border border-slate-300 dark:border-[#1E3A5F] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <SmartImage
                src={activeImg.src}
                alt={activeImg.alt}
                fallbackTitle={activeImg.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AboutPage() {
  const { language } = useAgency();
  const pillars =
    language === 'hi'
      ? [
          {
            index: '01',
            title: 'सर्च और लोकल विज़िबिलिटी पहले',
            description:
              'हर प्रोजेक्ट की शुरुआत मोबाइल स्पीड, On-Page SEO और Google Business Profile ऑप्टिमाइजेशन से होती है ताकि खरीदार आपको पहले खोजें।',
          },
          {
            index: '02',
            title: 'एकीकृत ब्रांड और कंटेंट सिस्टम',
            description:
              'बिखरी पोस्ट्स की जगह लोगो, ब्रोशर, रील्स स्क्रिप्ट, थंबनेल और मासिक कंटेंट कैलेंडर का पूरा ब्रांड ढांचा तैयार करते हैं।',
          },
          {
            index: '03',
            title: '24/7 WhatsApp और AI ChatBot ऑटोमेशन',
            description:
              'WhatsApp कैटलॉग और Daily Enquiry ChatBots सुनिश्चित करते हैं कि कोई भी ग्राहक पूछताछ बिना उत्तर के न रहे।',
          },
        ]
      : [
          {
            index: '01',
            title: 'Search & Local Discovery First',
            description:
              'Every engagement begins with mobile speed, On-Page SEO, and Google Business Profile optimization matched to local buyer search intent.',
          },
          {
            index: '02',
            title: 'Cohesive Brand & Content Systems',
            description:
              'Instead of ad-hoc posts, we establish unified brand guidelines, brochures, scripted Reels calendars, and executive templates.',
          },
          {
            index: '03',
            title: '24/7 WhatsApp & AI ChatBot Automation',
            description:
              'WhatsApp Business catalogs, Daily Enquiry ChatBots, and automated follow-ups ensure interested prospects receive instant answers.',
          },
        ];

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium opacity-75">
              {language === 'hi' ? 'हमारे बारे में' : 'About Us'} · {AGENCY_INFO.regionalOrigin}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold">
              {language === 'hi' ? 'डिजिटल ग्रोथ, ऑटोमेशन द्वारा सफलता' : AGENCY_INFO.slogan}
            </h1>
            <p className="mt-4 text-base sm:text-lg opacity-85 max-w-2xl leading-relaxed">
              {language === 'hi'
                ? 'Shivay Growth Studio सोशल मीडिया, कंटेंट क्रिएशन, वेब इंजीनियरिंग और AI ChatBot ऑटोमेशन को जोड़कर हर बिज़नेस के लिए नियमित ग्राहक लीड्स बनाती है।'
                : 'Shivay Digital Marketing Agency pairs performance strategy, web engineering, and conversational automation to build predictable inbound pipelines.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-card overflow-hidden border border-neutral-700 dark:border-[#D4D4D4] bg-[#F5F5F5] p-2">
              <SmartImage
                src={AGENCY_MEDIA.officialLogoPng}
                alt="SHIVAY GROWTH STUDIO official crest"
                fallbackTitle="SHIVAY GROWTH STUDIO"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-card border border-neutral-200 dark:border-[#333333] min-h-[280px]">
            <SmartImage
              src={AGENCY_MEDIA.teamStrategy}
              alt="Shivay Digital Kashipur strategy session"
              fallbackTitle="Shivay Digital Kashipur"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <p className="text-xs font-medium text-neutral-500">
                {language === 'hi' ? 'काशीपुर से शुरुआत · पूरे भारत में डिलीवरी' : 'Kashipur Roots · Pan-India Delivery'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {language === 'hi'
                  ? 'केवल दिखावे नहीं, वास्तविक ग्राहक लीड और मापने योग्य ग्रोथ।'
                  : 'Built for measurable customer acquisition, not vanity impressions.'}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {AGENCY_INFO.fullName} ({AGENCY_INFO.addressLine1}, {AGENCY_INFO.regionalOrigin}) —{' '}
                {language === 'hi'
                  ? 'हम बिज़नेस मालिकों के साथ सीधे काम करते हैं ताकि वेबसाइट, WhatsApp, Google बिज़नेस और रील्स एक साथ मिलकर दैनिक ग्राहक लीड्स दें।'
                  : 'we work directly with business owners so websites, WhatsApp catalogs, Google Business Profiles, and Reels operate as one unified sales engine.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'services' })}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                {language === 'hi' ? 'सभी 8 सेवाएं देखें' : 'Explore All 8 Services'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'gallery' })}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#161616] rounded-control btn-3d cursor-pointer"
              >
                {language === 'hi' ? 'स्टूडियो गैलरी व ब्लूप्रिंट्स' : 'Explore Studio Gallery'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, pIdx) => {
            const pStyle = [
              { top: 'border-t-cyan-500', num: 'text-cyan-600 dark:text-cyan-400' },
              { top: 'border-t-emerald-500', num: 'text-emerald-600 dark:text-emerald-400' },
              { top: 'border-t-amber-500', num: 'text-amber-600 dark:text-amber-400' },
            ][pIdx % 3];
            return (
              <div
                key={p.index}
                className={`p-6 rounded-card bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 ${pStyle.top} card-3d space-y-2`}
              >
                <p className={`font-mono text-xs font-bold ${pStyle.num}`}>{p.index}</p>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function BlogPage() {
  const { language } = useAgency();
  const articles = getBlogArticles(language);

  return (
    <div className="bg-white dark:bg-[#0A0A0A] py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl pb-8 border-b border-neutral-200 dark:border-[#262626]">
          <p className="text-xs font-medium text-neutral-500">
            {language === 'hi' ? 'नॉलेज बेस और गाइड्स' : 'Knowledge Base & Guides'}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
            {language === 'hi' ? 'व्यवसायों के लिए व्यावहारिक ग्रोथ प्लेबुक' : 'Practical Digital Growth Playbooks'}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, aIdx) => {
            const aStyle = [
              { top: 'border-t-amber-500', txt: 'text-amber-600 dark:text-amber-400' },
              { top: 'border-t-emerald-500', txt: 'text-emerald-600 dark:text-emerald-400' },
              { top: 'border-t-violet-500', txt: 'text-violet-600 dark:text-violet-400' },
            ][aIdx % 3];
            return (
              <article
                key={a.id}
                className={`bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 ${aStyle.top} rounded-card overflow-hidden flex flex-col justify-between card-3d`}
              >
                <div>
                  <div className="aspect-4/3 overflow-hidden border-b border-neutral-200 dark:border-[#2E2E2E]">
                    <SmartImage
                      src={a.coverImage}
                      alt={a.coverAlt}
                      fallbackTitle={a.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-neutral-500">
                      {a.topic} · <span className={`font-mono ${aStyle.txt}`}>{a.readTime}</span>
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold">{a.title}</h2>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-[#B8B8B8]">{a.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: a.id })}
                    className={`min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold ${aStyle.txt} hover:underline cursor-pointer`}
                  >
                    <span>{language === 'hi' ? 'पूरा लेख पढ़ें' : 'Read Full Article'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ArticleDetailPage({ articleId }: { articleId: string }) {
  const { language } = useAgency();
  const articles = getBlogArticles(language);
  const article = articles.find((a) => a.id === articleId) || articles[0];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'blog' })}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400 border border-neutral-200 dark:border-[#333333] rounded-control btn-3d cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'सभी लेखों पर वापस जाएं' : 'Back to Knowledge Base'}</span>
        </button>

        <div className="space-y-3">
          <p className="text-xs font-semibold multicolor-text inline-block">
            {article.topic} · {article.author} · {article.publishedLabel} · {article.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{article.title}</h1>
        </div>

        <div className="aspect-video overflow-hidden rounded-card border border-neutral-200 dark:border-[#333333] border-t-4 border-t-amber-500 card-3d">
          <SmartImage
            src={article.coverImage}
            alt={article.coverAlt}
            fallbackTitle={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          {article.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-display text-xl font-bold">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base text-neutral-700 dark:text-[#D4D4D4] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-[#2E2E2E]">
          <button
            type="button"
            onClick={() => navigateTo({ page: 'services', serviceId: article.relatedServiceId })}
            className="min-h-[48px] px-5 py-3 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
          >
            {language === 'hi' ? 'संबंधित सेवा विवरण देखें' : 'View Related Service Scope'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ docId }: { docId: 'privacy' | 'terms' | 'cookies' | 'accessibility' }) {
  const { language } = useAgency();
  const docs = getLegalDocs(language);
  const doc = docs[docId] || docs.privacy;

  return (
    <div className="bg-white dark:bg-[#0A0A0A] py-14 lg:py-20">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-medium text-neutral-500">{doc.updated}</p>
        <h1 className="font-display text-3xl font-bold">{doc.title}</h1>
        <div className="space-y-4">
          {doc.body.map((paragraph) => (
            <p key={paragraph} className="text-base text-neutral-700 dark:text-[#D4D4D4] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
