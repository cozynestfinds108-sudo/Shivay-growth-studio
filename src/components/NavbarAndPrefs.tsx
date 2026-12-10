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
      matches: ['gallery', 'portfolio', 'project', 'bakery', 'medical', 'gym', 'widget-demo', 'bakeflow', 'live-agent'],
    },
    { label: t.nav.about, route: { page: 'about' }, matches: ['about'] },
    { label: t.nav.blog, route: { page: 'blog' }, matches: ['blog', 'post'] },
    { label: t.nav.contact, route: { page: 'contact' }, matches: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md border-b border-neutral-200 dark:border-[#262626] transition-colors">
      <div className="h-[3px] w-full multicolor-bar" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href={routeToHash({ page: 'home' })}
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-control overflow-hidden border border-blue-500/35 dark:border-blue-400/40 bg-[#F8FAFC] shrink-0 logo-trishul-glow">
            <SmartImage
              src={AGENCY_MEDIA.officialLogoPng}
              alt="SHIVAY Trishul logo"
              fallbackTitle="SHIVAY"
              className="w-full h-full object-contain p-0.5"
            />
          </span>
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5] whitespace-nowrap truncate max-w-[185px] sm:max-w-none">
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
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 underline-offset-4 ${
                  active
                    ? 'text-[#0A0A0A] dark:text-[#F5F5F5] underline decoration-2 decoration-accent'
                    : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:underline decoration-accent'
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0A0A0A] dark:text-[#F5F5F5] bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] rounded-control btn-3d cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 dark:border-[#262626] bg-white dark:bg-[#0A0A0A] px-4 py-4 max-h-[82vh] overflow-y-auto">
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
                      ? 'bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-violet-500/15 text-cyan-700 dark:text-cyan-300 font-semibold border border-cyan-500/30'
                      : 'text-neutral-700 dark:text-[#D4D4D4] hover:bg-neutral-100 dark:hover:bg-[#161616]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-[#262626] px-1 space-y-2">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {t.preferences.templateLabel}
              </p>
              <div className="grid grid-cols-3 gap-1.5 bg-neutral-100 dark:bg-[#161616] p-1.5 rounded-control">
                {TEMPLATES.map((tpl) => {
                  const activeBg =
                    tpl === 'growth'
                      ? 'bg-cyan-600 text-white'
                      : tpl === 'editorial'
                        ? 'bg-amber-600 text-white'
                        : 'bg-rose-600 text-white';
                  return (
                    <button
                      key={tpl}
                      type="button"
                      onClick={() => setDesignTemplate(tpl)}
                      className={`min-h-[40px] px-2.5 py-2 text-xs font-medium rounded-control btn-3d cursor-pointer ${
                        designTemplate === tpl
                          ? `${activeBg} font-semibold`
                          : 'bg-white dark:bg-[#222226] text-neutral-600 dark:text-[#B8B8B8]'
                      }`}
                    >
                      {t.preferences.templates[tpl]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-[#262626] flex items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-1 bg-neutral-100 dark:bg-[#161616] p-1 rounded-control">
                {(['auto', 'en', 'hi'] as const).map((pref) => {
                  const langActive =
                    pref === 'auto'
                      ? 'bg-violet-600 text-white'
                      : pref === 'en'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-emerald-600 text-white';
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setLanguagePreference(pref)}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-control btn-3d cursor-pointer ${
                        languagePreference === pref
                          ? `${langActive} font-semibold`
                          : 'text-neutral-600 dark:text-[#B8B8B8]'
                      }`}
                    >
                      {pref === 'auto' ? t.preferences.autoLabel : pref === 'en' ? 'EN' : 'हिंदी'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-neutral-100 dark:bg-[#161616] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#2E2E2E] rounded-control btn-3d cursor-pointer"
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
    <div className="bg-neutral-100 dark:bg-[#111111] border-b border-neutral-200 dark:border-[#222222] text-xs text-neutral-700 dark:text-[#B8B8B8]">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <p className="font-medium text-neutral-600 dark:text-[#A3A3A3] truncate">
          {t.preferences.studioLine}
        </p>

        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          <div
            role="group"
            aria-label={t.preferences.templateLabel}
            className="inline-flex items-center gap-1 p-0.5 bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-[#2E2E2E] rounded-control shrink-0"
          >
            <Palette className="w-3.5 h-3.5 ml-1.5 mr-0.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            {TEMPLATES.map((tpl) => {
              const active = designTemplate === tpl;
              const tplBg =
                tpl === 'growth'
                  ? 'bg-cyan-600 text-white'
                  : tpl === 'editorial'
                    ? 'bg-amber-600 text-white'
                    : 'bg-rose-600 text-white';
              return (
                <button
                  key={tpl}
                  type="button"
                  onClick={() => setDesignTemplate(tpl)}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                    active
                      ? `${tplBg} font-semibold shadow-xs`
                      : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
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
            className="inline-flex items-center gap-1 p-0.5 bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-[#2E2E2E] rounded-control shrink-0"
          >
            <Globe className="w-3.5 h-3.5 ml-1.5 mr-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguagePreference('auto')}
              aria-pressed={languagePreference === 'auto'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'auto'
                  ? 'bg-violet-600 text-white font-semibold shadow-xs'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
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
                  ? 'bg-cyan-600 text-white font-semibold shadow-xs'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hi')}
              aria-pressed={languagePreference === 'hi'}
              className={`px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'hi'
                  ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white dark:bg-[#1A1A1A] text-neutral-800 dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#2E2E2E] hover:border-accent rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer"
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
      label: language === 'hi' ? 'गैलरी/डेमो' : 'Gallery',
      active: ['gallery', 'portfolio', 'project', 'bakery', 'medical', 'gym', 'widget-demo', 'bakeflow', 'live-agent'].includes(
        currentRoute.page
      ),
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
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0D0D10]/95 backdrop-blur-md border-t border-neutral-200 dark:border-[#262626] shadow-[0_-6px_20px_rgba(0,0,0,0.08)]"
    >
      <div className="h-[2px] w-full multicolor-bar" aria-hidden="true" />
      <div className="grid grid-cols-5 h-13 pb-[env(safe-area-inset-bottom)]">
        {items.map((item) => {
          const Icon = item.icon;
          const isAdvisor = item.id === 'advisor';
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-90 cursor-pointer ${
                item.active
                  ? `${item.colorClass} font-bold`
                  : isAdvisor
                    ? 'text-cyan-700 dark:text-cyan-300 font-semibold'
                    : 'text-neutral-600 dark:text-[#A3A3A3]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="text-[10px] leading-tight whitespace-nowrap">{item.label}</span>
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
    <footer className="bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#262626] transition-colors">
      <div className="h-[2px] w-full multicolor-bar opacity-80" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-neutral-200 dark:border-[#1E1E1E]">
          <div className="md:col-span-4 space-y-4">
            <a
              href={routeToHash({ page: 'home' })}
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5"
              aria-label="Shivay Growth Studio Home"
            >
              <span className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                {AGENCY_INFO.brand}
              </span>
            </a>

            <div className="flex items-center gap-3.5 pt-1">
              <div className="w-12 h-12 rounded-control overflow-hidden border border-neutral-300 dark:border-[#333333] bg-[#F7F7F5] shrink-0">
                <SmartImage
                  src={AGENCY_MEDIA.officialLogoPng}
                  alt="SHIVAY GROWTH STUDIO emblem"
                  fallbackTitle="SHIVAY"
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-sm text-[#0A0A0A] dark:text-[#F5F5F5] font-semibold">
                  {AGENCY_INFO.studioBrand}
                </p>
                <p className="text-xs text-neutral-600 dark:text-[#A3A3A3]">{t.footer.tagline}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {t.footer.contactHeading}
            </p>
            <p className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">{AGENCY_INFO.fullName}</p>
            <p className="text-neutral-700 dark:text-[#B8B8B8]">{AGENCY_INFO.addressLine1}</p>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{AGENCY_INFO.addressLine2}</p>
            <p>
              <a
                href={AGENCY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-accent-ink hover:underline underline-offset-4"
              >
                {language === 'hi' ? 'Google Maps पर Yash Cloth House' : 'Yash Cloth House · Google Maps'}
              </a>
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="text-accent-ink hover:underline underline-offset-4"
              >
                {AGENCY_INFO.email}
              </a>
            </p>
            <div className="space-y-1.5">
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="font-mono tabular-nums hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  {AGENCY_INFO.whatsappBusinessDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={buildWhatsAppHref(t.common.whatsappGreeting, AGENCY_INFO.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink font-medium hover:underline underline-offset-4"
                >
                  {language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.secondaryPhoneHref}
                  className="font-mono tabular-nums hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors"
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
                  className="text-accent-ink font-medium hover:underline underline-offset-4"
                >
                  WhatsApp
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={AGENCY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 dark:text-rose-400 font-medium hover:underline underline-offset-4"
                >
                  Instagram ({AGENCY_INFO.instagramHandle})
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 dark:text-red-400 font-medium hover:underline underline-offset-4"
                >
                  YouTube ({AGENCY_INFO.youtubeHandle})
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {t.footer.pagesHeading}
            </p>
            <ul className="space-y-2 text-neutral-600 dark:text-[#B8B8B8]">
              <li>
                <a href={routeToHash({ page: 'home' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'services' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gallery' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'about' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'blog' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.blog}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'contact' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {t.footer.legalHeading}
            </p>
            <ul className="space-y-2 text-neutral-600 dark:text-[#B8B8B8]">
              {legalItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={routeToHash({ page: 'legal', docId: item.id })}
                    onClick={scrollToTop}
                    className="hover:text-accent-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-3 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              {language === 'hi' ? 'लाइव SaaS पोर्टल्स' : 'Live SaaS Portals'}
            </p>
            <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-[#B8B8B8]">
              <li>
                <a href={routeToHash({ page: 'live-agent' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  AI Live Voice Agent →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'bakery' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  Devidass Bakery SaaS →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'medical' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  Shivay Clinic AI →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gym' })} onClick={scrollToTop} className="hover:text-accent-ink">
                  Shivay Gym AI →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-[#737373]">
          <p>{t.footer.rights}</p>
          <p className="font-mono tabular-nums">
            {AGENCY_INFO.email} · {AGENCY_INFO.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
