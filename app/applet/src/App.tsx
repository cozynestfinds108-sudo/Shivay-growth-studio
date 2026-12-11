import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Phone, X, Send, Bot, ArrowUpRight, Sparkles } from 'lucide-react';
import { AgencyProvider, useAgency } from './context/AgencyContext';
import {
  AGENCY_INFO,
  buildWhatsAppHref,
  getTranslations,
  navigateTo,
  parseHashRoute,
} from './data/fullAgencyData';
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
import {
  YashClothStorePortal,
  RestaurantDemoPortal,
  ClothingSaasPortal,
  AutomationCrmPortal,
} from './components/MoreDemos';
import { LiveAgentPortal } from './components/LiveAgentPortal';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

function getInitialGreeting(language: string): string {
  if (language === 'hi') {
    return 'नमस्ते! मैं Shivay AI सहायक हूँ। वेबसाइट, WhatsApp ऑटोमेशन, AI चैटबॉट या पैकेज की कीमतों के बारे में पूछें।';
  }
  if (language === 'hing') {
    return 'Namaste! Main Shivay AI assistant hoon. Websites, WhatsApp automation, AI chatbots ya pricing ke baare mein puchiye.';
  }
  return 'Namaste! I am the Shivay AI assistant. Ask me about websites, WhatsApp automation, AI chatbots, or pricing.';
}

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
  const [widgetMode, setWidgetMode] = useState<'ai' | 'wa'>('ai');
  const [waDraft, setWaDraft] = useState('');

  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'init',
      role: 'assistant',
      text: getInitialGreeting(language),
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Sync initial greeting when user switches language
  useEffect(() => {
    setAiMessages((prev) =>
      prev.map((m) => (m.id === 'init' ? { ...m, text: getInitialGreeting(language) } : m))
    );
  }, [language]);

  // Auto-scroll AI chat to latest message
  useEffect(() => {
    if (waWidgetOpen && widgetMode === 'ai') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, aiLoading, waWidgetOpen, widgetMode]);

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

  const handleWidgetAiSend = async (e: FormEvent) => {
    e.preventDefault();
    const q = aiInput.trim();
    if (!q || aiLoading) return;
    setAiMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: q }]);
    setAiInput('');
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai-agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'gemini',
          message: q,
          language,
          history: aiMessages.slice(-4).map((m) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.text,
          })),
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_HOST');
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'API_ERROR');
      }
      const reply =
        data?.reply ||
        (language === 'hi'
          ? `इस विषय पर तुरंत मदद के लिए ${AGENCY_INFO.phone} पर कॉल या WhatsApp करें।`
          : language === 'hing'
            ? `"${q}" par turant help ke liye ${AGENCY_INFO.phone} par call ya WhatsApp karein.`
            : `For instant help with "${q}", reach out on WhatsApp or call ${AGENCY_INFO.phone}.`);
      setAiMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
    } catch {
      const lower = q.toLowerCase();
      let reply =
        language === 'hi'
          ? `त्वरित उत्तर व फ्री 15-मिनट बिज़नेस ऑडिट के लिए सीधे WhatsApp या कॉल (${AGENCY_INFO.phone}) पर जुड़ें।`
          : language === 'hing'
            ? `Instant reply aur Free 15-Min Audit ke liye seedha WhatsApp ya call (${AGENCY_INFO.phone}) par judein.`
            : `For instant pricing & a Free 15-Min Audit on "${q}", chat on WhatsApp or call ${AGENCY_INFO.phone}.`;
      if (
        lower.includes('price') ||
        lower.includes('pricing') ||
        lower.includes('cost') ||
        lower.includes('किमत') ||
        lower.includes('कीमत') ||
        lower.includes('rate') ||
        lower.includes('charge') ||
        lower.includes('plan')
      ) {
        reply =
          language === 'hi'
            ? `हमारे पैकेज: Quick Start ₹450 से, High-Speed Website + WhatsApp ₹3,500 से, 24/7 AI Chatbot ₹1,499/माह से और 15KM Local Ads ₹2,499/माह से। शुरू करने के लिए ${AGENCY_INFO.phone} पर संपर्क करें।`
            : language === 'hing'
              ? `Packages: Quick Start ₹450 se, High-Speed Website + WhatsApp ₹3,500 se, 24/7 AI Chatbot ₹1,499/mo se, aur 15KM Meta/Google Ads ₹2,499/mo se. Start karne ke liye ${AGENCY_INFO.phone} par WhatsApp karein!`
              : `Packages: Quick Start from ₹450, High-Speed Website + WhatsApp from ₹3,500, 24/7 AI Chatbot from ₹1,499/mo, and 15KM Meta/Google Ads from ₹2,499/mo. WhatsApp ${AGENCY_INFO.phone} to get started!`;
      } else if (
        lower.includes('demo') ||
        lower.includes('डेमो') ||
        lower.includes('gallery') ||
        lower.includes('bakery') ||
        lower.includes('clinic') ||
        lower.includes('gym') ||
        lower.includes('restaurant') ||
        lower.includes('cloth')
      ) {
        reply =
          language === 'hi'
            ? 'आप ऊपर गैलरी और डेमो सेक्शन में जाकर Bakery, Clinic, Gym, Restaurant, Cloth Store और Automation CRM के लाइव इंटरैक्टिव डेमो देख सकते हैं।'
            : language === 'hing'
              ? 'Aap Gallery & Demos section mein jaakar Bakery, Clinic, Gym, Restaurant, Cloth Store aur Automation CRM ke live interactive demos check kar sakte hain.'
              : 'Visit our Gallery & Demos page to test live interactive portals for Bakery, Clinic SaaS, Gym AI, Restaurant, Cloth Store, and Business CRM!';
      }
      setAiMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
    } finally {
      setAiLoading(false);
    }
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
      case 'yash-cloth':
        return <YashClothStorePortal key={`yash-cloth-${language}`} />;
      case 'restaurant':
        return <RestaurantDemoPortal key={`restaurant-${language}`} />;
      case 'clothing-saas':
        return <ClothingSaasPortal key={`clothing-saas-${language}`} />;
      case 'crm':
        return <AutomationCrmPortal key={`crm-${language}`} />;
      case 'live-agent':
        return <LiveAgentPortal key={`live-agent-${language}`} />;
      default:
        return (
          <HomePage
            onOpenFreeAudit={() => setAuditOpen(true)}
            onOpenLiveAdvisor={() => setAdvisorOpen(true)}
            onOpenAddDemo={openAddDemo}
          />
        );
    }
  };

  const quickTopics =
    language === 'hi'
      ? [
          'क्विक स्टार्ट (₹450) व वेबसाइट (₹3,500)',
          '24/7 AI चैटबॉट (₹1,499/माह)',
          '15KM Meta & Google एड्स',
          'फ्री 15-मिनट बिज़नेस ऑडिट',
        ]
      : language === 'hing'
        ? [
            'Quick Start (₹450) & Website (₹3,500)',
            '24/7 AI Chatbot (₹1,499/mo)',
            '15KM Local Meta/Google Ads',
            'Free 15-Min Business Audit',
          ]
        : [
            'Quick Start (₹450) & Website (₹3,500)',
            'Custom 24/7 AI Chatbot (₹1,499/mo)',
            '15KM Geo-Targeted Meta/Google Ads',
            'Free 15-Min Business Audit',
          ];

  return (
    <div
      id="top"
      className="min-h-screen hero-3d-mesh text-[var(--tpl-ink)] flex flex-col transition-colors"
    >
      <SiteHeader currentRoute={route} />
      <PreferencesToolbar />

      <main className="flex-1">{renderPage()}</main>

      <SiteFooter />

      <MobileBottomDock currentRoute={route} onOpenLiveAdvisor={() => setAdvisorOpen(true)} />

      {/* FLOATING 3D AI + WHATSAPP CHAT WIDGET & CALL NOW (BOTTOM-RIGHT) */}
      {route.page !== 'live-agent' && (
        <div className="fixed bottom-[calc(4.15rem+env(safe-area-inset-bottom))] right-3 md:bottom-5 md:right-5 z-40 flex flex-col items-end gap-2 max-w-[calc(100vw-1.5rem)]">
          {waWidgetOpen && (
            <div
              role="dialog"
              aria-label="Shivay Live AI & WhatsApp Widget"
              className="w-[calc(100vw-1.5rem)] max-w-[356px] max-h-[70vh] flex flex-col rounded-card surface-3d-gradient text-[#0B1F44] dark:text-white border border-slate-200 dark:border-[#243B6B] shadow-2xl overflow-hidden card-3d"
            >
              <div className="multicolor-bar h-1 w-full shrink-0" aria-hidden="true" />
              <div className="band-3d-gradient text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold flex items-center gap-1.5 truncate">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="truncate">Shivay Live AI + WhatsApp</span>
                  </p>
                  <p className="text-[11px] text-cyan-200 truncate">
                    {language === 'hi'
                      ? '24/7 लाइव AI उत्तर व सीधा WhatsApp'
                      : language === 'hing'
                        ? '24/7 Live AI Reply & Direct WhatsApp'
                        : 'Instant AI Assistant & Direct WhatsApp'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaWidgetOpen(false)}
                  aria-label="Close chat widget"
                  className="w-10 h-10 rounded-control bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 border-b border-slate-200 dark:border-[#243B6B] text-xs font-semibold shrink-0">
                <button
                  type="button"
                  onClick={() => setWidgetMode('ai')}
                  className={`py-2.5 cursor-pointer transition-colors ${
                    widgetMode === 'ai'
                      ? 'bg-gradient-to-r from-cyan-500/15 to-violet-500/15 text-cyan-700 dark:text-cyan-300 border-b-2 border-cyan-500'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  Live AI Chat
                </button>
                <button
                  type="button"
                  onClick={() => setWidgetMode('wa')}
                  className={`py-2.5 cursor-pointer transition-colors ${
                    widgetMode === 'wa'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-b-2 border-emerald-500'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  WhatsApp Chat
                </button>
              </div>

              {widgetMode === 'ai' ? (
                <div className="p-3.5 space-y-2.5">
                  <div className="h-44 overflow-y-auto space-y-2 pr-1">
                    {aiMessages.map((m) => (
                      <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[85%] px-3 py-2 rounded-control text-xs leading-relaxed ${
                            m.role === 'user'
                              ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                              : 'bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B]'
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}
                    {aiLoading && (
                      <p className="text-[11px] text-slate-500 font-medium">
                        {language === 'hi' ? 'सोच रहा हूँ...' : language === 'hing' ? 'Soch raha hoon...' : 'Thinking...'}
                      </p>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <form onSubmit={handleWidgetAiSend} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder={
                        language === 'hi'
                          ? 'AI से कीमत या डेमो पूछें...'
                          : language === 'hing'
                            ? 'AI se pricing ya demo puchein...'
                            : 'Ask AI about pricing or demos...'
                      }
                      className="flex-1 min-w-0 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-sm sm:text-xs bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                    <button
                      type="submit"
                      disabled={aiLoading}
                      aria-label="Send AI chat message"
                      className="min-h-[44px] min-w-[44px] sm:min-h-[40px] px-3 rounded-control multicolor-btn inline-flex items-center justify-center cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </button>
                  </form>

                  <button
                    type="button"
                    onClick={() => {
                      setWaWidgetOpen(false);
                      navigateTo({ page: 'live-agent' });
                    }}
                    className="w-full min-h-[40px] text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:underline inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>
                      {language === 'hi'
                        ? 'वॉयस AI एजेंट पोर्टल खोलें'
                        : language === 'hing'
                          ? 'Voice AI Agent Portal Kholein'
                          : 'Open Full Voice AI Agent'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="p-3.5 space-y-3 overflow-y-auto">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'hi'
                      ? 'नीचे एक विषय चुनें या अपना संदेश लिखकर सीधे WhatsApp पर चैट शुरू करें:'
                      : language === 'hing'
                        ? 'Neeche ek topic chunein ya apna message likhkar seedha WhatsApp par chat shuru karein:'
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
                        className="px-2.5 py-2 text-[11px] font-medium rounded-control bg-white dark:bg-[#071224] hover:bg-violet-600 hover:text-white border border-slate-200 dark:border-[#243B6B] transition-colors"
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
                      placeholder={
                        language === 'hi'
                          ? 'अपना संदेश लिखें...'
                          : language === 'hing'
                            ? 'Apna message likhein...'
                            : 'Type your message...'
                      }
                      className="flex-1 min-w-0 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-sm sm:text-xs bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                    <a
                      href={buildWhatsAppHref(
                        waDraft.trim() || t.common.whatsappGreeting,
                        AGENCY_INFO.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Send WhatsApp message"
                      className="min-h-[44px] min-w-[44px] sm:min-h-[40px] px-3 inline-flex items-center justify-center rounded-control bg-[#25D366] hover:bg-[#1EB956] text-[#052E16] font-semibold btn-3d shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-2">
            <a
              href={AGENCY_INFO.phoneHref}
              aria-label={language === 'hi' ? 'अभी कॉल करें' : 'Call Now'}
              className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-control multicolor-btn shadow-lg whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
            </a>

            <button
              type="button"
              onClick={() => setWaWidgetOpen((prev) => !prev)}
              aria-expanded={waWidgetOpen}
              aria-label="Shivay AI and WhatsApp Widget"
              className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-control bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-[#052E16] border border-emerald-700/20 shadow-lg btn-3d whitespace-nowrap cursor-pointer"
            >
              <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'AI / WhatsApp' : 'AI & WhatsApp'}</span>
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
