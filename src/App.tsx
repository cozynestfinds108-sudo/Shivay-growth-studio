import { useEffect, useState } from 'react';
import { Phone, X, Send } from 'lucide-react';
import { AgencyProvider, useAgency } from './context/AgencyContext';
import { AGENCY_INFO, buildWhatsAppHref, getTranslations, parseHashRoute } from './data/fullAgencyData';
import { ProjectCaseStudy, RouteState } from './types';
import { SiteHeader, PreferencesToolbar, MobileBottomDock, SiteFooter } from './components/NavbarAndPrefs';
import { FreeAuditModal, LiveAdvisorModal, AddDemoWorkModal } from './components/AgencyModals';
import { ContactSection } from './components/ContactSection';
import {
  HomePage,
  ServicesPage,
  ProjectDetailPage,
  GalleryPage,
  AboutPage,
  BlogPage,
  ArticleDetailPage,
  LegalPage,
} from './components/AgencyPages';
import {
  BakeryPortal,
  MedicalPortal,
  GymPortal,
  WidgetDemoPortal,
  BakeFlowPortal,
} from './components/SaaSDemos';
import { LiveAgentPortal } from './components/LiveAgentPortal';

function AppShell() {
  const { language } = useAgency();
  const t = getTranslations(language);

  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [auditOpen, setAuditOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [addDemoOpen, setAddDemoOpen] = useState(false);
  const [editingDemo, setEditingDemo] = useState<ProjectCaseStudy | null>(null);
  const [defaultDemoCategory, setDefaultDemoCategory] = useState<string | undefined>(undefined);
  const [waWidgetOpen, setWaWidgetOpen] = useState(false);
  const [waDraft, setWaDraft] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAddDemo = (editing?: ProjectCaseStudy, category?: string) => {
    setEditingDemo(editing || null);
    setDefaultDemoCategory(category);
    setAddDemoOpen(true);
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            onOpenFreeAudit={() => setAuditOpen(true)}
            onOpenLiveAdvisor={() => setAdvisorOpen(true)}
            onOpenAddDemo={openAddDemo}
          />
        );
      case 'services':
        return (
          <ServicesPage
            initialServiceId={route.serviceId}
            onOpenFreeAudit={() => setAuditOpen(true)}
          />
        );
      case 'portfolio':
      case 'gallery':
        return <GalleryPage onOpenAddDemo={openAddDemo} />;
      case 'project':
        return <ProjectDetailPage projectId={route.projectId} />;
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage />;
      case 'post':
        return <ArticleDetailPage articleId={route.articleId} />;
      case 'contact':
        return <ContactSection initialServiceId={route.serviceId} />;
      case 'legal':
        return <LegalPage docId={route.docId} />;
      case 'bakery':
        return <BakeryPortal key={`bakery-${language}`} />;
      case 'medical':
        return <MedicalPortal key={`medical-${language}`} />;
      case 'gym':
        return <GymPortal key={`gym-${language}`} />;
      case 'widget-demo':
        return <WidgetDemoPortal key={`widget-${language}`} />;
      case 'bakeflow':
        return <BakeFlowPortal key={`bakeflow-${language}`} />;
      case 'live-agent':
        return <LiveAgentPortal key={`live-agent-${language}`} />;
    }
  };

  const quickTopics =
    language === 'hi'
      ? [
          'वेबसाइट + WhatsApp (₹3,500 से शुरू)',
          '24/7 AI चैटबॉट (हिंदी + English)',
          '15KM Meta & Google एड्स',
          'फ्री 15-मिनट बिज़नेस ऑडिट',
        ]
      : [
          'High-Speed Website @ ₹3,500',
          'Custom 24/7 AI Chatbot Demo',
          '15KM Geo-Targeted Meta/Google Ads',
          'Free 15-Min Business Audit',
        ];

  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] flex flex-col transition-colors"
    >
      <SiteHeader currentRoute={route} />
      <PreferencesToolbar />

      <main className="flex-1">{renderPage()}</main>

      <SiteFooter />

      <MobileBottomDock currentRoute={route} onOpenLiveAdvisor={() => setAdvisorOpen(true)} />

      {/* FLOATING WHATSAPP CHAT WIDGET & CALL NOW (BOTTOM-RIGHT) */}
      {route.page !== 'live-agent' && (
        <div className="fixed bottom-16 right-3 md:bottom-5 md:right-5 z-40 flex flex-col items-end gap-2.5">
          {waWidgetOpen && (
            <div
              role="dialog"
              aria-label="WhatsApp Floating Chat Widget"
              className="w-[305px] sm:w-[330px] rounded-card bg-white dark:bg-[#0F2347] text-[#0B1F44] dark:text-white border border-slate-200 dark:border-[#1E3A5F] shadow-2xl overflow-hidden card-3d"
            >
              <div className="bg-[#0B1F44] dark:bg-[#07152E] text-white px-4 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold">Shivay Growth Studio</p>
                  <p className="text-[11px] text-blue-200">
                    {language === 'hi'
                      ? 'WhatsApp फ्लोटिंग चैट · तुरंत उत्तर'
                      : 'WhatsApp Live Chat · Fast Reply'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaWidgetOpen(false)}
                  aria-label="Close WhatsApp widget"
                  className="w-8 h-8 rounded-control bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'hi'
                    ? 'नीचे एक विषय चुनें या अपना संदेश लिखकर सीधे WhatsApp पर चैट शुरू करें:'
                    : 'Pick a quick topic or type your message to chat directly on WhatsApp:'}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {quickTopics.map((topic) => (
                    <a
                      key={topic}
                      href={buildWhatsAppHref(
                        `Hello Shivay Growth Studio, I want details about: ${topic}`,
                        AGENCY_INFO.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 text-[11px] font-medium rounded-control bg-slate-100 dark:bg-[#0B1933] hover:bg-[#1E3A8A] hover:text-white dark:hover:bg-blue-600 border border-slate-200 dark:border-[#1E3A5F] transition-colors"
                    >
                      {topic}
                    </a>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 pt-1">
                  <input
                    type="text"
                    value={waDraft}
                    onChange={(e) => setWaDraft(e.target.value)}
                    placeholder={language === 'hi' ? 'अपना संदेश लिखें...' : 'Type your message...'}
                    className="flex-1 min-h-[40px] px-3 py-1.5 text-xs bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                  />
                  <a
                    href={buildWhatsAppHref(
                      waDraft.trim() || t.common.whatsappGreeting,
                      AGENCY_INFO.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Send WhatsApp message"
                    className="min-h-[40px] px-3 inline-flex items-center justify-center rounded-control bg-[#25D366] hover:bg-[#1EB956] text-[#052E16] font-semibold"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <a
              href={AGENCY_INFO.phoneHref}
              aria-label={language === 'hi' ? 'अभी कॉल करें' : 'Call Now'}
              className="inline-flex items-center gap-2 h-11 px-4 text-sm font-semibold rounded-control bg-[#0B1F44] hover:bg-[#1E3A8A] text-white border border-blue-400/30 shadow-lg btn-3d whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'अभी कॉल करें' : 'Call Now'}</span>
            </a>

            <button
              type="button"
              onClick={() => setWaWidgetOpen((prev) => !prev)}
              aria-expanded={waWidgetOpen}
              aria-label="WhatsApp Floating Chat Widget"
              className="inline-flex items-center gap-2 h-11 px-4 text-sm font-semibold rounded-control bg-[#25D366] hover:bg-[#1EB956] text-[#052E16] border border-emerald-700/20 shadow-lg btn-3d whitespace-nowrap cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0 fill-current"
                aria-hidden="true"
              >
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
              </svg>
              <span>{language === 'hi' ? 'WhatsApp चैट' : 'WhatsApp Chat'}</span>
            </button>
          </div>
        </div>
      )}

      <FreeAuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
      <LiveAdvisorModal open={advisorOpen} onClose={() => setAdvisorOpen(false)} />
      <AddDemoWorkModal
        open={addDemoOpen}
        editingProject={editingDemo}
        initialCategory={defaultDemoCategory}
        onClose={() => {
          setAddDemoOpen(false);
          setEditingDemo(null);
          setDefaultDemoCategory(undefined);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AgencyProvider>
      <AppShell />
    </AgencyProvider>
  );
}
