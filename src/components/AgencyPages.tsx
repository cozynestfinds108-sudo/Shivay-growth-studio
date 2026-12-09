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
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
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
import { ProjectCaseStudy } from '../types';
import { SmartImage } from './SmartImage';
import { PortfolioSection } from './PortfolioSection';
import { ContactSection } from './ContactSection';

export function HomePage({
  onOpenFreeAudit,
  onOpenLiveAdvisor,
  onOpenAddDemo,
}: {
  onOpenFreeAudit: () => void;
  onOpenLiveAdvisor: () => void;
  onOpenAddDemo: (editing?: ProjectCaseStudy) => void;
}) {
  const { language, designTemplate } = useAgency();
  const t = getTranslations(language);
  const services = getServices(language);
  const testimonials = getTestimonials(language);
  const articles = getBlogArticles(language);
  const packages = getPricingPackages(language);

  const [tIdx, setTIdx] = useState(0);
  const activeTestimonial = testimonials[tIdx] || testimonials[0];

  const kpis =
    language === 'hi'
      ? [
          { value: '8', label: 'मुख्य डिजिटल सेवाएं', detail: 'वेब, SEO, रील्स और बॉट्स' },
          { value: '7 दिन', label: 'तेज़ सेटअप', detail: 'वेब व WhatsApp लॉन्च' },
          { value: '24/7', label: 'AI और WhatsApp कैप्चर', detail: 'कोई लीड न छूटे' },
          { value: '₹450', label: 'शुरुआती पैकेज', detail: '₹450 – ₹4,500 INR रेंज' },
        ]
      : [
          { value: '8', label: 'Core Growth Pillars', detail: 'Web, SEO, Reels & AI Bots' },
          { value: '7 Days', label: 'Fast First Launch', detail: 'Website & Catalog Delivery' },
          { value: '24/7', label: 'WhatsApp & AI Capture', detail: 'Zero Missed Inquiries' },
          { value: '₹450', label: 'Starting Plan', detail: 'Plans ₹450 – ₹4,500 INR' },
        ];

  const heroActions = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenFreeAudit}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.hero.freeAuditBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <a
          href={buildWhatsAppHref(t.common.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 hover:border-emerald-500 rounded-control btn-3d whitespace-nowrap shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t.hero.whatsappBtn}</span>
        </a>

        <button
          type="button"
          onClick={() => navigateTo({ page: 'contact' })}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-700/60 hover:border-amber-500 rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.hero.contactUsBtn}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
        <button
          type="button"
          onClick={onOpenLiveAdvisor}
          className="min-h-[40px] inline-flex items-center gap-1.5 font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          <span>{t.liveAdvisor.triggerLabel}</span>
        </button>
        <a
          href={routeToHash({ page: 'services' })}
          className="min-h-[40px] inline-flex items-center font-medium text-violet-700 dark:text-violet-300 hover:underline underline-offset-4 whitespace-nowrap"
        >
          {t.hero.exploreServicesBtn} →
        </a>
        <a
          href={routeToHash({ page: 'portfolio' })}
          className="min-h-[40px] inline-flex items-center font-medium text-emerald-700 dark:text-emerald-300 hover:underline underline-offset-4 whitespace-nowrap"
        >
          {t.hero.viewPortfolioBtn}
        </a>
        <a
          href={routeToHash({ page: 'gallery' })}
          className="min-h-[40px] inline-flex items-center font-medium text-rose-700 dark:text-rose-300 hover:underline underline-offset-4 whitespace-nowrap"
        >
          {t.hero.viewGalleryBtn}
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
      <section className="py-10 lg:py-16 bg-white dark:bg-[#0A0A0A] transition-colors">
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
                ? 'grid grid-cols-2 lg:grid-cols-4 border-x border-b border-neutral-300 dark:border-[#333338] divide-y lg:divide-y-0 divide-x divide-neutral-300 dark:divide-[#333338]'
                : 'mt-12 pt-8 border-t border-neutral-200 dark:border-[#262626] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'
            }
          >
            {kpis.map((kpi, idx) => {
              const kpiColors = [
                {
                  top: 'border-t-cyan-500',
                  text: 'text-cyan-600 dark:text-cyan-400',
                },
                {
                  top: 'border-t-emerald-500',
                  text: 'text-emerald-600 dark:text-emerald-400',
                },
                {
                  top: 'border-t-amber-500',
                  text: 'text-amber-600 dark:text-amber-400',
                },
                {
                  top: 'border-t-violet-500',
                  text: 'text-violet-600 dark:text-violet-400',
                },
              ][idx % 4];
              return (
                <div
                  key={kpi.label}
                  className={
                    designTemplate === 'swiss'
                      ? `p-4 sm:p-6 space-y-1 border-t-2 ${kpiColors.top}`
                      : `p-4 sm:p-5 rounded-card bg-neutral-50/90 dark:bg-[#121215] border border-neutral-200 dark:border-[#2A2A2E] border-t-2 ${kpiColors.top} card-3d space-y-1`
                  }
                >
                  <p className={`font-mono tabular-nums text-2xl sm:text-3xl font-bold tracking-tight ${kpiColors.text}`}>
                    {kpi.value}
                  </p>
                  <p className="text-sm font-semibold">{kpi.label}</p>
                  <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{kpi.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL 8 SERVICES */}
      <section className="bg-neutral-50 dark:bg-[#0A0A0A] transition-colors">
        <div
          className={
            designTemplate === 'editorial'
              ? 'bg-white dark:bg-[#0B0D12] border-y border-neutral-200 dark:border-[#262626]'
              : 'bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-y border-neutral-800 dark:border-[#D4D4D4]'
          }
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className={
                  designTemplate === 'editorial'
                    ? 'text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]'
                    : 'text-xs font-medium text-neutral-300 dark:text-[#525252]'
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
                designTemplate === 'editorial' ? 'text-accent-ink' : 'text-white dark:text-[#0A0A0A]'
              }`}
            >
              <span>{t.common.exploreAllServices}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div
            className={
              designTemplate === 'swiss'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-300 dark:bg-[#333338] border border-neutral-300 dark:border-[#333338]'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6'
            }
          >
            {services.map((service, idx) => {
              const servicePalette = [
                {
                  top: 'border-t-cyan-500',
                  price: 'text-cyan-600 dark:text-cyan-400',
                  btn: 'bg-cyan-600 hover:bg-cyan-700 text-white',
                },
                {
                  top: 'border-t-amber-500',
                  price: 'text-amber-600 dark:text-amber-400',
                  btn: 'bg-amber-600 hover:bg-amber-700 text-white',
                },
                {
                  top: 'border-t-emerald-500',
                  price: 'text-emerald-600 dark:text-emerald-400',
                  btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
                },
                {
                  top: 'border-t-teal-500',
                  price: 'text-teal-600 dark:text-teal-400',
                  btn: 'bg-teal-600 hover:bg-teal-700 text-white',
                },
                {
                  top: 'border-t-rose-500',
                  price: 'text-rose-600 dark:text-rose-400',
                  btn: 'bg-rose-600 hover:bg-rose-700 text-white',
                },
                {
                  top: 'border-t-green-500',
                  price: 'text-green-600 dark:text-green-400',
                  btn: 'bg-green-600 hover:bg-green-700 text-white',
                },
                {
                  top: 'border-t-violet-500',
                  price: 'text-violet-600 dark:text-violet-400',
                  btn: 'bg-violet-600 hover:bg-violet-700 text-white',
                },
                {
                  top: 'border-t-indigo-500',
                  price: 'text-indigo-600 dark:text-indigo-400',
                  btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
                },
              ][idx % 8];
              const bannerMap: Record<string, { src: string; bg: string }> = {
                'social-media-management': {
                  src: '/src/assets/images/service_01_vertical_1796742911280.jpg',
                  bg: 'bg-[#061326]',
                },
                'content-creation': {
                  src: '/src/assets/images/service_02_vertical_1796742910506.jpg',
                  bg: 'bg-[#5c2506]',
                },
                'whatsapp-business-setup': {
                  src: '/src/assets/images/service_03_vertical_1796742909650.jpg',
                  bg: 'bg-[#0b1f3a]',
                },
                'google-business-account': {
                  src: '/src/assets/images/service_04_vertical_1796742911829.jpg',
                  bg: 'bg-[#0a191f]',
                },
                'web-agency-services': {
                  src: '/src/assets/images/service_05_vertical_1796742911447.jpg',
                  bg: 'bg-[#09181c]',
                },
                'seo-lead-generation': {
                  src: '/src/assets/images/service_06_vertical_1796742913361.jpg',
                  bg: 'bg-[#0d151b]',
                },
                'automation-workflows': {
                  src: '/assets/service_07_vertical.svg',
                  bg: 'bg-[#07111a]',
                },
                'personal-chatbot-messaging': {
                  src: '/assets/service_08_vertical.svg',
                  bg: 'bg-[#071221]',
                },
              };
              const serviceBanner = bannerMap[service.id];
              const hasBannerImage = !!serviceBanner;
              const featured = !!service.featured && designTemplate === 'growth' && !hasBannerImage;
              return (
                <article
                  key={service.id}
                  className={
                    designTemplate === 'swiss'
                      ? `bg-white dark:bg-[#0D0D10] p-5 sm:p-8 flex flex-col justify-between border-t-2 ${servicePalette.top}`
                      : `bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#383838] border-t-2 ${servicePalette.top} rounded-card p-5 sm:p-8 flex flex-col justify-between card-3d ${
                          featured
                            ? 'md:col-span-2 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-10'
                            : 'lg:col-span-6'
                        }`
                  }
                >
                  <div className={featured ? 'lg:col-span-6' : ''}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>
                        {service.pillar} · {service.turnaround}
                      </span>
                      <span className={`font-mono font-bold ${servicePalette.price}`}>
                        {service.startingPrice}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {service.index}. {service.title}
                    </h3>
                    {serviceBanner && (
                      <div
                        className={`mt-4 aspect-[9/16] max-w-[380px] mx-auto w-full overflow-hidden rounded-card border border-neutral-200 dark:border-[#2E2E2E] ${serviceBanner.bg}`}
                      >
                        <SmartImage
                          src={serviceBanner.src}
                          alt={service.title}
                          fallbackTitle={service.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    {!hasBannerImage && (
                      <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                        {service.summary}
                      </p>
                    )}
                  </div>

                  <div
                    className={`flex flex-col justify-between ${
                      featured
                        ? 'lg:col-span-6 mt-6 lg:mt-0 lg:pl-8 lg:border-l border-neutral-200 dark:border-[#2E2E2E]'
                        : hasBannerImage
                          ? 'mt-5'
                          : 'mt-6 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E]'
                    }`}
                  >
                    {!hasBannerImage && (
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="text-sm text-neutral-700 dark:text-[#D4D4D4] flex items-baseline gap-2.5"
                          >
                            <span className={`font-mono text-xs ${servicePalette.price} shrink-0`} aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div
                      className={`${
                        hasBannerImage ? 'pt-4' : 'mt-6 pt-4'
                      } border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-3`}
                    >
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'services', serviceId: service.id })}
                        className={`min-h-[40px] text-xs font-semibold ${servicePalette.price} hover:underline underline-offset-4 cursor-pointer whitespace-nowrap`}
                      >
                        {t.common.viewServiceScope}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'contact', serviceId: service.id })}
                        className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold ${servicePalette.btn} rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer`}
                      >
                        <span>{t.common.requestProposal}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRANSPARENT PRICING PACKAGES (NEW UPGRADE ON HOME) */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-neutral-200 dark:border-[#262626]">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {t.common.pricingEyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.common.pricingHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => {
              const tierStyles = [
                {
                  card: 'bg-neutral-50 dark:bg-[#141716] border-neutral-200 dark:border-[#2E3832] border-t-4 border-t-emerald-500',
                  price: 'text-emerald-600 dark:text-emerald-400',
                  btn: 'bg-emerald-600 hover:bg-emerald-700 text-white btn-3d',
                },
                {
                  card: 'relative overflow-hidden bg-gradient-to-b from-cyan-50/70 via-white to-violet-50/40 dark:from-[#121a28] dark:via-[#141722] dark:to-[#1a1426] border-cyan-500/45 dark:border-cyan-400/35',
                  price: 'multicolor-text',
                  btn: 'multicolor-btn',
                },
                {
                  card: 'bg-neutral-50 dark:bg-[#171513] border-neutral-200 dark:border-[#38322C] border-t-4 border-t-amber-500',
                  price: 'text-amber-600 dark:text-amber-400',
                  btn: 'bg-amber-600 hover:bg-amber-700 text-white btn-3d',
                },
              ][idx % 3];
              return (
                <article
                  key={pkg.id}
                  className={`rounded-card p-6 sm:p-7 flex flex-col justify-between border card-3d ${tierStyles.card}`}
                >
                  {pkg.recommended && (
                    <div className="absolute top-0 inset-x-0 h-1 multicolor-bar" aria-hidden="true" />
                  )}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-neutral-500 dark:text-[#A3A3A3]">{pkg.turnaround}</span>
                      {pkg.recommended && (
                        <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                          {language === 'hi' ? 'सबसे लोकप्रिय' : 'Recommended'}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold">{pkg.name}</h3>
                    <p className="mt-1 text-xs text-neutral-600 dark:text-[#A3A3A3]">{pkg.audience}</p>
                    <div className="mt-5 pb-5 border-b border-neutral-200 dark:border-[#2E2E2E] flex items-baseline gap-2">
                      <span className={`font-mono tabular-nums text-3xl font-bold ${tierStyles.price}`}>
                        {pkg.price}
                      </span>
                      <span className="text-xs text-neutral-500">{pkg.billing}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-neutral-700 dark:text-[#D4D4D4]">
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${pkg.recommended ? 'text-cyan-600 dark:text-cyan-400' : tierStyles.price}`} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'contact' })}
                    className={`mt-7 w-full min-h-[44px] py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-control cursor-pointer ${tierStyles.btn}`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO & LIVE SAAS DEMOS */}
      <PortfolioSection id="portfolio" onOpenAddDemo={onOpenAddDemo} showViewAllLink />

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

      <ContactSection id="home-contact" />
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
    <div className="bg-white dark:bg-[#0A0A0A]">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium opacity-75">
              {language === 'hi' ? 'सेवाएं · संपूर्ण विवरण' : 'Services · Full Scope Directory'}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight">
              {language === 'hi' ? 'सभी 8 सेवाएं और डिलीवरेबल्स' : 'All 8 Growth Services & Deliverables'}
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenFreeAudit}
            className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer self-start"
          >
            {language === 'hi' ? 'फ्री ग्रोथ ऑडिट खोलें' : 'Open Free Growth Audit'}
          </button>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
          {services.map((s, sIdx) => {
            const activeColors = [
              'bg-cyan-600',
              'bg-amber-600',
              'bg-emerald-600',
              'bg-teal-600',
              'bg-rose-600',
              'bg-green-600',
              'bg-violet-600',
              'bg-indigo-600',
            ][sIdx % 8];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`min-h-[48px] min-w-[220px] lg:min-w-0 lg:w-full text-left p-4 rounded-card border btn-3d shrink-0 cursor-pointer ${
                  s.id === active.id
                    ? `${activeColors} text-white border-transparent`
                    : 'bg-neutral-50 dark:bg-[#161616] border-neutral-200 dark:border-[#333333] hover:border-cyan-500/60'
                }`}
              >
                <p className="text-xs font-mono opacity-85">
                  {s.index} · {s.startingPrice}
                </p>
                <p className="mt-1 font-display font-bold text-sm sm:text-base">{s.title}</p>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-cyan-500 rounded-card p-6 sm:p-10 space-y-6 card-3d">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <div>
              <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                {active.index} · {active.pillar} · {active.turnaround}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{active.title}</h2>
            </div>
            <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {active.startingPrice}
            </span>
          </div>

          <p className="text-base text-neutral-700 dark:text-[#D4D4D4] leading-relaxed">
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
          onClick={() => navigateTo({ page: 'portfolio' })}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400 border border-neutral-200 dark:border-[#333333] rounded-control btn-3d cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'सभी केस स्टडीज़ पर वापस जाएं' : 'Back to All Work'}</span>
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

export function GalleryPage() {
  const { language } = useAgency();
  const items = getGalleryMedia(language);
  const [cat, setCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filters = [
    { id: 'All', label: language === 'hi' ? `सभी (${items.length})` : `All Media (${items.length})` },
    { id: 'Brand & Emblem', label: language === 'hi' ? 'ब्रांड लोगो' : 'Brand & Emblem' },
    { id: 'Studio & Team', label: language === 'hi' ? 'स्टूडियो और टीम' : 'Studio & Team' },
    { id: 'Web & Production', label: language === 'hi' ? 'वेब व प्रोडक्शन' : 'Web & Production' },
    { id: 'Agency Blueprints', label: language === 'hi' ? 'फाउंडर ब्लूप्रिंट्स' : 'Agency Blueprints' },
  ];

  const visible = cat === 'All' ? items : items.filter((i) => i.category === cat);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visible.length]);

  const activeImg = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium opacity-75">
              {language === 'hi' ? 'गैलरी · स्टूडियो, लोगो और प्लानिंग नोट्स' : 'Gallery · Studio, Emblem & Blueprints'}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold">
              {language === 'hi' ? 'Shivay स्टूडियो और प्रोजेक्ट गैलरी' : 'Inside Shivay Growth Studio'}
            </h1>
            <p className="mt-3 text-base opacity-85">
              {language === 'hi'
                ? 'आधिकारिक SHIVAY GROWTH STUDIO लोगो, रणनीतिक सत्र, वेब/रील्स प्रोडक्शन और फाउंडर की मूल प्लानिंग नोटबुक।'
                : 'Explore our official SHIVAY GROWTH STUDIO crest, team analytics sessions, web & Reels production, and original founder planning blueprints.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-neutral-800 dark:bg-[#E5E5E5] rounded-control self-start">
            {filters.map((f, fIdx) => {
              const fColors = [
                'bg-cyan-600 text-white',
                'bg-amber-600 text-white',
                'bg-emerald-600 text-white',
                'bg-violet-600 text-white',
                'bg-rose-600 text-white',
              ][fIdx % 5];
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setCat(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-control transition-transform active:scale-95 cursor-pointer ${
                    cat === f.id
                      ? `${fColors} font-semibold shadow-xs`
                      : 'text-neutral-300 dark:text-[#404040]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-6">
        {visible.map((item, idx) => {
          const isSpecial =
            item.category === 'Brand & Emblem' || item.category === 'Agency Blueprints';
          const borderTop = [
            'border-t-cyan-500',
            'border-t-emerald-500',
            'border-t-amber-500',
            'border-t-violet-500',
          ][idx % 4];
          return (
            <figure
              key={item.id}
              className={`md:col-span-6 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 ${borderTop} rounded-card overflow-hidden flex flex-col justify-between card-3d`}
            >
              <div
                className={`relative aspect-4/3 overflow-hidden border-b border-neutral-200 dark:border-[#2E2E2E] ${
                  item.category === 'Brand & Emblem' ? 'bg-[#F5F5F5]' : 'bg-neutral-200 dark:bg-[#0A0A0A]'
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className={`w-full h-full ${isSpecial ? 'object-contain p-3' : 'object-cover'}`}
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
              <figcaption className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-neutral-500">
                    {item.category} · {item.location}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold">{item.title}</h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-[#B8B8B8]">{item.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo(item.linkedPage)}
                  className="min-h-[36px] text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.linkedLabel}
                </button>
              </figcaption>
            </figure>
          );
        })}
      </section>

      {activeImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={(e) => e.target === e.currentTarget && setLightboxIdx(null)}
        >
          <div className="relative w-full max-w-4xl bg-white dark:bg-[#161616] rounded-card overflow-hidden border border-neutral-700">
            <div className="p-4 flex items-center justify-between border-b border-neutral-200 dark:border-[#2E2E2E]">
              <p className="font-display font-bold">{activeImg.title}</p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-control border border-neutral-300 dark:border-[#333333] cursor-pointer"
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
