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
  ChevronDown,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
  SERVICE_DEMO_CATEGORIES,
  buildWhatsAppHref,
  getApproachSteps,
  getBlogArticles,
  getFaqs,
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
  const { language, designTemplate, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const t = getTranslations(language);
  const services = getServices(language);
  const testimonials = getTestimonials(language);
  const articles = getBlogArticles(language);
  const packages = getPricingPackages(language);
  const approachSteps = getApproachSteps(language);
  const faqs = getFaqs(language);

  const [tIdx, setTIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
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
          { value: '₹450', label: 'क्विक स्टार्ट पैकेज', detail: '24–48 घंटे में लाइव डिलीवरी' },
          { value: '24/7', label: 'AI चैटबॉट सपोर्ट', detail: 'हिंदी, हिंग्लिश व English' },
          { value: '15 KM', label: 'जिओ-टारगेटेड लीड्स', detail: 'Meta व Google Ads फोकस' },
          { value: 'Instant', label: 'WhatsApp + CRM सिंक', detail: 'ज़ीरो मैनुअल डेटा एंट्री' },
        ]
      : language === 'hing'
        ? [
            { value: '₹450', label: 'Quick Start Shuruat', detail: '24–48 Hours Me Live Delivery' },
            { value: '24/7', label: 'AI Chatbot Support', detail: 'Hindi, Hinglish aur English' },
            { value: '15 KM', label: 'Local Geo-Targeted Ads', detail: 'Aapke Area ke Real Buyers' },
            { value: 'Instant', label: 'WhatsApp + CRM Sync', detail: 'Zero Manual Data Entry' },
          ]
        : [
            { value: '₹450', label: 'Packages Starting From', detail: 'Fast 24–48h Turnaround' },
            { value: '24/7', label: 'Automated AI Support', detail: 'Hindi, Hinglish & English' },
            { value: '15 KM', label: 'Geo-Targeted Lead Gen', detail: 'High-Intent Local Ads' },
            { value: 'Instant', label: 'WhatsApp + CRM Sync', detail: 'Zero Manual Data Entry' },
          ];

  const heroActions = (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
        <button
          type="button"
          onClick={onOpenFreeAudit}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-[15px] sm:text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
        >
          <span>{t.hero.freeAuditBtn}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('services-grid')}
          className={`w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] sm:text-sm font-semibold rounded-control btn-3d cursor-pointer ${
            isSaffron
              ? 'text-orange-950 dark:text-emerald-100 bg-orange-50/90 dark:bg-[#0D2118] border border-orange-300/80 dark:border-emerald-700/60 hover:border-orange-500'
              : 'text-[#0B1F44] dark:text-blue-200 bg-slate-100 dark:bg-[#0F2347] border border-slate-300 dark:border-[#1E3A5F] hover:border-[#1E3A8A]'
          }`}
        >
          <span>{t.hero.exploreServicesBtn}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[15px] sm:text-sm">
        <button
          type="button"
          onClick={onOpenLiveAdvisor}
          className={`min-h-[40px] inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-4 cursor-pointer text-left ${
            isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-[#1E3A8A] dark:text-blue-300'
          }`}
        >
          <span>{t.liveAdvisor.triggerLabel}</span>
        </button>
        <a
          href={routeToHash({ page: 'gallery' })}
          className="min-h-[40px] inline-flex items-center font-semibold text-slate-700 dark:text-slate-200 hover:underline underline-offset-4"
        >
          {t.hero.viewGalleryBtn}
        </a>
        <a
          href="#pricing"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('pricing');
          }}
          className="min-h-[40px] inline-flex items-center font-medium text-slate-700 dark:text-slate-300 hover:underline underline-offset-4"
        >
          {language === 'hi' ? 'प्राइसिंग (₹450 से)' : language === 'hing' ? 'Pricing (₹450 se)' : 'Pricing (From ₹450)'}
        </a>
      </div>
    </div>
  );

  const crestLockup = (
    <div className="flex items-center gap-3">
      <div
        className={`w-12 h-12 rounded-control overflow-hidden border bg-[#F5F5F5] shrink-0 icon-3d ${
          isSaffron ? 'border-orange-500/65' : 'border-cyan-400/55'
        }`}
      >
        <SmartImage
          src={AGENCY_MEDIA.officialLogoPng}
          alt="SHIVAY GROWTH STUDIO crest"
          fallbackTitle="SHIVAY"
          className="w-full h-full object-contain p-0.5"
        />
      </div>
      <div>
        <p className="text-[13px] sm:text-xs font-bold text-[#0A0A0A] dark:text-[#F5F5F5] leading-snug">
          {t.hero.crestTitle}
        </p>
        <p className="text-[13px] sm:text-xs text-neutral-600 dark:text-[#A3A3A3] leading-snug">{t.hero.crestSubtitle}</p>
      </div>
    </div>
  );

  return (
    <div>
      {/* HERO SECTION (3D SPATIAL STAGE + MULTI-GRADIENT MESH) */}
      <section className="py-8 sm:py-12 lg:py-16 hero-3d-mesh hero-3d-stage transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {designTemplate === 'editorial' ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-neutral-200 dark:border-[#262626]">
                <div className="lg:col-span-7 space-y-5">
                  {crestLockup}
                  <h1
                    className="font-display text-[clamp(1.85rem,6.5vw,4.25rem)] font-bold leading-[1.14] sm:leading-[1.04] tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.hero.headline}
                  </h1>
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <p className="text-[15px] sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed">
                    {t.hero.subheadline}
                  </p>
                  {heroActions}
                </div>
              </div>
              <div
                className={`aspect-video lg:aspect-[21/9] overflow-hidden rounded-card border surface-3d-gradient card-3d ${
                  isSaffron
                    ? 'border-orange-300/70 dark:border-emerald-500/35'
                    : 'border-violet-300/60 dark:border-violet-500/30'
                }`}
              >
                <SmartImage
                  src={AGENCY_MEDIA.heroStudio}
                  alt="Shivay Digital Agency studio workspace"
                  fallbackTitle="Shivay Digital Agency Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : designTemplate === 'swiss' ? (
            <div
              className={`rounded-card overflow-hidden border surface-3d-gradient card-3d ${
                isSaffron
                  ? 'border-orange-300/70 dark:border-emerald-500/35'
                  : 'border-violet-300/60 dark:border-violet-500/30'
              }`}
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x items-stretch ${
                  isSaffron
                    ? 'divide-orange-300/45 dark:divide-emerald-500/25'
                    : 'divide-violet-300/40 dark:divide-violet-500/25'
                }`}
              >
                <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    {crestLockup}
                    <h1
                      className="font-display text-[clamp(1.85rem,6.2vw,3.9rem)] font-bold leading-[1.14] sm:leading-[1.04] tracking-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      {t.hero.headline}
                    </h1>
                    <p className="text-[15px] sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[54ch]">
                      {t.hero.subheadline}
                    </p>
                  </div>
                  {heroActions}
                </div>
                <div className="lg:col-span-5 flex items-center justify-center p-4 band-3d-gradient">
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
                    className="mt-5 font-display text-[clamp(1.85rem,6.2vw,3.85rem)] font-bold leading-[1.15] sm:leading-[1.05] tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.hero.headline}
                  </h1>
                  <p className="mt-4 text-[15px] sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[56ch]">
                    {t.hero.subheadline}
                  </p>
                </div>
                <div className="mt-8">{heroActions}</div>
              </div>
              <div className="lg:col-span-6 flex items-center justify-center relative py-2">
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute -bottom-2 w-[260px] h-7 rounded-full blur-xl opacity-55 ${
                    isSaffron
                      ? 'bg-gradient-to-r from-orange-500/60 via-amber-400/40 to-emerald-600/60'
                      : 'bg-gradient-to-r from-cyan-500/55 via-violet-500/50 to-pink-500/55'
                  }`}
                />
                <div
                  className={`relative w-full max-w-[330px] sm:max-w-[380px] p-1.5 rounded-card float-3d-frame ${
                    isSaffron
                      ? 'bg-gradient-to-br from-orange-400 via-amber-300 to-emerald-600'
                      : 'bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500'
                  }`}
                >
                  <div className="w-full aspect-[9/16] overflow-hidden rounded-[14px] bg-[#09181c] border border-white/20">
                    <SmartImage
                      src="/src/assets/images/hero_vertical_916_1796794274341.jpg"
                      alt="Shivay Growth Studio — Driving Predictable Business Growth"
                      fallbackTitle="Shivay Growth Studio"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* KPI STRIP */}
          <div
            className={
              designTemplate === 'swiss'
                ? `grid grid-cols-2 lg:grid-cols-4 border-x border-b divide-y lg:divide-y-0 divide-x ${
                    isSaffron
                      ? 'border-orange-200 dark:border-emerald-800/60 divide-orange-200 dark:divide-emerald-800/60'
                      : 'border-slate-300 dark:border-[#1E3A5F] divide-slate-300 dark:divide-[#1E3A5F]'
                  }`
                : `mt-12 pt-8 border-t grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 ${
                    isSaffron
                      ? 'border-orange-200/80 dark:border-emerald-800/60'
                      : 'border-slate-200 dark:border-[#243B6B]'
                  }`
            }
          >
            {kpis.map((kpi, idx) => {
              const topBorders = isSaffron
                ? ['border-t-orange-500', 'border-t-emerald-600', 'border-t-amber-500', 'border-t-green-600']
                : ['border-t-cyan-500', 'border-t-violet-500', 'border-t-pink-500', 'border-t-amber-500'];
              return (
                <div
                  key={kpi.label}
                  className={
                    designTemplate === 'swiss'
                      ? `p-4 sm:p-6 space-y-1 border-t-4 ${topBorders[idx % 4]}`
                      : `p-4 sm:p-5 rounded-card surface-3d-gradient border border-t-4 ${
                          isSaffron
                            ? 'border-orange-200/75 dark:border-emerald-800/60'
                            : 'border-slate-200 dark:border-[#243B6B]'
                        } ${topBorders[idx % 4]} card-3d space-y-1`
                  }
                >
                  <p className="font-mono tabular-nums text-xl sm:text-3xl font-bold tracking-tight multicolor-text">
                    {kpi.value}
                  </p>
                  <p className="text-[14px] sm:text-sm font-semibold text-[#0B1F44] dark:text-white leading-snug">{kpi.label}</p>
                  <p className="text-[13px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug">{kpi.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <TrustSection />

      {/* 8 SERVICES — 4x2 3D MULTI-GRADIENT IMPACT GRID */}
      <section id="services-grid" className="hero-3d-mesh transition-colors">
        <div
          className={
            designTemplate === 'editorial'
              ? `surface-3d-gradient border-b ${
                  isSaffron ? 'border-orange-200/80 dark:border-emerald-800/60' : 'border-slate-200 dark:border-[#243B6B]'
                }`
              : `band-3d-gradient text-white border-b ${
                  isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'
                }`
          }
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className={
                  designTemplate === 'editorial'
                    ? 'text-[13px] sm:text-xs font-medium text-slate-500 dark:text-slate-300'
                    : isSaffron
                      ? 'text-[13px] sm:text-xs font-medium text-orange-200'
                      : 'text-[13px] sm:text-xs font-medium text-cyan-300'
                }
              >
                {t.common.servicesEyebrow}
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.common.servicesHeading}
              </h2>
            </div>
            <a
              href={routeToHash({ page: 'services' })}
              className={`inline-flex items-center gap-1.5 text-[15px] sm:text-sm font-semibold hover:underline underline-offset-4 self-start md:self-auto ${
                designTemplate === 'editorial' ? 'text-accent-ink' : 'text-white'
              }`}
            >
              <span>{t.common.exploreAllServices}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, sIdx) => {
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
              const iconGradients = [
                'from-cyan-500 to-blue-600 border-t-cyan-500',
                'from-violet-500 to-fuchsia-600 border-t-violet-500',
                'from-pink-500 to-rose-600 border-t-pink-500',
                'from-amber-500 to-orange-600 border-t-amber-500',
              ][sIdx % 4];
              const topCls = iconGradients.split(' ').pop() || 'border-t-cyan-500';
              const gradCls = iconGradients.replace(topCls, '').trim();
              const isHi = language === 'hi';
              const serviceBannerMap: Record<string, { src: string; aspectClass: string }> = {
                'ai-chatbots-automation': {
                  src: '/assets/aistudio/IMG_20261211_002722_412134b3.png',
                  aspectClass: 'aspect-video',
                },
                'high-speed-websites': {
                  src: '/src/assets/images/service_05_vertical_1796742911447.jpg',
                  aspectClass: 'aspect-[9/16]',
                },
                'google-business-gbp': {
                  src: '/src/assets/images/service_04_vertical_1796742911829.jpg',
                  aspectClass: 'aspect-[9/16]',
                },
                'whatsapp-business-setup': {
                  src: '/src/assets/images/service_03_vertical_1796742909650.jpg',
                  aspectClass: 'aspect-[9/16]',
                },
                'content-branding': {
                  src: '/src/assets/images/service_02_vertical_1796742910506.jpg',
                  aspectClass: 'aspect-[9/16]',
                },
                'social-media-management': {
                  src: '/src/assets/images/service_01_vertical_1796742911280.jpg',
                  aspectClass: 'aspect-[9/16]',
                },
              };
              const serviceBanner = serviceBannerMap[service.id];
              const highlightsMap: Record<string, { title: string; desc: string }[]> = {
                'ai-chatbots-automation': [
                  { title: isHi ? 'कस्टम नॉलेज बेस' : 'Custom Knowledge Base', desc: isHi ? 'मेन्यू, रेट्स और FAQ' : 'Menus, rates & FAQs' },
                  { title: isHi ? 'फ्लोटिंग चैट विजेट' : 'Floating Chat Widget', desc: isHi ? 'वेबसाइट पर आसान चैट' : 'Easy website chatbox' },
                  { title: isHi ? 'द्विभाषी सपोर्ट' : 'Bilingual Support', desc: isHi ? 'हिंदी, हिंग्लिश व इंग्लिश' : 'Natural replies' },
                  { title: isHi ? 'WhatsApp लीड्स' : 'WhatsApp Lead Capture', desc: isHi ? 'सीधे WhatsApp पर' : 'Direct to WhatsApp' },
                ],
                'high-speed-websites': [
                  { title: isHi ? '2 सेकंड लोड' : 'Sub-2s Speed', desc: isHi ? 'बिजلي जैसी तेज़' : 'Lightning fast' },
                  { title: isHi ? 'WhatsApp कार्ट' : 'WhatsApp Cart', desc: isHi ? 'डायरेक्ट ऑर्डर' : 'Instant orders' },
                  { title: isHi ? 'UPI पेमेंट' : 'UPI Payments', desc: isHi ? '1-क्लिक भुगतान' : 'Seamless checkout' },
                  { title: isHi ? 'मोबाइल फर्स्ट' : 'Mobile First', desc: isHi ? 'सभी फोनों पर फिट' : 'Optimized layout' },
                ],
                'google-business-gbp': [
                  { title: isHi ? 'टॉप-3 रैंकिंग' : 'Top-3 Ranking', desc: isHi ? 'लोकल मैप्स विजिबिलिटी' : 'Local search boost' },
                  { title: isHi ? 'QR स्टैंडी' : '1-Tap QR Standee', desc: isHi ? '5-स्टार रिव्यू स्पीड' : 'Review velocity' },
                  { title: isHi ? 'सटीक कैटेगरी' : 'Category Tuning', desc: isHi ? 'सही कीवर्ड्स' : 'Keyword targeted' },
                  { title: isHi ? 'दैनिक एनालिटिक्स' : 'Live Analytics', desc: isHi ? 'कॉल और दिशा ट्रैकिंग' : 'Direction tracking' },
                ],
                'whatsapp-business-setup': [
                  { title: isHi ? 'वेरीफाइड प्रोफाइल' : 'Verified Profile', desc: isHi ? 'बायो और टाइमिंग' : 'Bio & business hours' },
                  { title: isHi ? 'उत्पाद कैटलॉग' : 'Product Catalog', desc: isHi ? 'INR रेट्स व फोटो' : 'INR rates & photos' },
                  { title: isHi ? 'ऑटो ग्रीटिंग्स' : 'Auto Greetings', desc: isHi ? 'अवे मैसेज फ्लो' : 'Instant welcome' },
                  { title: isHi ? 'लीड लेबल्स' : 'Lead Labels', desc: isHi ? 'कस्टम ग्राहक टैग' : 'Customer tags' },
                ],
                'performance-marketing': [
                  { title: isHi ? '15KM जिओ-टारगेट' : '15KM Geo-Target', desc: isHi ? 'आसपास के खरीदार' : 'Local radius buyers' },
                  { title: isHi ? 'Meta क्लिक एड्स' : 'Meta Click Ads', desc: isHi ? 'डायरेक्ट WhatsApp चैट' : 'Direct WhatsApp chat' },
                  { title: isHi ? 'Google सर्च एड्स' : 'Google Search', desc: isHi ? 'हाई-इंटेंट कॉल लीड्स' : 'High-intent calls' },
                  { title: isHi ? 'CPL ऑप्टिमाइजेशन' : 'CPL Optimization', desc: isHi ? 'कम लागत में लीड्स' : 'Low cost per lead' },
                ],
                'content-branding': [
                  { title: isHi ? 'ब्रांडिंग डिजाइन' : 'Branding & Print', desc: isHi ? 'लोगो व ब्रोशर' : 'Logo & brochures' },
                  { title: isHi ? 'PDF कैटलॉग' : 'PDF Catalogs', desc: isHi ? 'शेयर करने योग्य लिस्ट' : 'Shareable price lists' },
                  { title: isHi ? 'UGC वीडियो एड्स' : 'UGC Video Ads', desc: isHi ? 'प्रोफेशनल एडिटिंग' : 'Professional reels' },
                  { title: isHi ? 'वेब कॉपीराइटिंग' : 'Copywriting', desc: isHi ? 'हाई-कन्वर्टिंग शब्द' : 'Persuasive copy' },
                ],
                'social-media-management': [
                  { title: isHi ? 'दैनिक पोस्ट्स' : '12-16 Posts', desc: isHi ? 'कौशल्स व कैरोसेल' : 'Carousels & grids' },
                  { title: isHi ? 'इंस्टाग्राम रील्स' : 'Short-Form Reels', desc: isHi ? 'हुक स्क्रिप्ट व एडिटिंग' : 'Hook editing' },
                  { title: isHi ? 'बायो फनल' : 'Bio Funnel', desc: isHi ? 'कन्वर्जन ऑप्टिमाइजेशन' : 'Inquiry funnel' },
                  { title: isHi ? 'मासिक रिपोर्ट' : 'Monthly Analytics', desc: isHi ? 'एंगेजमेंट ग्रोथ' : 'Growth tracking' },
                ],
                'workflows-saas': [
                  { title: isHi ? 'कस्टम SaaS पोर्टल' : 'Custom SaaS Portal', desc: isHi ? 'बेकरी, क्लीनिक, जिम' : 'Clinics, gyms & stores' },
                  { title: isHi ? 'डेटाबेस सिंक' : 'Database Sync', desc: isHi ? 'सुरक्षित क्लाउड स्टोरेज' : 'Secure cloud records' },
                  { title: isHi ? 'एडमिन डैशबोर्ड' : 'Admin Dashboards', desc: isHi ? 'ओनर कंट्रोल' : 'Owner control' },
                  { title: isHi ? 'व्हाट्सएप ऑटोमेशन' : 'WhatsApp Automation', desc: isHi ? 'रिन्यूअल रिमाइंडर' : 'Automated alerts' },
                ],
              };
              const highlights = highlightsMap[service.id] || highlightsMap['ai-chatbots-automation'];
              return (
                <div
                  key={service.id}
                  className={`rounded-card p-4 sm:p-5 text-slate-50 flex flex-col justify-between border border-t-4 card-3d ${
                    isSaffron
                      ? 'bg-gradient-to-b from-[#13291E] via-[#0D1E16] to-[#08150F] border-orange-400/35 border-t-orange-500'
                      : 'bg-gradient-to-b from-[#17233F] via-[#111A31] to-[#0A1022] border-sky-400/30 ' + topCls
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[13px] sm:text-xs font-bold px-2.5 py-1 rounded-control badge-3d leading-snug border ${
                          isSaffron
                            ? 'bg-orange-500/20 text-orange-200 border-orange-400/35'
                            : 'bg-sky-400/15 text-sky-200 border-sky-400/30'
                        }`}
                      >
                        {service.index}. {service.title}
                      </span>
                      <span className="px-2.5 py-1 rounded-control bg-amber-500/15 border border-amber-400/35 text-amber-300 font-bold text-[14px] sm:text-xs font-mono tabular-nums badge-3d">
                        {service.startingPrice}
                      </span>
                    </div>

                    {serviceBanner && (
                      <div
                        className={`mt-2 mb-3 overflow-hidden rounded-control border tile-3d-inset ${
                          isSaffron
                            ? 'border-orange-400/45 bg-[#06130D]'
                            : 'border-violet-400/40 bg-[#060E20]'
                        }`}
                      >
                        <SmartImage
                          src={serviceBanner.src}
                          alt={`${service.title} visual showcase`}
                          fallbackTitle={service.title}
                          className={`w-full ${serviceBanner.aspectClass} object-cover object-center`}
                        />
                      </div>
                    )}

                    <p className="text-[15px] sm:text-sm text-slate-200 leading-relaxed mb-3.5">
                      {service.summary}
                    </p>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 mb-4">
                      {highlights.map((h, i) => (
                        <div
                          key={i}
                          className={`rounded-control p-2.5 sm:p-3 border tile-3d-inset ${
                            isSaffron
                              ? 'bg-[#07150F]/95 border-emerald-700/65'
                              : 'bg-[#0B1325]/95 border-slate-700/80'
                          }`}
                        >
                          <strong
                            className={`block text-[13.5px] sm:text-[13px] leading-snug mb-0.5 ${
                              isSaffron
                                ? i === 0
                                  ? 'text-orange-300'
                                  : i === 1
                                    ? 'text-emerald-400'
                                    : i === 2
                                      ? 'text-amber-300'
                                      : 'text-green-400'
                                : i === 0
                                  ? 'text-sky-400'
                                  : i === 1
                                    ? 'text-amber-400'
                                    : i === 2
                                      ? 'text-purple-400'
                                      : 'text-emerald-400'
                            }`}
                          >
                            {h.title}
                          </strong>
                          <span className="text-slate-300 text-[12.5px] sm:text-xs leading-snug block">
                            {h.desc}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'services', serviceId: service.id })}
                      className="min-h-[44px] px-3 py-2 rounded-control bg-white/10 hover:bg-white/18 border border-white/15 text-slate-100 text-sm font-semibold btn-3d cursor-pointer"
                    >
                      {language === 'hi' ? 'विवरण' : 'Details'}
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToQuoteForm(service.id)}
                      className={`min-h-[44px] flex-1 sm:flex-none text-white text-sm font-semibold px-4 py-2.5 rounded-control btn-3d cursor-pointer ${
                        isSaffron
                          ? 'bg-gradient-to-r from-orange-600 to-emerald-600 hover:from-orange-500 hover:to-emerald-500 border border-orange-300/35'
                          : 'bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 border border-indigo-300/35'
                      }`}
                    >
                      {language === 'hi' ? 'प्रस्ताव मांगें →' : 'Request Proposal →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* KEY HIGHLIGHTS / USP SECTION */}
      <section
        id="highlights"
        className={`py-14 lg:py-20 hero-3d-mesh border-t transition-colors ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/35'
            : 'border-indigo-200/70 dark:border-violet-500/25'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-2xl pb-8 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block">
              {language === 'hi' ? 'हमारी मुख्य विशेषताएं (Key USP)' : 'Key Highlights · Why Businesses Choose Us'}
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#0B1F44] dark:text-white"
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
            ).map((usp, uIdx) => {
              const Icon = usp.icon;
              const uGrad = (isSaffron
                ? [
                    'from-orange-500 to-amber-600',
                    'from-emerald-600 to-green-700',
                    'from-amber-500 to-orange-600',
                    'from-green-600 to-emerald-700',
                    'from-orange-600 to-emerald-600',
                    'from-emerald-500 to-teal-700',
                  ]
                : [
                    'from-cyan-500 to-blue-600',
                    'from-violet-500 to-fuchsia-600',
                    'from-pink-500 to-rose-600',
                    'from-amber-500 to-orange-600',
                    'from-emerald-500 to-teal-600',
                    'from-blue-600 to-indigo-600',
                  ])[uIdx % 6];
              return (
                <div
                  key={usp.title}
                  className={`p-5 sm:p-6 rounded-card surface-3d-gradient border card-3d flex items-start gap-4 ${
                    isSaffron
                      ? 'border-orange-200/80 dark:border-emerald-800/60'
                      : 'border-slate-200 dark:border-[#243B6B]'
                  }`}
                >
                  <span className={`w-12 h-12 rounded-control bg-gradient-to-br ${uGrad} text-white inline-flex items-center justify-center shrink-0 icon-3d`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1F44] dark:text-white">
                      {usp.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {usp.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-TIER TRANSPARENT PRICING SECTION */}
      <section
        id="pricing"
        className={`py-16 lg:py-20 hero-3d-mesh border-t ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-800/50'
            : 'border-slate-200 dark:border-[#243B6B]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-2xl pb-10 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-800/50'
                : 'border-slate-200 dark:border-[#243B6B]'
            }`}
          >
            <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block">
              {t.common.pricingEyebrow}
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#0B1F44] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {t.common.pricingHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {packages.map((pkg, idx) => {
              const targetServiceId =
                idx === 0
                  ? 'whatsapp-business-setup'
                  : idx === 1
                    ? 'high-speed-websites'
                    : idx === 2
                      ? 'google-business-gbp'
                      : 'workflows-saas';
              const tierTop = (isSaffron
                ? ['border-t-orange-500', 'border-t-emerald-600', 'border-t-amber-500', 'border-t-green-600']
                : ['border-t-cyan-500', 'border-t-blue-600', 'border-t-violet-500', 'border-t-pink-500'])[idx % 4];
              return (
                <article
                  key={pkg.id}
                  className={`relative rounded-card p-5 sm:p-6 flex flex-col justify-between border overflow-hidden ${
                    pkg.recommended
                      ? isSaffron
                        ? 'bg-gradient-to-br from-[#431407] via-[#1B2E1E] to-[#064E3B] text-white border-orange-400/65 panel-3d-glass lg:-translate-y-2'
                        : 'bg-gradient-to-br from-[#0B1F44] via-[#1E1B4B] to-[#3B0764] text-white border-violet-400/65 panel-3d-glass lg:-translate-y-2'
                      : `surface-3d-gradient text-[#0B1F44] dark:text-white border-t-4 card-3d ${
                          isSaffron
                            ? 'border-orange-200/75 dark:border-emerald-800/60'
                            : 'border-slate-200 dark:border-[#243B6B]'
                        } ${tierTop}`
                  }`}
                >
                  {pkg.recommended && (
                    <div className="absolute top-0 inset-x-0 h-1.5 multicolor-bar" aria-hidden="true" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-xs">
                      <span
                        className={`font-mono ${
                          pkg.recommended
                            ? isSaffron
                              ? 'text-orange-200'
                              : 'text-cyan-200'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {pkg.turnaround}
                      </span>
                      {pkg.recommended && (
                        <span className="px-2.5 py-0.5 rounded-control bg-amber-400/20 border border-amber-300/45 font-bold text-amber-200 badge-3d">
                          {language === 'hi' ? 'सबसे लोकप्रिय' : language === 'hing' ? 'Best Seller' : 'Recommended'}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug">{pkg.name}</h3>
                    <p
                      className={`mt-1 text-[13.5px] sm:text-xs leading-relaxed ${
                        pkg.recommended ? 'text-orange-50/90' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pkg.audience}
                    </p>
                    <div
                      className={`mt-4 p-3 rounded-control border tile-3d-inset flex items-baseline gap-2 flex-wrap ${
                        pkg.recommended
                          ? isSaffron
                            ? 'bg-black/25 border-orange-400/35'
                            : 'bg-black/25 border-violet-400/30'
                          : isSaffron
                            ? 'bg-orange-50/70 dark:bg-[#081610] border-orange-200/75 dark:border-emerald-800/50'
                            : 'bg-slate-50/90 dark:bg-[#09132B] border-slate-200 dark:border-[#243B6B]'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums text-3xl font-bold ${
                          pkg.recommended ? 'text-white' : 'multicolor-text'
                        }`}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className={`text-[13px] sm:text-xs ${
                          pkg.recommended
                            ? isSaffron
                              ? 'text-emerald-200'
                              : 'text-cyan-200'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {pkg.billing}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-start gap-2 text-[14px] leading-relaxed ${
                            pkg.recommended ? 'text-orange-50' : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              pkg.recommended
                                ? 'text-emerald-400'
                                : isSaffron
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-cyan-600 dark:text-cyan-400'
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
                    className={`mt-7 w-full min-h-[48px] py-2.5 px-4 text-sm font-semibold rounded-control cursor-pointer ${
                      pkg.recommended
                        ? isSaffron
                          ? 'bg-white text-orange-950 hover:bg-orange-50 btn-3d'
                          : 'bg-white text-[#0B1F44] hover:bg-blue-50 btn-3d'
                        : 'multicolor-btn'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-[13px] sm:text-xs text-slate-600 dark:text-slate-300 text-center max-w-3xl mx-auto leading-relaxed">
            {t.common.pricingDisclaimer}
          </p>
        </div>
      </section>

      {/* 3-STEP APPROACH SECTION */}
      <section
        className={`py-14 lg:py-18 hero-3d-mesh border-t ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/35'
            : 'border-indigo-200/70 dark:border-violet-500/25'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-2xl pb-8 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block">
              {language === 'hi' ? 'हमारा कार्य तरीका (3 सरल चरण)' : language === 'hing' ? 'Hamara Kaam Karne Ka Tarika' : 'Our Execution Process · 3 Simple Steps'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#0B1F44] dark:text-white">
              {language === 'hi' ? 'सुनना, प्लान व निर्माण, और लॉन्च' : language === 'hing' ? 'Pehle Sunna, Phir Build & Launch' : 'Listen, Plan & Build, Review & Launch'}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {approachSteps.map((step, sIdx) => {
              const stepBar = (isSaffron
                ? ['border-t-orange-500', 'border-t-emerald-600', 'border-t-amber-500']
                : ['border-t-cyan-500', 'border-t-violet-500', 'border-t-pink-500'])[sIdx % 3];
              return (
                <div
                  key={step.num}
                  className={`p-6 rounded-card surface-3d-gradient border border-t-4 ${
                    isSaffron
                      ? 'border-orange-200/80 dark:border-emerald-800/60'
                      : 'border-slate-200 dark:border-[#243B6B]'
                  } ${stepBar} card-3d space-y-3`}
                >
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-control font-mono tabular-nums text-base font-bold text-white icon-3d ${
                      isSaffron
                        ? sIdx === 0
                          ? 'bg-gradient-to-r from-orange-500 to-amber-600'
                          : sIdx === 1
                            ? 'bg-gradient-to-r from-emerald-600 to-green-700'
                            : 'bg-gradient-to-r from-orange-600 to-emerald-600'
                        : sIdx === 0
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                          : sIdx === 1
                            ? 'bg-gradient-to-r from-violet-500 to-purple-600'
                            : 'bg-gradient-to-r from-pink-500 to-rose-600'
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B1F44] dark:text-white">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE DEMOS & WORK GALLERY SPOTLIGHT */}
      <section
        id="portfolio"
        className={`py-14 lg:py-18 hero-3d-mesh border-t transition-colors ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-800/50'
            : 'border-slate-200 dark:border-[#243B6B]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`band-3d-gradient text-white border rounded-card p-6 sm:p-10 panel-3d-glass flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden ${
              isSaffron ? 'border-orange-400/45' : 'border-violet-400/40'
            }`}
          >
            <div className="absolute top-0 inset-x-0 h-1.5 multicolor-bar" aria-hidden="true" />
            <div className="max-w-2xl space-y-3">
              <p className={`text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`}>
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
              <p className={`text-sm sm:text-base leading-relaxed ${isSaffron ? 'text-orange-50/90' : 'text-blue-100/90'}`}>
                {language === 'hi'
                  ? 'Yash Cloth Store, Restaurant Menu, Clothing SaaS, Business CRM, Devidass Bakery, Shivay Care Clinic, Herculis Gym AI और Live Voice Agent को गैलरी में सीधे टेस्ट करें।'
                  : 'Browse and test Yash Cloth Store, Restaurant Menu, Clothing SaaS, Business CRM, Devidass Bakery, Shivay Care Clinic, Herculis Gym AI, and AI Live Voice Agent together in Gallery.'}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  { label: 'AI Live Voice Agent', route: { page: 'live-agent' } as const },
                  { label: 'Yash Cloth Store', route: { page: 'yash-cloth' } as const },
                  { label: 'Devidass Bakery SaaS', route: { page: 'bakery' } as const },
                  { label: 'Shivay Care Clinic', route: { page: 'medical' } as const },
                  { label: 'Herculis Gym AI', route: { page: 'gym' } as const },
                  { label: 'Restaurant Demo', route: { page: 'restaurant' } as const },
                  { label: 'Clothing SaaS', route: { page: 'clothing-saas' } as const },
                  { label: 'Business CRM', route: { page: 'crm' } as const },
                ].map((portal) => (
                  <button
                    key={portal.label}
                    type="button"
                    onClick={() => navigateTo(portal.route)}
                    className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 border rounded-control text-white btn-3d cursor-pointer ${
                      isSaffron ? 'border-orange-300/35' : 'border-cyan-300/30 text-blue-50'
                    }`}
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
                <a
                  href="https://yashcloth.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 border rounded-control text-white btn-3d ${
                    isSaffron ? 'border-emerald-300/40' : 'border-pink-300/35 text-blue-50'
                  }`}
                >
                  <span>Yash Cloth Live (Vercel)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'gallery' })}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold rounded-control bg-white text-[#0B1F44] hover:bg-blue-50 btn-3d cursor-pointer text-center"
              >
                <span>{language === 'hi' ? 'गैलरी में सभी लाइव डेमो देखें' : 'Open Gallery & Live Demos'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAddDemo()}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer text-center"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{language === 'hi' ? 'गैलरी में अपना डेमो जोड़ें' : 'Add Demo to Gallery'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section
        className={`py-16 lg:py-20 hero-3d-mesh border-t ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/35'
            : 'border-indigo-200/70 dark:border-violet-500/25'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <div className="max-w-2xl">
              <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block">
                {t.common.testimonialsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                {t.common.testimonialsHeading}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setTIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45 hover:border-orange-500'
                    : 'border-indigo-200/80 dark:border-violet-500/35 hover:border-cyan-500'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTIdx((i) => (i + 1) % testimonials.length)}
                className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45 hover:border-emerald-500'
                    : 'border-indigo-200/80 dark:border-violet-500/35 hover:border-violet-500'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <blockquote
            className={`mt-8 surface-3d-gradient border border-t-4 rounded-card p-5 sm:p-10 space-y-6 panel-3d-glass ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45 border-t-orange-500'
                : 'border-indigo-200/80 dark:border-violet-500/35 border-t-cyan-500'
            }`}
          >
            <p className="font-display text-lg sm:text-2xl font-medium leading-relaxed">
              “{activeTestimonial.quote}”
            </p>
            <footer
              className={`pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/35'
                  : 'border-indigo-200/70 dark:border-violet-500/25'
              }`}
            >
              <div>
                <p className="text-[15px] sm:text-sm font-bold">{activeTestimonial.author}</p>
                <p className="text-[13px] sm:text-xs text-slate-600 dark:text-slate-300">
                  {activeTestimonial.role} · {activeTestimonial.company}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-control border badge-3d font-mono text-sm font-bold multicolor-text ${
                  isSaffron
                    ? 'bg-orange-50/80 dark:bg-[#081610] border-orange-200/80 dark:border-emerald-700/45'
                    : 'bg-slate-50/90 dark:bg-[#09132B] border-indigo-200/80 dark:border-violet-500/35'
                }`}
              >
                {activeTestimonial.metric}
              </span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* KNOWLEDGE BASE BLOG PREVIEW */}
      <section
        className={`py-16 lg:py-20 hero-3d-mesh border-t ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/35'
            : 'border-indigo-200/70 dark:border-violet-500/25'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/35'
                : 'border-indigo-200/70 dark:border-violet-500/25'
            }`}
          >
            <div>
              <p className="text-xs font-semibold multicolor-text inline-block">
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
                className={`min-h-[42px] px-4 py-2 text-xs font-semibold border hover:border-amber-500 surface-3d-gradient rounded-control btn-3d cursor-pointer ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45'
                    : 'border-indigo-200/80 dark:border-violet-500/35'
                }`}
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
            <article
              className={`lg:col-span-7 surface-3d-gradient border border-t-4 rounded-card overflow-hidden flex flex-col card-3d ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/45 border-t-orange-500'
                  : 'border-indigo-200/80 dark:border-violet-500/30 border-t-amber-500'
              }`}
            >
              <div
                className={`aspect-video overflow-hidden border-b ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/35'
                    : 'border-indigo-200/70 dark:border-violet-500/25'
                }`}
              >
                <SmartImage
                  src={articles[0].coverImage}
                  alt={articles[0].coverAlt}
                  fallbackTitle={articles[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {articles[0].topic} · {articles[0].author} · {articles[0].publishedLabel} ·{' '}
                    <span className="font-mono text-amber-600 dark:text-amber-400">{articles[0].readTime}</span>
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold">{articles[0].title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                    {articles[0].excerpt}
                  </p>
                </div>
                <div
                  className={`mt-6 pt-4 border-t ${
                    isSaffron
                      ? 'border-orange-200/80 dark:border-emerald-700/35'
                      : 'border-indigo-200/70 dark:border-violet-500/25'
                  }`}
                >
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
                const barClass = bIdx % 2 === 0 ? 'border-t-emerald-500' : isSaffron ? 'border-t-orange-500' : 'border-t-violet-500';
                const txtClass =
                  bIdx % 2 === 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : isSaffron
                      ? 'text-orange-600 dark:text-orange-400'
                      : 'text-violet-600 dark:text-violet-400';
                return (
                  <article
                    key={a.id}
                    className={`flex-1 surface-3d-gradient border border-t-4 ${
                      isSaffron
                        ? 'border-orange-200/80 dark:border-emerald-700/45'
                        : 'border-indigo-200/80 dark:border-violet-500/30'
                    } ${barClass} rounded-card p-6 flex flex-col justify-between card-3d`}
                  >
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {a.topic} · {a.author} · <span className={`font-mono ${txtClass}`}>{a.readTime}</span>
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold">{a.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{a.excerpt}</p>
                    </div>
                    <div
                      className={`mt-5 pt-4 border-t flex items-center justify-between ${
                        isSaffron
                          ? 'border-orange-200/80 dark:border-emerald-700/35'
                          : 'border-indigo-200/70 dark:border-violet-500/25'
                      }`}
                    >
                      <span className="text-xs text-slate-500 dark:text-slate-400">{a.publishedLabel}</span>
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

      {/* FAQ ACCORDION SECTION */}
      <section
        className={`py-14 lg:py-18 hero-3d-mesh border-t ${
          isSaffron
            ? 'border-orange-200/80 dark:border-emerald-700/35'
            : 'border-indigo-200/70 dark:border-violet-500/25'
        }`}
      >
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-[13px] sm:text-xs font-semibold multicolor-text inline-block">
              {language === 'hi' ? 'अक्सर पूछे जाने वाले सवाल (FAQ)' : language === 'hing' ? 'Aksar Puche Jaane Wale Sawaal' : 'Frequently Asked Questions'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#0B1F44] dark:text-white">
              {language === 'hi' ? 'पैकेज, डिलीवरी समय और ऑटोमेशन से जुड़े प्रश्न' : 'Pricing, Timeline & Automation FAQ'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className={`surface-3d-gradient border rounded-card overflow-hidden card-3d ${
                    isSaffron
                      ? 'border-orange-200/80 dark:border-emerald-800/60'
                      : 'border-slate-200 dark:border-[#243B6B]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[54px] px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-[15px] sm:text-base leading-snug cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`w-8 h-8 rounded-control border inline-flex items-center justify-center shrink-0 btn-3d ${
                        isSaffron
                          ? 'bg-white/90 dark:bg-[#0B1E15] border-orange-200/80 dark:border-emerald-700/45'
                          : 'bg-white/90 dark:bg-[#0B1736] border-indigo-200/80 dark:border-violet-500/35'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? `rotate-180 ${isSaffron ? 'text-orange-600 dark:text-emerald-400' : 'text-cyan-500'}` : ''
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      className={`mx-3 sm:mx-4 mb-3.5 px-4 py-3.5 rounded-control tile-3d-inset border text-[15px] sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${
                        isSaffron
                          ? 'bg-orange-50/65 dark:bg-[#081610] border-orange-200/75 dark:border-emerald-800/50'
                          : 'bg-slate-50/85 dark:bg-[#08122B] border-slate-200/80 dark:border-[#243B6B]'
                      }`}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const services = getServices(language);
  const [selectedId, setSelectedId] = useState(initialServiceId || services[0].id);
  const active = services.find((s) => s.id === selectedId) || services[0];

  useEffect(() => {
    if (initialServiceId) setSelectedId(initialServiceId);
  }, [initialServiceId]);

  return (
    <div className="hero-3d-mesh">
      <section className={`band-3d-gradient text-white border-b ${isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'}`}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className={`text-[13px] sm:text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`}>
              {language === 'hi' ? '8 सेवाएं · संपूर्ण विवरण' : '8 Core Automation & Growth Services · Full Scope'}
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.75rem,5.5vw,3.5rem)] leading-[1.15] font-bold">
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

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <aside className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`min-h-[48px] min-w-[175px] sm:min-w-[220px] lg:min-w-0 lg:w-full text-left p-3.5 sm:p-4 rounded-card border btn-3d shrink-0 cursor-pointer ${
                s.id === active.id
                  ? 'multicolor-btn border-transparent'
                  : isSaffron
                    ? 'surface-3d-gradient border-orange-200/80 dark:border-emerald-700/45 hover:border-orange-500'
                    : 'surface-3d-gradient border-indigo-200/80 dark:border-violet-500/30 hover:border-cyan-500'
              }`}
            >
              <p className="text-xs font-mono opacity-85">
                {s.index} · {s.startingPrice}
              </p>
              <p className="mt-1 font-display font-bold text-sm sm:text-base">{s.title}</p>
            </button>
          ))}
        </aside>

        <div
          className={`lg:col-span-8 surface-3d-gradient border rounded-card overflow-hidden card-3d ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/45'
              : 'border-indigo-200/80 dark:border-violet-500/35'
          }`}
        >
          <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
          <div className="p-5 sm:p-10 space-y-6">
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b ${
                isSaffron
                  ? 'border-orange-200/75 dark:border-emerald-700/35'
                  : 'border-indigo-200/70 dark:border-violet-500/25'
              }`}
            >
              <div>
                <p className="text-xs font-mono multicolor-text inline-block font-semibold">
                  {active.index} · {active.pillar} · {active.turnaround}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1F44] dark:text-white">
                  {active.title}
                </h2>
                <p className={`mt-1.5 text-sm font-semibold ${isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-cyan-700 dark:text-cyan-300'}`}>
                  {active.outcomeHighlight}
                </p>
              </div>
              <span className="badge-3d px-3 py-1.5 rounded-control font-mono text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {active.startingPrice}
              </span>
            </div>

            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {active.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className={`p-4 rounded-control border border-t-4 border-t-amber-500 tile-3d-inset ${
                  isSaffron
                    ? 'border-orange-200/75 dark:border-emerald-700/40'
                    : 'border-indigo-200/70 dark:border-violet-500/25'
                }`}
              >
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  {language === 'hi' ? 'समस्या समाधान' : 'Problem Solved'}
                </p>
                <p className="mt-1.5 text-sm">{active.problemSolved}</p>
              </div>
              <div
                className={`p-4 rounded-control border border-t-4 tile-3d-inset ${
                  isSaffron
                    ? 'border-orange-200/75 dark:border-emerald-700/40 border-t-emerald-600'
                    : 'border-indigo-200/70 dark:border-violet-500/25 border-t-violet-500'
                }`}
              >
                <p className={`text-xs font-semibold ${isSaffron ? 'text-emerald-700 dark:text-emerald-400' : 'text-violet-700 dark:text-violet-400'}`}>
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

            <div
              className={`pt-4 border-t flex flex-wrap gap-3 ${
                isSaffron
                  ? 'border-orange-200/75 dark:border-emerald-700/35'
                  : 'border-indigo-200/70 dark:border-violet-500/25'
              }`}
            >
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
                className={`min-h-[44px] px-5 py-2.5 text-sm font-semibold border surface-3d-gradient rounded-control btn-3d cursor-pointer ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45'
                    : 'border-indigo-200/80 dark:border-violet-500/35'
                }`}
              >
                {language === 'hi' ? 'संबंधित केस स्टडी देखें' : 'View Related Case Study'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const { language, customDemos, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const projects = [...customDemos, ...getPortfolioProjects(language)];
  const project = projects.find((p) => p.id === projectId) || projects[0];

  return (
    <div className="hero-3d-mesh py-12 lg:py-16">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'gallery' })}
          className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold surface-3d-gradient border rounded-control btn-3d cursor-pointer ${
            isSaffron
              ? 'text-orange-700 dark:text-emerald-300 border-orange-200/80 dark:border-emerald-700/45'
              : 'text-cyan-700 dark:text-cyan-300 border-indigo-200/80 dark:border-violet-500/30'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'गैलरी व लाइव डेमो पर वापस जाएं' : 'Back to Gallery & Demos'}</span>
        </button>

        <div className="space-y-4">
          <p className="text-xs font-semibold multicolor-text inline-block">
            {project.category} · {project.client} · {project.timeframe}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{project.title}</h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div
          className={`overflow-hidden rounded-card border border-t-4 panel-3d-glass ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/45 border-t-orange-500'
              : 'border-indigo-200/80 dark:border-violet-500/35 border-t-cyan-500'
          } ${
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
          <div
            className={`p-6 rounded-card surface-3d-gradient border border-t-4 border-t-emerald-500 card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45'
                : 'border-indigo-200/80 dark:border-violet-500/30'
            }`}
          >
            <span className="badge-3d px-2.5 py-1 rounded-control text-xs font-semibold text-slate-600 dark:text-slate-300 inline-block">
              {project.metricLabel}
            </span>
            <p className="font-mono text-3xl font-bold multicolor-text mt-2">{project.metricValue}</p>
          </div>
          <div
            className={`p-6 rounded-card surface-3d-gradient border border-t-4 border-t-amber-500 card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45'
                : 'border-indigo-200/80 dark:border-violet-500/30'
            }`}
          >
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              {language === 'hi' ? 'चुनौती' : 'Challenge'}
            </p>
            <p className="mt-2 text-sm">{project.challenge}</p>
          </div>
          <div
            className={`p-6 rounded-card surface-3d-gradient border border-t-4 card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45 border-t-orange-500'
                : 'border-indigo-200/80 dark:border-violet-500/30 border-t-violet-500'
            }`}
          >
            <p className={`text-xs font-semibold ${isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-violet-600 dark:text-violet-400'}`}>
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
            className={`min-h-[48px] px-5 py-3 text-sm font-semibold border surface-3d-gradient rounded-control btn-3d cursor-pointer ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45'
                : 'border-indigo-200/80 dark:border-violet-500/35'
            }`}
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
  const { language, customDemos, deleteCustomDemo, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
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
    { label: 'Yash Cloth Store (Demo)', route: { page: 'yash-cloth' } },
    { label: 'Devidass Bakery SaaS', route: { page: 'bakery' } },
    { label: 'Shivay Care Clinic', route: { page: 'medical' } },
    { label: 'Herculis Gym & AI', route: { page: 'gym' } },
    { label: 'Restaurant Menu Demo', route: { page: 'restaurant' } },
    { label: 'Clothing SaaS Console', route: { page: 'clothing-saas' } },
    { label: 'Business Automation CRM', route: { page: 'crm' } },
    { label: 'BakeFlow Counter SaaS', route: { page: 'bakeflow' } },
    { label: 'AI Chat Widget Demo', route: { page: 'widget-demo' } },
    { label: 'Yash Cloth Live (Vercel)', href: 'https://yashcloth.vercel.app/' },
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
    <div className="hero-3d-mesh">
      <section className={`band-3d-gradient text-white border-b ${isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'}`}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className={`text-[13px] sm:text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-blue-200'}`}>
                {language === 'hi'
                  ? 'लाइव SaaS डेमो · वेबसाइट पोर्टफोलियो व स्टूडियो गैलरी'
                  : 'Live SaaS Demos · Client Websites & Studio Gallery'}
              </p>
              <h1 className="mt-2 font-display text-[clamp(1.75rem,5.5vw,3.4rem)] leading-[1.15] font-bold">
                {language === 'hi'
                  ? 'Shivay लाइव डेमो व वर्क गैलरी'
                  : 'Shivay Live Demos & Work Gallery'}
              </h1>
              <p className={`mt-3 text-[15px] sm:text-base leading-relaxed ${isSaffron ? 'text-orange-50/90' : 'text-blue-100/90'}`}>
                {language === 'hi'
                  ? 'सभी लाइव SaaS पोर्टल, क्लाइंट वेबसाइट्स, केस स्टडीज़ और स्टूडियो ब्लूप्रिंट एक ही जगह देखें, या किसी भी सर्विस में अपना नया डेमो जोड़ें।'
                  : 'Explore all interactive SaaS portals, live client websites, case studies, and studio blueprints in one unified gallery — or upload your own demo under any service.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAddDemo(undefined, cat !== 'All' ? cat : undefined)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-control multicolor-btn shrink-0 self-start md:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>{language === 'hi' ? 'अपना डेमो जोड़ें' : 'Add My Demo Work'}</span>
            </button>
          </div>

          {/* 1-Click Interactive Portals Strip */}
          <div className="pt-1">
            <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isSaffron ? 'text-orange-200/95' : 'text-blue-200/90'}`}>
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
                    className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/12 hover:bg-white/22 text-white border rounded-control btn-3d transition-colors ${
                      isSaffron ? 'border-orange-300/40' : 'border-blue-300/35'
                    }`}
                  >
                    <span>{portal.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={portal.label}
                    type="button"
                    onClick={() => portal.route && navigateTo(portal.route)}
                    className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/12 hover:bg-white/22 text-white border rounded-control btn-3d transition-colors cursor-pointer ${
                      isSaffron ? 'border-orange-300/40' : 'border-blue-300/35'
                    }`}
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
              className={`track-3d inline-flex flex-wrap gap-1.5 p-1.5 border rounded-control self-start ${
                isSaffron
                  ? 'bg-[#071A11]/90 border-orange-400/35'
                  : 'bg-[#07152E]/90 dark:bg-[#071224]/90 border-blue-400/30'
              }`}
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
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-control transition-transform active:scale-95 cursor-pointer ${
                      active
                        ? isSaffron
                          ? 'btn-3d bg-white text-orange-950 font-bold'
                          : 'btn-3d bg-white text-[#0B1F44] font-bold'
                        : 'text-orange-50/85 hover:text-white hover:bg-white/10'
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
              className={`track-3d flex flex-wrap gap-1.5 p-1.5 border rounded-control self-start ${
                isSaffron
                  ? 'bg-[#071A11]/90 border-emerald-400/30'
                  : 'bg-[#07152E]/90 dark:bg-[#071224]/90 border-blue-400/25'
              }`}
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
                        ? isSaffron
                          ? 'btn-3d bg-gradient-to-r from-orange-600 to-green-700 text-white font-semibold ring-1 ring-orange-300/60'
                          : 'btn-3d bg-[#1E3A8A] dark:bg-blue-600 text-white font-semibold ring-1 ring-blue-400/50'
                        : 'text-orange-50/80 hover:text-white hover:bg-white/10'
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
          <div
            className={`md:col-span-12 p-8 sm:p-10 text-center rounded-card panel-3d-glass border space-y-4 ${
              isSaffron
                ? 'border-orange-300/60 dark:border-emerald-700/45'
                : 'border-violet-300/60 dark:border-[#243B6B]'
            }`}
          >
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
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control bg-white dark:bg-[#071224] text-[#0B1F44] dark:text-white btn-3d cursor-pointer"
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
            const borderTop = isSaffron
              ? idx % 2 === 0
                ? 'border-t-orange-500 dark:border-t-orange-400'
                : 'border-t-emerald-600 dark:border-t-emerald-400'
              : idx % 2 === 0
                ? 'border-t-[#1E3A8A] dark:border-t-blue-400'
                : 'border-t-blue-600 dark:border-t-cyan-400';

            return (
              <figure
                key={item.id}
                className={`md:col-span-6 surface-3d-gradient border border-t-4 ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-800/60'
                    : 'border-slate-200 dark:border-[#243B6B]'
                } ${borderTop} rounded-card overflow-hidden flex flex-col justify-between card-3d`}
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
                    className="min-h-[44px] absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'फुल साइज़' : 'Full Size'}</span>
                  </button>
                </div>

                <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`badge-3d px-2.5 py-1 rounded-control text-xs font-semibold ${
                          isSaffron
                            ? 'text-orange-700 dark:text-emerald-300'
                            : 'text-[#1E3A8A] dark:text-blue-300'
                        }`}
                      >
                        {isCustom && (
                          <span className="font-bold mr-1.5">
                            {language === 'hi' ? 'मेरा डेमो ·' : 'My Demo ·'}
                          </span>
                        )}
                        {item.category} · {item.location}
                      </span>

                      {item.sourceDemo && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenAddDemo(item.sourceDemo)}
                            className={`min-h-[38px] px-2.5 inline-flex items-center gap-1 text-xs font-semibold rounded-control badge-3d hover:underline cursor-pointer ${
                              isSaffron
                                ? 'text-orange-700 dark:text-emerald-300'
                                : 'text-[#1E3A8A] dark:text-blue-300'
                            }`}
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
                              className="min-h-[38px] px-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                            >
                              {language === 'hi' ? 'हटाएं (Confirm)' : 'Confirm Delete'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              aria-label="Delete demo"
                              className="min-h-[38px] w-9 inline-flex items-center justify-center text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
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
                      <div
                        className={`p-3 rounded-control tile-3d-inset border flex items-baseline justify-between gap-3 ${
                          isSaffron
                            ? 'border-orange-200/70 dark:border-emerald-700/35'
                            : 'border-indigo-200/60 dark:border-[#1E3A5F]'
                        }`}
                      >
                        <span
                          className={`font-mono tabular-nums text-xl sm:text-2xl font-bold ${
                            isSaffron
                              ? 'text-orange-700 dark:text-orange-300'
                              : 'text-[#1E3A8A] dark:text-blue-300'
                          }`}
                        >
                          {item.metricValue}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                          {item.metricLabel}
                          {item.timeframe ? ` · ${item.timeframe}` : ''}
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2.5 ${
                      isSaffron
                        ? 'border-orange-200/70 dark:border-emerald-700/35'
                        : 'border-slate-200 dark:border-[#1E3A5F]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => navigateTo(item.linkedPage)}
                      className={`min-h-[44px] inline-flex items-center text-[13px] sm:text-xs font-semibold hover:underline underline-offset-4 cursor-pointer ${
                        isSaffron
                          ? 'text-orange-700 dark:text-emerald-300'
                          : 'text-[#1E3A8A] dark:text-blue-300'
                      }`}
                    >
                      {item.linkedLabel}
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.demoRoute && (
                        <button
                          type="button"
                          onClick={() => navigateTo(item.demoRoute!)}
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
                        >
                          <span>{language === 'hi' ? 'लाइव डेमो खोलें' : 'Open Live Demo'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-xs font-semibold rounded-control bg-slate-900 hover:bg-slate-800 dark:bg-white/15 dark:hover:bg-white/25 text-white btn-3d"
                        >
                          <span>
                            {language === 'hi' ? 'लाइव वेबसाइट खोलें' : 'Visit Live Website'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/85 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setLightboxIdx(null)}
        >
          <div
            className={`relative w-full max-w-4xl rounded-card overflow-hidden border panel-3d-glass ${
              isSaffron
                ? 'border-orange-300/60 dark:border-emerald-600/45'
                : 'border-violet-400/40'
            }`}
          >
            <div
              className={`p-4 flex items-center justify-between gap-3 border-b ${
                isSaffron
                  ? 'border-orange-200/70 dark:border-emerald-700/35'
                  : 'border-slate-200 dark:border-[#1E3A5F]'
              }`}
            >
              <p className="font-display font-bold text-[#0B1F44] dark:text-white truncate">
                {activeImg.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className={`w-11 h-11 inline-flex items-center justify-center rounded-control border surface-3d-gradient btn-3d cursor-pointer shrink-0 ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45'
                    : 'border-slate-300 dark:border-[#1E3A5F]'
                }`}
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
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
    <div className="hero-3d-mesh">
      <section className={`band-3d-gradient text-white border-b ${isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'}`}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className={`text-[13px] sm:text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`}>
              {language === 'hi' ? 'हमारे बारे में' : 'About Us'} · {AGENCY_INFO.regionalOrigin}
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.75rem,5.5vw,3.5rem)] leading-[1.15] font-bold">
              {language === 'hi' ? 'डिजिटल ग्रोथ, ऑटोमेशन द्वारा सफलता' : AGENCY_INFO.slogan}
            </h1>
            <p className={`mt-4 text-[15px] sm:text-lg max-w-2xl leading-relaxed ${isSaffron ? 'text-orange-50/90' : 'text-blue-100/90'}`}>
              {language === 'hi'
                ? 'Shivay Growth Studio सोशल मीडिया, कंटेंट क्रिएशन, वेब इंजीनियरिंग और AI ChatBot ऑटोमेशन को जोड़कर हर बिज़नेस के लिए नियमित ग्राहक लीड्स बनाती है।'
                : 'Shivay Digital Marketing Agency pairs performance strategy, web engineering, and conversational automation to build predictable inbound pipelines.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className={`w-44 h-44 sm:w-52 sm:h-52 rounded-card overflow-hidden border-2 bg-[#F5F5F5] p-2 float-3d-frame ${isSaffron ? 'border-orange-400/60' : 'border-cyan-400/50'}`}>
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
          <div
            className={`lg:col-span-6 overflow-hidden rounded-card border min-h-[280px] card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45'
                : 'border-indigo-200/80 dark:border-violet-500/35'
            }`}
          >
            <SmartImage
              src={AGENCY_MEDIA.teamStrategy}
              alt="Shivay Digital Kashipur strategy session"
              fallbackTitle="Shivay Digital Kashipur"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className={`lg:col-span-6 flex flex-col justify-between space-y-5 surface-3d-gradient border rounded-card p-6 sm:p-8 card-3d ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45'
                : 'border-indigo-200/80 dark:border-violet-500/35'
            }`}
          >
            <div className="space-y-4">
              <p className="text-xs font-semibold multicolor-text inline-block">
                {language === 'hi' ? 'काशीपुर से शुरुआत · पूरे भारत में डिलीवरी' : 'Kashipur Roots · Pan-India Delivery'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {language === 'hi'
                  ? 'केवल दिखावे नहीं, वास्तविक ग्राहक लीड और मापने योग्य ग्रोथ।'
                  : 'Built for measurable customer acquisition, not vanity impressions.'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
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
                className={`min-h-[44px] px-5 py-2.5 text-sm font-semibold border bg-white/85 rounded-control btn-3d cursor-pointer ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45 dark:bg-[#0D2118]'
                    : 'border-indigo-200/80 dark:border-violet-500/35 dark:bg-[#0B1736]'
                }`}
              >
                {language === 'hi' ? 'स्टूडियो गैलरी व ब्लूप्रिंट्स' : 'Explore Studio Gallery'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, pIdx) => {
            const pStyle = (isSaffron
              ? [
                  { top: 'border-t-orange-500', num: 'text-orange-600 dark:text-orange-400' },
                  { top: 'border-t-emerald-500', num: 'text-emerald-600 dark:text-emerald-400' },
                  { top: 'border-t-amber-500', num: 'text-amber-600 dark:text-amber-400' },
                ]
              : [
                  { top: 'border-t-cyan-500', num: 'text-cyan-600 dark:text-cyan-400' },
                  { top: 'border-t-emerald-500', num: 'text-emerald-600 dark:text-emerald-400' },
                  { top: 'border-t-amber-500', num: 'text-amber-600 dark:text-amber-400' },
                ])[pIdx % 3];
            return (
              <div
                key={p.index}
                className={`p-6 rounded-card surface-3d-gradient border border-t-4 ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45'
                    : 'border-indigo-200/80 dark:border-violet-500/30'
                } ${pStyle.top} card-3d space-y-2.5`}
              >
                <span className={`badge-3d px-2.5 py-1 rounded-control font-mono text-xs font-bold inline-block ${pStyle.num}`}>
                  {p.index}
                </span>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const articles = getBlogArticles(language);

  return (
    <div className="hero-3d-mesh py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div
          className={`max-w-2xl pb-8 border-b ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/35'
              : 'border-indigo-200/70 dark:border-violet-500/25'
          }`}
        >
          <p className="text-xs font-semibold multicolor-text inline-block">
            {language === 'hi' ? 'नॉलेज बेस और गाइड्स' : 'Knowledge Base & Guides'}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
            {language === 'hi' ? 'व्यवसायों के लिए व्यावहारिक ग्रोथ प्लेबुक' : 'Practical Digital Growth Playbooks'}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, aIdx) => {
            const aStyle = (isSaffron
              ? [
                  { top: 'border-t-orange-500', txt: 'text-orange-600 dark:text-orange-400' },
                  { top: 'border-t-emerald-500', txt: 'text-emerald-600 dark:text-emerald-400' },
                  { top: 'border-t-amber-500', txt: 'text-amber-600 dark:text-amber-400' },
                ]
              : [
                  { top: 'border-t-amber-500', txt: 'text-amber-600 dark:text-amber-400' },
                  { top: 'border-t-emerald-500', txt: 'text-emerald-600 dark:text-emerald-400' },
                  { top: 'border-t-violet-500', txt: 'text-violet-600 dark:text-violet-400' },
                ])[aIdx % 3];
            return (
              <article
                key={a.id}
                className={`surface-3d-gradient border border-t-4 ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-700/45'
                    : 'border-indigo-200/80 dark:border-violet-500/30'
                } ${aStyle.top} rounded-card overflow-hidden flex flex-col justify-between card-3d`}
              >
                <div>
                  <div
                    className={`aspect-4/3 overflow-hidden border-b ${
                      isSaffron
                        ? 'border-orange-200/80 dark:border-emerald-700/35'
                        : 'border-indigo-200/70 dark:border-violet-500/25'
                    }`}
                  >
                    <SmartImage
                      src={a.coverImage}
                      alt={a.coverAlt}
                      fallbackTitle={a.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      {a.topic} · <span className={`font-mono ${aStyle.txt}`}>{a.readTime}</span>
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold">{a.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{a.excerpt}</p>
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const articles = getBlogArticles(language);
  const article = articles.find((a) => a.id === articleId) || articles[0];

  return (
    <div className="hero-3d-mesh py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'blog' })}
          className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold surface-3d-gradient border rounded-control btn-3d cursor-pointer ${
            isSaffron
              ? 'text-orange-700 dark:text-emerald-300 border-orange-200/80 dark:border-emerald-700/45'
              : 'text-cyan-700 dark:text-cyan-300 border-indigo-200/80 dark:border-violet-500/30'
          }`}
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

        <div
          className={`aspect-video overflow-hidden rounded-card border border-t-4 border-t-amber-500 card-3d ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/45'
              : 'border-indigo-200/80 dark:border-violet-500/35'
          }`}
        >
          <SmartImage
            src={article.coverImage}
            alt={article.coverAlt}
            fallbackTitle={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className={`border rounded-card p-6 sm:p-8 space-y-6 panel-3d-glass ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/45'
              : 'border-indigo-200/80 dark:border-violet-500/30'
          }`}
        >
          {article.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-display text-xl font-bold">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-2">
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const docs = getLegalDocs(language);
  const doc = docs[docId] || docs.privacy;

  return (
    <div className="hero-3d-mesh py-14 lg:py-20">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`border rounded-card overflow-hidden panel-3d-glass ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/45'
              : 'border-indigo-200/80 dark:border-violet-500/30'
          }`}
        >
          <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
          <div className="p-6 sm:p-10 space-y-6">
            <p className="text-xs font-semibold multicolor-text inline-block">{doc.updated}</p>
            <h1 className="font-display text-3xl font-bold">{doc.title}</h1>
            <div className="space-y-4">
              {doc.body.map((paragraph) => (
                <p key={paragraph} className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
