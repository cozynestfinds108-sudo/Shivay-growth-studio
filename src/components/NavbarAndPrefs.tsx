import { useState } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  Palette,
  Home,
  Layers,
  Briefcase,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  AGENCY_INFO,
  AGENCY_MEDIA,
  buildWhatsAppHref,
  getTranslations,
  navigateTo,
  routeToHash,
} from '../data/fullAgencyData';
import { DesignTemplate, RouteState } from '../types';
import { SmartImage } from './SmartImage';

const TEMPLATES: DesignTemplate[] = ['growth', 'editorial', 'swiss'];

export function SiteHeader({ currentRoute }: { currentRoute: RouteState }) {
  const {
    language,
    languagePreference,
    setLanguagePreference,
    theme,
    toggleTheme,
    designTemplate,
    setDesignTemplate,
  } = useAgency();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getTranslations(language);

  const navLinks: { label: string; route: RouteState; matches: RouteState['page'][] }[] = [
    { label: t.nav.home, route: { page: 'home' }, matches: ['home'] },
    { label: t.nav.services, route: { page: 'services' }, matches: ['services'] },
    {
      label: t.nav.gallery,
      route: { page: 'gallery' },
      matches: [
        'gallery',
        'portfolio',
        'project',
        'bakery',
        'medical',
        'gym',
        'widget-demo',
        'bakeflow',
        'live-agent',
        'yash-cloth',
        'restaurant',
        'clothing-saas',
        'crm',
      ],
    },
    { label: t.nav.about, route: { page: 'about' }, matches: ['about'] },
    { label: t.nav.blog, route: { page: 'blog' }, matches: ['blog', 'post'] },
    { label: t.nav.contact, route: { page: 'contact' }, matches: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-40 nav-3d-glass border-b border-indigo-200/70 dark:border-violet-500/25 transition-colors">
      <div className="h-[3px] w-full multicolor-bar" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href={routeToHash({ page: 'home' })}
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-control overflow-hidden border border-cyan-400/50 dark:border-violet-400/50 bg-[#F8FAFC] shrink-0 logo-trishul-glow">
            <SmartImage
              src={AGENCY_MEDIA.officialLogoPng}
              alt="SHIVAY Trishul logo"
              fallbackTitle="SHIVAY"
              className="w-full h-full object-contain p-0.5"
            />
          </span>
          <span className="font-display text-xs min-[360px]:text-sm sm:text-base font-extrabold tracking-tight multicolor-text whitespace-nowrap truncate max-w-[195px] sm:max-w-none">
            SHIVAY GROWTH STUDIO
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => {
            const active = item.matches.includes(currentRoute.page);
            return (
              <a
                key={item.route.page}
                href={routeToHash(item.route)}
                aria-current={active ? 'page' : undefined}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 py-1 underline-offset-4 ${
                  active
                    ? 'multicolor-text underline decoration-2 decoration-cyan-500'
                    : 'text-[#0B1F44]/80 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 hover:underline decoration-violet-500'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo({ page: 'contact' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.getStarted}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B1F44] dark:text-white surface-3d-gradient border border-indigo-200/80 dark:border-violet-400/35 rounded-control btn-3d cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-indigo-200/70 dark:border-violet-500/25 surface-3d-gradient px-4 py-4 max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = item.matches.includes(currentRoute.page);
              return (
                <a
                  key={item.route.page}
                  href={routeToHash(item.route)}
                  onClick={() => {
                    setMobileOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`min-h-[44px] flex items-center px-3.5 py-2.5 text-base font-medium rounded-control transition-transform active:scale-[0.98] ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-pink-500/20 text-cyan-800 dark:text-cyan-300 font-semibold border border-cyan-500/40'
                      : 'text-[#0B1F44] dark:text-slate-200 hover:bg-indigo-500/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-indigo-200/70 dark:border-violet-500/25 px-1 space-y-2">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.preferences.templateLabel}
              </p>
              <div className="grid grid-cols-3 gap-1.5 bg-white/70 dark:bg-[#0B1736]/80 border border-indigo-200/60 dark:border-violet-500/25 p-1.5 rounded-control">
                {TEMPLATES.map((tpl) => {
                  const activeBg =
                    tpl === 'growth'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                      : tpl === 'editorial'
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                        : 'bg-gradient-to-r from-pink-600 to-violet-600 text-white';
                  return (
                    <button
                      key={tpl}
                      type="button"
                      onClick={() => setDesignTemplate(tpl)}
                      className={`min-h-[40px] px-2.5 py-2 text-xs font-medium rounded-control btn-3d cursor-pointer ${
                        designTemplate === tpl
                          ? `${activeBg} font-semibold`
                          : 'bg-white/90 dark:bg-[#131F44] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {t.preferences.templates[tpl]}
                    </button>
                  );
                })}
              </div>
            </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 mt-3 pt-3 border-t border-indigo-200/70 dark:border-violet-500/25">
              <div className="inline-flex items-center gap-1 bg-white/70 dark:bg-[#0B1736]/80 border border-indigo-200/60 dark:border-violet-500/25 p-1 rounded-control overflow-x-auto no-scrollbar max-w-full">
                {(['auto', 'en', 'hing', 'hi'] as const).map((pref) => {
                  const langActive =
                    pref === 'auto'
                      ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                      : pref === 'en'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                        : pref === 'hing'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white';
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setLanguagePreference(pref)}
                      className={`min-h-[44px] px-2.5 py-1.5 text-xs font-medium rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer ${
                        languagePreference === pref
                          ? `${langActive} font-semibold`
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {pref === 'auto'
                        ? t.preferences.autoLabel
                        : pref === 'en'
                          ? 'EN'
                          : pref === 'hing'
                            ? 'Hinglish'
                            : 'हिंदी'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/90 dark:bg-[#131F44] text-[#0B1F44] dark:text-white border border-indigo-200/80 dark:border-violet-400/30 rounded-control btn-3d cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span>{t.preferences.lightLabel}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-violet-600" aria-hidden="true" />
                    <span>{t.preferences.darkLabel}</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigateTo({ page: 'contact' });
              }}
              className="mt-3 w-full min-h-[46px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
            >
              {t.nav.getStarted}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export function PreferencesToolbar() {
  const {
    language,
    languagePreference,
    detectedBrowserLanguage,
    setLanguagePreference,
    theme,
    toggleTheme,
    designTemplate,
    setDesignTemplate,
  } = useAgency();
  const t = getTranslations(language);

  return (
    <div className="surface-3d-gradient border-b border-indigo-200/70 dark:border-violet-500/25 text-xs text-slate-700 dark:text-slate-200">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <p className="font-semibold multicolor-text truncate">
          {t.preferences.studioLine}
        </p>

        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          <div
            role="group"
            aria-label={t.preferences.templateLabel}
            className="inline-flex items-center gap-1 p-0.5 bg-white/85 dark:bg-[#0D1A3B]/90 border border-indigo-200/70 dark:border-violet-400/25 rounded-control shrink-0 shadow-xs"
          >
            <Palette className="w-3.5 h-3.5 ml-1.5 mr-0.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            {TEMPLATES.map((tpl) => {
              const active = designTemplate === tpl;
              const tplBg =
                tpl === 'growth'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                  : tpl === 'editorial'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                    : 'bg-gradient-to-r from-pink-600 to-violet-600 text-white';
              return (
                <button
                  key={tpl}
                  type="button"
                  onClick={() => setDesignTemplate(tpl)}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                    active
                      ? `${tplBg} font-semibold shadow-xs`
                      : 'text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300'
                  }`}
                >
                  {t.preferences.templates[tpl]}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={t.preferences.languageLabel}
            className="inline-flex items-center gap-1 p-0.5 bg-white/85 dark:bg-[#0D1A3B]/90 border border-indigo-200/70 dark:border-violet-400/25 rounded-control shrink-0 shadow-xs"
          >
            <Globe className="w-3.5 h-3.5 ml-1.5 mr-0.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguagePreference('auto')}
              aria-pressed={languagePreference === 'auto'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'auto'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-300'
              }`}
            >
              {t.preferences.autoLabel} ({detectedBrowserLanguage === 'hi' ? 'हिं' : 'EN'})
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('en')}
              aria-pressed={languagePreference === 'en'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'en'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold shadow-xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hing')}
              aria-pressed={languagePreference === 'hing'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'hing'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-300'
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hi')}
              aria-pressed={languagePreference === 'hi'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'hi'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white/90 dark:bg-[#131F44] text-[#0B1F44] dark:text-white border border-indigo-200/80 dark:border-violet-400/30 hover:border-cyan-500 rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>{t.preferences.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-violet-600" aria-hidden="true" />
                <span>{t.preferences.darkLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MobileBottomDock({
  currentRoute,
  onOpenLiveAdvisor,
}: {
  currentRoute: RouteState;
  onOpenLiveAdvisor: () => void;
}) {
  const { language } = useAgency();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const items: {
    id: string;
    label: string;
    active: boolean;
    colorClass: string;
    icon: typeof Home;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      label: language === 'hi' ? 'होम' : 'Home',
      active: currentRoute.page === 'home',
      colorClass: 'text-cyan-600 dark:text-cyan-400',
      icon: Home,
      onClick: () => {
        navigateTo({ page: 'home' });
        scrollTop();
      },
    },
    {
      id: 'services',
      label: language === 'hi' ? 'सेवाएं' : 'Services',
      active: currentRoute.page === 'services',
      colorClass: 'text-amber-600 dark:text-amber-400',
      icon: Layers,
      onClick: () => {
        navigateTo({ page: 'services' });
        scrollTop();
      },
    },
    {
      id: 'gallery',
      label: language === 'hi' ? 'गैलरी' : 'Gallery',
      active: [
        'gallery',
        'portfolio',
        'project',
        'bakery',
        'medical',
        'gym',
        'widget-demo',
        'bakeflow',
        'live-agent',
        'yash-cloth',
        'restaurant',
        'clothing-saas',
        'crm',
      ].includes(currentRoute.page),
      colorClass: 'text-violet-600 dark:text-violet-400',
      icon: Briefcase,
      onClick: () => {
        navigateTo({ page: 'gallery' });
        scrollTop();
      },
    },
    {
      id: 'contact',
      label: language === 'hi' ? 'संपर्क' : 'Contact',
      active: currentRoute.page === 'contact',
      colorClass: 'text-emerald-600 dark:text-emerald-400',
      icon: Phone,
      onClick: () => {
        navigateTo({ page: 'contact' });
        scrollTop();
      },
    },
    {
      id: 'advisor',
      label: language === 'hi' ? 'सलाहकार' : 'Advisor',
      active: false,
      colorClass: 'text-rose-600 dark:text-rose-400',
      icon: MessageSquare,
      onClick: onOpenLiveAdvisor,
    },
  ];

  return (
    <nav
      aria-label="Mobile thumb navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 nav-3d-glass border-t border-indigo-200/80 dark:border-violet-500/30 shadow-[0_-8px_28px_rgba(37,99,235,0.16)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="h-[2.5px] w-full multicolor-bar" aria-hidden="true" />
      <div className="grid grid-cols-5 min-h-[54px]">
        {items.map((item) => {
          const Icon = item.icon;
          const isAdvisor = item.id === 'advisor';
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`min-h-[48px] px-1 flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-90 cursor-pointer ${
                item.active
                  ? `${item.colorClass} font-bold`
                  : isAdvisor
                    ? 'text-cyan-700 dark:text-cyan-300 font-semibold'
                    : 'text-neutral-600 dark:text-[#A3A3A3]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="text-[10.5px] leading-tight whitespace-nowrap truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  const { language } = useAgency();
  const t = getTranslations(language);

  const legalItems: { id: 'privacy' | 'terms' | 'cookies' | 'accessibility'; label: string }[] = [
    { id: 'privacy', label: language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy' },
    { id: 'terms', label: language === 'hi' ? 'सेवा की शर्तें' : 'Terms of Service' },
    { id: 'cookies', label: language === 'hi' ? 'कुकी नीति' : 'Cookie Policy' },
    { id: 'accessibility', label: language === 'hi' ? 'एक्सेसिबिलिटी' : 'Accessibility' },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="band-3d-gradient text-white border-t border-violet-400/30 transition-colors">
      <div className="h-[3px] w-full multicolor-bar" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-32 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-4 space-y-4">
            <a
              href={routeToHash({ page: 'home' })}
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5"
              aria-label="Shivay Growth Studio Home"
            >
              <span className="font-display text-xl font-extrabold bg-gradient-to-r from-cyan-300 via-violet-200 to-pink-300 bg-clip-text text-transparent">
                {AGENCY_INFO.brand}
              </span>
            </a>

            <div className="flex items-center gap-3.5 pt-1 p-3.5 rounded-card bg-white/10 border border-white/15 card-3d">
              <div className="w-12 h-12 rounded-control overflow-hidden border border-cyan-300/45 bg-[#F7F7F5] shrink-0">
                <SmartImage
                  src={AGENCY_MEDIA.officialLogoPng}
                  alt="SHIVAY GROWTH STUDIO emblem"
                  fallbackTitle="SHIVAY"
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-sm text-white font-semibold">
                  {AGENCY_INFO.studioBrand}
                </p>
                <p className="text-xs text-blue-100/85">{t.footer.tagline}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-cyan-300">
              {t.footer.contactHeading}
            </p>
            <p className="font-medium text-white">{AGENCY_INFO.fullName}</p>
            <p className="text-blue-100/90">{AGENCY_INFO.addressLine1}</p>
            <p className="text-xs text-blue-200/80">{AGENCY_INFO.addressLine2}</p>
            <p>
              <a
                href={AGENCY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-cyan-300 hover:underline underline-offset-4"
              >
                {language === 'hi' ? 'Google Maps पर Yash Cloth House' : 'Yash Cloth House · Google Maps'}
              </a>
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="text-cyan-200 hover:text-white hover:underline underline-offset-4"
              >
                {AGENCY_INFO.email}
              </a>
            </p>
            <div className="space-y-1.5">
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="font-mono tabular-nums text-white hover:text-cyan-300 transition-colors"
                >
                  {AGENCY_INFO.whatsappBusinessDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={buildWhatsAppHref(t.common.whatsappGreeting, AGENCY_INFO.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 font-medium hover:underline underline-offset-4"
                >
                  {language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.secondaryPhoneHref}
                  className="font-mono tabular-nums text-white hover:text-cyan-300 transition-colors"
                >
                  {AGENCY_INFO.whatsappSecondaryDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={buildWhatsAppHref(
                    t.common.whatsappGreeting,
                    AGENCY_INFO.whatsappSecondaryNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 font-medium hover:underline underline-offset-4"
                >
                  WhatsApp
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={AGENCY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-pink-300 font-medium hover:underline underline-offset-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0 text-pink-400"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram ({AGENCY_INFO.instagramHandle})</span>
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-amber-300 font-medium hover:underline underline-offset-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
                  </svg>
                  <span>YouTube ({AGENCY_INFO.youtubeHandle})</span>
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-semibold text-violet-300">
              {t.footer.pagesHeading}
            </p>
            <ul className="space-y-2 text-blue-100/85">
              <li>
                <a href={routeToHash({ page: 'home' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'services' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gallery' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'about' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'blog' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.blog}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'contact' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-pink-300">
              {t.footer.legalHeading}
            </p>
            <ul className="space-y-2 text-blue-100/85">
              {legalItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={routeToHash({ page: 'legal', docId: item.id })}
                    onClick={scrollToTop}
                    className="hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-3 text-xs font-semibold text-amber-300">
              {language === 'hi' ? 'लाइव SaaS पोर्टल्स' : 'Live SaaS Portals'}
            </p>
            <ul className="space-y-1.5 text-xs text-blue-100/85">
              <li>
                <a href={routeToHash({ page: 'live-agent' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  AI Live Voice Agent →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'yash-cloth' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Yash Cloth Store Demo →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gym' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Herculis Gym AI →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'bakery' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Devidass Bakery SaaS →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'medical' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Shivay Clinic AI →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'restaurant' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Restaurant Ordering Demo →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'crm' })} onClick={scrollToTop} className="hover:text-cyan-300">
                  Business Automation CRM →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-blue-200/80">
          <p>{t.footer.rights}</p>
          <p className="font-mono tabular-nums text-cyan-200">
            {AGENCY_INFO.email} · {AGENCY_INFO.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
