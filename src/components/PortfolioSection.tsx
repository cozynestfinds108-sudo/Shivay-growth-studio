import { useState } from 'react';
import { ArrowUpRight, Plus, Pencil, Trash2 } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  SERVICE_DEMO_CATEGORIES,
  getPortfolioProjects,
  getTranslations,
  navigateTo,
  routeToHash,
} from '../data/fullAgencyData';
import { ProjectCaseStudy } from '../types';
import { SmartImage } from './SmartImage';

export function PortfolioSection({
  id,
  onOpenAddDemo,
  showViewAllLink = false,
}: {
  id?: string;
  onOpenAddDemo: (editing?: ProjectCaseStudy, defaultCategory?: string) => void;
  showViewAllLink?: boolean;
}) {
  const { language, designTemplate, colorTheme, customDemos, deleteCustomDemo } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  const t = getTranslations(language);
  const builtIn = getPortfolioProjects(language);
  const allProjects = [...customDemos, ...builtIn];

  const [filter, setFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: t.common.allWork },
    ...SERVICE_DEMO_CATEGORIES.map((c) => ({
      id: c.id,
      label: language === 'hi' ? c.labelHi : c.labelEn,
    })),
  ];

  const filtered =
    filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter);

  const featuredEditorial = designTemplate === 'editorial' && filtered.length > 0 ? filtered[0] : null;
  const gridProjects = featuredEditorial ? filtered.slice(1) : filtered;

  const cardAccents = isSaffron
    ? [
        { top: 'border-t-orange-500', metric: 'text-orange-600 dark:text-orange-400', btn: 'btn-3d bg-orange-600 hover:bg-orange-700 text-white' },
        { top: 'border-t-emerald-600', metric: 'text-emerald-700 dark:text-emerald-400', btn: 'btn-3d bg-emerald-600 hover:bg-emerald-700 text-white' },
        { top: 'border-t-amber-500', metric: 'text-amber-600 dark:text-amber-400', btn: 'btn-3d bg-amber-600 hover:bg-amber-700 text-white' },
        { top: 'border-t-green-600', metric: 'text-green-700 dark:text-green-400', btn: 'btn-3d bg-green-700 hover:bg-green-800 text-white' },
      ]
    : [
        { top: 'border-t-cyan-500', metric: 'text-cyan-600 dark:text-cyan-400', btn: 'btn-3d bg-cyan-600 hover:bg-cyan-700 text-white' },
        { top: 'border-t-emerald-500', metric: 'text-emerald-600 dark:text-emerald-400', btn: 'btn-3d bg-emerald-600 hover:bg-emerald-700 text-white' },
        { top: 'border-t-amber-500', metric: 'text-amber-600 dark:text-amber-400', btn: 'btn-3d bg-amber-600 hover:bg-amber-700 text-white' },
        { top: 'border-t-violet-500', metric: 'text-violet-600 dark:text-violet-400', btn: 'btn-3d bg-violet-600 hover:bg-violet-700 text-white' },
        { top: 'border-t-rose-500', metric: 'text-rose-600 dark:text-rose-400', btn: 'btn-3d bg-rose-600 hover:bg-rose-700 text-white' },
      ];

  const renderActions = (project: ProjectCaseStudy, accentIdx = 0) => {
    const palette = cardAccents[accentIdx % cardAccents.length];
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'project', projectId: project.id })}
          className={`min-h-[40px] inline-flex items-center text-xs font-semibold ${palette.metric} hover:underline underline-offset-4 cursor-pointer whitespace-nowrap`}
        >
          {t.common.openProjectPage}
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control whitespace-nowrap ${palette.btn}`}
          >
            <span>{language === 'hi' ? 'लाइव वेबसाइट खोलें' : 'Visit Live Website'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : project.demoRoute ? (
          <a
            href={routeToHash(project.demoRoute)}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control whitespace-nowrap ${palette.btn}`}
          >
            <span>{language === 'hi' ? 'लाइव डेमो खोलें' : 'Open Live Demo'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    );
  };

  const renderCustomControls = (project: ProjectCaseStudy) => {
    if (!project.isCustomDemo) return null;
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenAddDemo(project)}
          className="min-h-[36px] px-2 inline-flex items-center gap-1 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'बदलें' : 'Edit'}</span>
        </button>
        {confirmDeleteId === project.id ? (
          <button
            type="button"
            onClick={() => {
              deleteCustomDemo(project.id);
              setConfirmDeleteId(null);
            }}
            className="min-h-[36px] px-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            {language === 'hi' ? 'हटाएं (Confirm)' : 'Confirm Delete'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDeleteId(project.id)}
            aria-label="Delete custom demo"
            className="min-h-[36px] w-9 inline-flex items-center justify-center text-xs font-medium text-neutral-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  };

  return (
    <section
      id={id}
      className={`py-16 lg:py-24 hero-3d-mesh border-t transition-colors ${
        isSaffron
          ? 'border-orange-200/80 dark:border-emerald-700/35'
          : 'border-indigo-200/70 dark:border-violet-500/25'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-6 pb-10 border-b ${
            isSaffron
              ? 'border-orange-200/80 dark:border-emerald-700/35'
              : 'border-indigo-200/70 dark:border-violet-500/25'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold multicolor-text inline-block">
                {t.common.portfolioEyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                style={{ textWrap: 'balance' }}
              >
                {t.common.portfolioHeading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'bakery' })}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/40 rounded-control btn-3d whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'बेकरी / क्लीनिक / जिम डेमो' : 'Try Live SaaS Portals'}
              </button>

              {showViewAllLink && (
                <a
                  href={routeToHash({ page: 'portfolio' })}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] bg-white dark:bg-[#161616] border border-amber-500/40 rounded-control btn-3d whitespace-nowrap shrink-0"
                >
                  <span>{language === 'hi' ? 'पूरा पोर्टफोलियो देखें' : 'View Full Portfolio'}</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-500" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onOpenAddDemo(undefined, filter !== 'all' ? filter : undefined)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-control multicolor-btn whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'hi' ? 'अपना डेमो वर्क जोड़ें' : 'Add My Demo Work'}</span>
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio work"
            className={`track-3d flex flex-wrap items-center gap-1.5 p-1.5 border rounded-control self-start max-w-full ${
              isSaffron
                ? 'border-orange-200/75 dark:border-emerald-700/40'
                : 'border-indigo-200/70 dark:border-[#1E3A5F]'
            }`}
          >
            {categories.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-control transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? isSaffron
                        ? 'btn-3d bg-gradient-to-r from-orange-600 to-green-700 text-white font-semibold'
                        : 'btn-3d bg-[#1E3A8A] dark:bg-blue-600 text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-[#0B1F44] dark:hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {featuredEditorial && (
          <article
            className={`mt-10 border border-t-4 rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch panel-3d-glass ${
              isSaffron
                ? 'border-orange-200/80 dark:border-emerald-700/45 border-t-orange-500'
                : 'border-indigo-200/80 dark:border-violet-500/35 border-t-cyan-500'
            }`}
          >
            <div
              className={`lg:col-span-6 overflow-hidden border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-[#2E3446] aspect-[9/16] max-h-[560px] mx-auto w-full ${
                featuredEditorial.id === 'shivay-gym-ai'
                  ? 'bg-[#07152e]'
                  : featuredEditorial.id === 'devidass-bakery-saas'
                    ? 'bg-[#14151a]'
                    : featuredEditorial.id === 'shivay-clinic-ai'
                      ? 'bg-[#f0f5fb] dark:bg-[#0e1726]'
                      : featuredEditorial.id === 'yash-cloth-house-web'
                        ? 'bg-[#0c261f]'
                        : 'bg-neutral-200 dark:bg-[#0B0D12]'
              }`}
            >
              <SmartImage
                src={featuredEditorial.image}
                alt={featuredEditorial.imageAlt}
                fallbackTitle={featuredEditorial.title}
                className={`w-full h-full ${
                  featuredEditorial.id === 'devidass-bakery-saas' ||
                  featuredEditorial.id === 'shivay-clinic-ai' ||
                  featuredEditorial.id === 'shivay-gym-ai' ||
                  featuredEditorial.id === 'yash-cloth-house-web'
                    ? 'object-contain'
                    : 'object-cover'
                }`}
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    {featuredEditorial.isCustomDemo && (
                      <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                        {language === 'hi' ? 'मेरा डेमो वर्क · ' : 'Custom Demo · '}
                      </span>
                    )}
                    {featuredEditorial.category} · {featuredEditorial.client}
                  </p>
                  {renderCustomControls(featuredEditorial)}
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] leading-snug">
                  {featuredEditorial.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {featuredEditorial.summary}
                </p>
                <div
                  className={`mt-6 p-3.5 rounded-control tile-3d-inset border flex items-baseline justify-between gap-3 ${
                    isSaffron
                      ? 'border-orange-200/70 dark:border-emerald-700/35'
                      : 'border-indigo-200/60 dark:border-[#2E3446]'
                  }`}
                >
                  <span className="font-mono tabular-nums text-3xl font-bold multicolor-text">
                    {featuredEditorial.metricValue}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-300 text-right">
                    {featuredEditorial.metricLabel} · {featuredEditorial.timeframe}
                  </span>
                </div>
              </div>
              <div
                className={`mt-6 pt-4 border-t ${
                  isSaffron
                    ? 'border-orange-200/70 dark:border-emerald-700/35'
                    : 'border-neutral-200 dark:border-[#2E3446]'
                }`}
              >
                {renderActions(featuredEditorial, 0)}
              </div>
            </div>
          </article>
        )}

        <div
          className={
            designTemplate === 'swiss'
              ? 'mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-300 dark:bg-[#333338] border border-neutral-300 dark:border-[#333338]'
              : 'mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {gridProjects.map((project, idx) => {
            const palette = cardAccents[idx % cardAccents.length];
            return (
              <article
                key={project.id}
                className={
                  designTemplate === 'swiss'
                    ? `surface-3d-gradient border-t-2 ${palette.top} overflow-hidden flex flex-col justify-between card-3d`
                    : `surface-3d-gradient border ${
                        isSaffron
                          ? 'border-orange-200/80 dark:border-emerald-700/45'
                          : 'border-indigo-200/80 dark:border-[#333333]'
                      } border-t-4 ${palette.top} rounded-card overflow-hidden flex flex-col justify-between card-3d`
                }
              >
                <div>
                  <div
                    className={`aspect-[9/16] overflow-hidden border-b border-neutral-200 dark:border-[#2E2E2E] ${
                      project.id === 'shivay-gym-ai'
                        ? 'bg-[#07152e]'
                        : project.id === 'devidass-bakery-saas'
                          ? 'bg-[#14151a]'
                          : project.id === 'shivay-clinic-ai'
                            ? 'bg-[#f0f5fb] dark:bg-[#0e1726]'
                            : project.id === 'yash-cloth-house-web'
                              ? 'bg-[#0c261f]'
                              : 'bg-neutral-200 dark:bg-[#0A0A0A]'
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
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        {project.isCustomDemo && (
                          <span className={`font-semibold ${palette.metric}`}>
                            {language === 'hi' ? 'मेरा डेमो · ' : 'Custom · '}
                          </span>
                        )}
                        {project.category} · {project.client}
                      </p>
                      {renderCustomControls(project)}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {project.summary}
                    </p>
                    <div
                      className={`mt-5 p-3 rounded-control tile-3d-inset border flex items-baseline justify-between gap-3 ${
                        isSaffron
                          ? 'border-orange-200/70 dark:border-emerald-700/35'
                          : 'border-indigo-200/60 dark:border-[#2E2E2E]'
                      }`}
                    >
                      <span className={`font-mono tabular-nums text-2xl font-bold ${palette.metric}`}>
                        {project.metricValue}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-300 text-right">
                        {project.metricLabel} · {project.timeframe}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">{renderActions(project, idx)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
