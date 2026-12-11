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
    colorTheme,
    setColorTheme,
    designTemplate,
    setDesignTemplate,
  } = useAgency();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getTranslations(language);
  const isSaffron = colorTheme === 'saffron';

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
    <header
      className={`sticky top-0 z-40 nav-3d-glass border-b transition-colors ${
        isSaffron
          ? 'border-orange-200/80 dark:border-emerald-500/25'
          : 'border-indigo-200/70 dark:border-violet-500/25'
      }`}
    >
      <div className="h-[3px] w-full multicolor-bar" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href={routeToHash({ page: 'home' })}
          onClick={() => setMobileOpen(false)}
          className={`inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isSaffron ? 'focus-visible:outline-orange-500' : 'focus-visible:outline-cyan-500'
          }`}
        >
          <span
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-control overflow-hidden border bg-[#F8FAFC] shrink-0 icon-3d logo-trishul-glow ${
              isSaffron
                ? 'border-orange-400/70 dark:border-emerald-400/55'
                : 'border-cyan-400/60 dark:border-violet-400/55'
            }`}
          >
            <SmartImage
              src={AGENCY_MEDIA.officialLogoPng}
              alt="SHIVAY Trishul logo"
              fallbackTitle="SHIVAY"
              className="w-full h-full object-contain p-0.5"
            />
          </span>
          <span className="font-display text-[13px] min-[360px]:text-sm sm:text-base font-extrabold tracking-tight multicolor-text leading-tight">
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
                    ? isSaffron
                      ? 'multicolor-text underline decoration-2 decoration-orange-500'
                      : 'multicolor-text underline decoration-2 decoration-cyan-500'
                    : isSaffron
                      ? 'text-[#1C1917]/85 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300 hover:underline decoration-emerald-600'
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
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B1F44] dark:text-white surface-3d-gradient border rounded-control btn-3d cursor-pointer ${
              isSaffron
                ? 'border-orange-200/85 dark:border-emerald-400/35'
                : 'border-indigo-200/80 dark:border-violet-400/35'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`lg:hidden border-t surface-3d-gradient panel-3d-glass px-4 py-4 max-h-[82vh] overflow-y-auto ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-500/30'
              : 'border-indigo-200/70 dark:border-violet-500/25'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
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
                  className={`min-h-[46px] flex items-center px-3.5 py-2.5 text-base font-semibold rounded-control transition-transform active:scale-[0.98] ${
                    active
                      ? isSaffron
                        ? 'bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-emerald-500/20 text-orange-800 dark:text-emerald-300 border border-orange-500/45 btn-3d'
                        : 'bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-pink-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-500/40 btn-3d'
                      : isSaffron
                        ? 'text-[#1C1917] dark:text-slate-200 bg-white/60 dark:bg-[#0B1D14]/60 border border-orange-200/50 dark:border-emerald-800/40'
                        : 'text-[#0B1F44] dark:text-slate-200 bg-white/60 dark:bg-[#0B1736]/60 border border-indigo-200/50 dark:border-violet-500/20'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className={`mt-2 pt-3 border-t px-0.5 space-y-2 ${isSaffron ? 'border-orange-200/70 dark:border-emerald-500/25' : 'border-indigo-200/70 dark:border-violet-500/25'}`}>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.preferences.themeLabel}
              </p>
              <div
                className={`grid grid-cols-2 gap-2 track-3d border p-1.5 rounded-control ${
                  isSaffron
                    ? 'bg-orange-50/75 dark:bg-[#07160F] border-orange-200/70 dark:border-emerald-500/25'
                    : 'bg-slate-100/80 dark:bg-[#08122B] border-indigo-200/60 dark:border-violet-500/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setColorTheme('saffron')}
                  className={`min-h-[44px] px-2.5 py-2 text-xs font-semibold rounded-control btn-3d cursor-pointer ${
                    colorTheme === 'saffron'
                      ? 'bg-gradient-to-r from-orange-600 to-green-700 text-white'
                      : 'bg-white/95 dark:bg-[#10241A] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {t.preferences.saffronLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setColorTheme('classic')}
                  className={`min-h-[44px] px-2.5 py-2 text-xs font-semibold rounded-control btn-3d cursor-pointer ${
                    colorTheme === 'classic'
                      ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                      : 'bg-white/95 dark:bg-[#131F44] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {t.preferences.classicLabel}
                </button>
              </div>
            </div>

            <div className={`mt-2 pt-3 border-t px-0.5 space-y-2 ${isSaffron ? 'border-orange-200/70 dark:border-emerald-500/25' : 'border-indigo-200/70 dark:border-violet-500/25'}`}>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.preferences.templateLabel}
              </p>
              <div
                className={`grid grid-cols-3 gap-2 track-3d border p-1.5 rounded-control ${
                  isSaffron
                    ? 'bg-orange-50/75 dark:bg-[#07160F] border-orange-200/70 dark:border-emerald-500/25'
                    : 'bg-slate-100/80 dark:bg-[#08122B] border-indigo-200/60 dark:border-violet-500/25'
                }`}
              >
                {TEMPLATES.map((tpl) => {
                  const activeBg =
                    isSaffron
                      ? tpl === 'growth'
                        ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white'
                        : tpl === 'editorial'
                          ? 'bg-gradient-to-r from-emerald-600 to-green-700 text-white'
                          : 'bg-gradient-to-r from-orange-600 to-emerald-600 text-white'
                      : tpl === 'growth'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                        : tpl === 'editorial'
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                          : 'bg-gradient-to-r from-pink-600 to-violet-600 text-white';
                  return (
                    <button
                      key={tpl}
                      type="button"
                      onClick={() => setDesignTemplate(tpl)}
                      className={`min-h-[44px] px-2 py-2 text-xs font-medium rounded-control btn-3d cursor-pointer ${
                        designTemplate === tpl
                          ? `${activeBg} font-semibold`
                          : 'bg-white/95 dark:bg-[#10203A] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {t.preferences.templates[tpl]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`flex flex-wrap items-center justify-between gap-2 px-0.5 mt-2 pt-3 border-t ${isSaffron ? 'border-orange-200/70 dark:border-emerald-500/25' : 'border-indigo-200/70 dark:border-violet-500/25'}`}>
              <div
                className={`inline-flex items-center gap-1.5 track-3d border p-1.5 rounded-control overflow-x-auto no-scrollbar max-w-full ${
                  isSaffron
                    ? 'bg-orange-50/75 dark:bg-[#07160F] border-orange-200/70 dark:border-emerald-500/25'
                    : 'bg-slate-100/80 dark:bg-[#08122B] border-indigo-200/60 dark:border-violet-500/25'
                }`}
              >
                {(['auto', 'en', 'hing', 'hi'] as const).map((pref) => {
                  const langActive = isSaffron
                    ? pref === 'auto'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white'
                      : pref === 'en'
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                        : pref === 'hing'
                          ? 'bg-gradient-to-r from-orange-600 to-emerald-600 text-white'
                          : 'bg-gradient-to-r from-emerald-600 to-green-700 text-white'
                    : pref === 'auto'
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
                      className={`min-h-[44px] px-3 py-1.5 text-xs font-medium rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer ${
                        languagePreference === pref
                          ? `${langActive} font-semibold`
                          : 'bg-white/95 dark:bg-[#10203A] text-slate-700 dark:text-slate-200'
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
                className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/95 text-[#0B1F44] dark:text-white border rounded-control btn-3d cursor-pointer ${
                  isSaffron
                    ? 'dark:bg-[#0D2118] border-orange-200/80 dark:border-emerald-500/35'
                    : 'dark:bg-[#131F44] border-indigo-200/80 dark:border-violet-400/30'
                }`}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span>{t.preferences.lightLabel}</span>
                  </>
                ) : (
                  <>
                    <Moon className={`w-4 h-4 ${isSaffron ? 'text-orange-600' : 'text-violet-600'}`} aria-hidden="true" />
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
              className="mt-3 w-full min-h-[48px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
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
    colorTheme,
    setColorTheme,
    designTemplate,
    setDesignTemplate,
  } = useAgency();
  const t = getTranslations(language);
  const isSaffron = colorTheme === 'saffron';

  return (
    <div
      className={`surface-3d-gradient border-b text-xs text-slate-700 dark:text-slate-200 ${
        isSaffron
          ? 'border-orange-200/80 dark:border-emerald-500/25'
          : 'border-indigo-200/70 dark:border-violet-500/25'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <p className="text-[13px] sm:text-xs font-semibold multicolor-text leading-snug">
          {t.preferences.studioLine}
        </p>

        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-0.5">
          <div
            role="group"
            aria-label={t.preferences.themeLabel}
            className={`inline-flex items-center gap-1 p-1 track-3d border rounded-control shrink-0 ${
              isSaffron
                ? 'bg-orange-50/85 dark:bg-[#07160F] border-orange-200/80 dark:border-emerald-400/25'
                : 'bg-slate-100/90 dark:bg-[#091430] border-indigo-200/70 dark:border-violet-400/25'
            }`}
          >
            <button
              type="button"
              onClick={() => setColorTheme('saffron')}
              aria-pressed={colorTheme === 'saffron'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                colorTheme === 'saffron'
                  ? 'bg-gradient-to-r from-orange-600 to-green-700 text-white font-semibold btn-3d'
                  : 'text-slate-700 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300'
              }`}
            >
              {t.preferences.saffronLabel}
            </button>
            <button
              type="button"
              onClick={() => setColorTheme('classic')}
              aria-pressed={colorTheme === 'classic'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                colorTheme === 'classic'
                  ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-semibold btn-3d'
                  : 'text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300'
              }`}
            >
              {t.preferences.classicLabel}
            </button>
          </div>

          <div
            role="group"
            aria-label={t.preferences.templateLabel}
            className={`inline-flex items-center gap-1 p-1 track-3d border rounded-control shrink-0 ${
              isSaffron
                ? 'bg-orange-50/85 dark:bg-[#07160F] border-orange-200/80 dark:border-emerald-400/25'
                : 'bg-slate-100/90 dark:bg-[#091430] border-indigo-200/70 dark:border-violet-400/25'
            }`}
          >
            <Palette
              className={`w-3.5 h-3.5 ml-1.5 mr-0.5 ${
                isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-cyan-600 dark:text-cyan-400'
              }`}
              aria-hidden="true"
            />
            {TEMPLATES.map((tpl) => {
              const active = designTemplate === tpl;
              const tplBg = isSaffron
                ? tpl === 'growth'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white'
                  : tpl === 'editorial'
                    ? 'bg-gradient-to-r from-emerald-600 to-green-700 text-white'
                    : 'bg-gradient-to-r from-orange-600 to-emerald-600 text-white'
                : tpl === 'growth'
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
                  className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                    active
                      ? `${tplBg} font-semibold btn-3d`
                      : 'text-slate-700 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300'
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
            className={`inline-flex items-center gap-1 p-1 track-3d border rounded-control shrink-0 ${
              isSaffron
                ? 'bg-orange-50/85 dark:bg-[#07160F] border-orange-200/80 dark:border-emerald-400/25'
                : 'bg-slate-100/90 dark:bg-[#091430] border-indigo-200/70 dark:border-violet-400/25'
            }`}
          >
            <Globe
              className={`w-3.5 h-3.5 ml-1.5 mr-0.5 ${
                isSaffron ? 'text-emerald-600 dark:text-emerald-400' : 'text-violet-600 dark:text-violet-400'
              }`}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLanguagePreference('auto')}
              aria-pressed={languagePreference === 'auto'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'auto'
                  ? isSaffron
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold btn-3d'
                    : 'bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold btn-3d'
                  : 'text-slate-700 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300'
              }`}
            >
              {t.preferences.autoLabel} ({detectedBrowserLanguage === 'hi' ? 'हिं' : 'EN'})
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('en')}
              aria-pressed={languagePreference === 'en'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'en'
                  ? isSaffron
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold btn-3d'
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold btn-3d'
                  : 'text-slate-700 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hing')}
              aria-pressed={languagePreference === 'hing'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'hing'
                  ? isSaffron
                    ? 'bg-gradient-to-r from-orange-600 to-emerald-600 text-white font-semibold btn-3d'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold btn-3d'
                  : 'text-slate-700 dark:text-slate-200 hover:text-orange-700 dark:hover:text-emerald-300'
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hi')}
              aria-pressed={languagePreference === 'hi'}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-control transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                languagePreference === 'hi'
                  ? 'bg-gradient-to-r from-emerald-600 to-green-700 text-white font-semibold btn-3d'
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
            className={`min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/95 text-[#0B1F44] dark:text-white border rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer ${
              isSaffron
                ? 'dark:bg-[#0D2118] border-orange-200/80 dark:border-emerald-400/30 hover:border-orange-500'
                : 'dark:bg-[#131F44] border-indigo-200/80 dark:border-violet-400/30 hover:border-cyan-500'
            }`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>{t.preferences.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className={`w-3.5 h-3.5 ${isSaffron ? 'text-orange-600' : 'text-violet-600'}`} aria-hidden="true" />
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
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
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
      colorClass: isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-cyan-600 dark:text-cyan-400',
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
      colorClass: isSaffron ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400',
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
      colorClass: isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-violet-600 dark:text-violet-400',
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
      colorClass: isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-rose-600 dark:text-rose-400',
      icon: MessageSquare,
      onClick: onOpenLiveAdvisor,
    },
  ];

  return (
    <nav
      aria-label="Mobile thumb navigation"
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 dock-3d-glass border-t pb-[env(safe-area-inset-bottom)] ${
        isSaffron
          ? 'border-orange-200/85 dark:border-emerald-500/35'
          : 'border-indigo-200/80 dark:border-violet-500/30'
      }`}
    >
      <div className="h-[2.5px] w-full multicolor-bar" aria-hidden="true" />
      <div className="grid grid-cols-5 min-h-[56px] px-1 py-1 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isAdvisor = item.id === 'advisor';
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`min-h-[48px] px-1 rounded-control flex flex-col items-center justify-center gap-0.5 transition-all active:scale-92 cursor-pointer ${
                item.active
                  ? isSaffron
                    ? 'bg-gradient-to-b from-orange-50 to-emerald-50 dark:from-orange-500/20 dark:to-emerald-500/20 border border-orange-300/70 dark:border-emerald-400/40 btn-3d font-bold ' + item.colorClass
                    : 'bg-gradient-to-b from-cyan-50 to-violet-50 dark:from-cyan-500/20 dark:to-violet-500/20 border border-cyan-300/70 dark:border-violet-400/40 btn-3d font-bold ' + item.colorClass
                  : isAdvisor
                    ? isSaffron
                      ? 'text-orange-700 dark:text-emerald-300 font-semibold'
                      : 'text-cyan-700 dark:text-cyan-300 font-semibold'
                    : 'text-neutral-600 dark:text-[#A3A3A3]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="text-[11px] leading-tight whitespace-nowrap truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  const { language, colorTheme } = useAgency();
  const t = getTranslations(language);
  const isSaffron = colorTheme === 'saffron';

  const legalItems: { id: 'privacy' | 'terms' | 'cookies' | 'accessibility'; label: string }[] = [
    { id: 'privacy', label: language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy' },
    { id: 'terms', label: language === 'hi' ? 'सेवा की शर्तें' : 'Terms of Service' },
    { id: 'cookies', label: language === 'hi' ? 'कुकी नीति' : 'Cookie Policy' },
    { id: 'accessibility', label: language === 'hi' ? 'एक्सेसिबिलिटी' : 'Accessibility' },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className={`band-3d-gradient text-white border-t transition-colors ${
        isSaffron ? 'border-orange-400/35' : 'border-violet-400/30'
      }`}
    >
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
              <span
                className={`font-display text-xl font-extrabold bg-clip-text text-transparent ${
                  isSaffron
                    ? 'bg-gradient-to-r from-orange-300 via-white to-emerald-300'
                    : 'bg-gradient-to-r from-cyan-300 via-violet-200 to-pink-300'
                }`}
              >
                {AGENCY_INFO.brand}
              </span>
            </a>

            <div className="flex items-center gap-3.5 pt-1 p-3.5 rounded-card bg-white/10 border border-white/20 panel-3d-glass">
              <div
                className={`w-12 h-12 rounded-control overflow-hidden border bg-[#F7F7F5] shrink-0 icon-3d ${
                  isSaffron ? 'border-orange-300/65' : 'border-cyan-300/55'
                }`}
              >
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
                <p className="text-sm sm:text-xs text-blue-100/85 leading-relaxed">{t.footer.tagline}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[15px] sm:text-sm leading-relaxed">
            <p className={`font-semibold ${isSaffron ? 'text-orange-300' : 'text-cyan-300'}`}>
              {t.footer.contactHeading}
            </p>
            <p className="font-medium text-white">{AGENCY_INFO.fullName}</p>
            <p className="text-blue-100/90">{AGENCY_INFO.addressLine1}</p>
            <p className="text-[13px] sm:text-xs text-blue-200/80">{AGENCY_INFO.addressLine2}</p>
            <p>
              <a
                href={AGENCY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[13px] sm:text-xs font-semibold hover:underline underline-offset-4 ${
                  isSaffron ? 'text-orange-200' : 'text-cyan-300'
                }`}
              >
                {language === 'hi' ? 'Google Maps पर Yash Cloth House' : 'Yash Cloth House · Google Maps'}
              </a>
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className={`hover:text-white hover:underline underline-offset-4 break-all sm:break-normal ${
                  isSaffron ? 'text-emerald-200' : 'text-cyan-200'
                }`}
              >
                {AGENCY_INFO.email}
              </a>
            </p>
            <div className="space-y-1.5">
              <p className="flex flex-wrap items-center gap-2">
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="font-mono tabular-nums text-white hover:text-orange-200 transition-colors"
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
                  className="font-mono tabular-nums text-white hover:text-orange-200 transition-colors"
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
            <p className={`font-semibold ${isSaffron ? 'text-emerald-300' : 'text-violet-300'}`}>
              {t.footer.pagesHeading}
            </p>
            <ul className="space-y-2 text-blue-100/85">
              <li>
                <a href={routeToHash({ page: 'home' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'services' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gallery' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'about' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'blog' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.blog}
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'contact' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className={`font-semibold ${isSaffron ? 'text-orange-300' : 'text-pink-300'}`}>
              {t.footer.legalHeading}
            </p>
            <ul className="space-y-2 text-blue-100/85">
              {legalItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={routeToHash({ page: 'legal', docId: item.id })}
                    onClick={scrollToTop}
                    className="hover:text-white inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-3 text-[13px] sm:text-xs font-semibold text-amber-300">
              {language === 'hi' ? 'लाइव SaaS पोर्टल्स' : 'Live SaaS Portals'}
            </p>
            <ul className="space-y-2 text-[13px] sm:text-xs text-blue-100/85">
              <li>
                <a href={routeToHash({ page: 'live-agent' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  AI Live Voice Agent →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'yash-cloth' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Yash Cloth Store Demo →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'gym' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Herculis Gym AI →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'bakery' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Devidass Bakery SaaS →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'medical' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Shivay Clinic AI →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'restaurant' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Restaurant Ordering Demo →
                </a>
              </li>
              <li>
                <a href={routeToHash({ page: 'crm' })} onClick={scrollToTop} className="hover:text-white inline-block py-0.5">
                  Business Automation CRM →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] sm:text-xs text-blue-200/80 leading-relaxed">
          <p>{t.footer.rights}</p>
          <p className={`font-mono tabular-nums break-words ${isSaffron ? 'text-orange-200' : 'text-cyan-200'}`}>
            {AGENCY_INFO.email} · {AGENCY_INFO.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
