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

function AppShell() {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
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
  const aiChatEndRef = useRef<HTMLDivElement | null>(null);
  const [aiMessages, setAiMessages] = useState<{ id: string; role: 'user' | 'assistant'; text: string }[]>(() => [
    {
      id: 'init',
      role: 'assistant',
      text:
        language === 'hi'
          ? 'नमस्ते! मैं Shivay AI सहायक हूँ। वेबसाइट (₹1,499 से), WhatsApp ऑटोमेशन, AI चैटबॉट या रील्स के बारे में पूछें।'
          : language === 'hing'
            ? 'Namaste! Main Shivay AI assistant hoon. Websites, WhatsApp automation, chatbots ya pricing ke baare me puchiye.'
            : 'Namaste! I am the Shivay AI assistant. Ask me about websites, WhatsApp automation, AI chatbots, or pricing.',
    },
  ]);

  useEffect(() => {
    setAiMessages((prev) => {
      if (prev.length !== 1 || prev[0]?.id !== 'init') return prev;
      return [
        {
          id: 'init',
          role: 'assistant',
          text:
            language === 'hi'
              ? 'नमस्ते! मैं Shivay AI सहायक हूँ। वेबसाइट (₹1,499 से), WhatsApp ऑटोमेशन, AI चैटबॉट या रील्स के बारे में पूछें।'
              : language === 'hing'
                ? 'Namaste! Main Shivay AI assistant hoon. Websites, WhatsApp automation, chatbots ya pricing ke baare me puchiye.'
                : 'Namaste! I am the Shivay AI assistant. Ask me about websites, WhatsApp automation, AI chatbots, or pricing.',
        },
      ];
    });
  }, [language]);

  useEffect(() => {
    if (waWidgetOpen && widgetMode === 'ai') {
      aiChatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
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

  const sendWidgetMessage = async (rawQuestion: string) => {
    const q = rawQuestion.trim();
    if (!q || aiLoading) return;
    setAiMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: q }]);
    setAiInput('');
    setAiLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch('/api/ai-agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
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
          ? `कृपया इस पर तुरंत मदद के लिए ${AGENCY_INFO.phone} पर कॉल या WhatsApp करें।`
          : `For instant help with "${q}", reach Anuj Vishnoi on ${AGENCY_INFO.phone}.`);
      setAiMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
    } catch {
      const lower = q.toLowerCase();
      let reply =
        language === 'hi'
          ? `त्वरित उत्तर व फ्री ऑडिट के लिए सीधे WhatsApp या कॉल (${AGENCY_INFO.phone}) पर जुड़ें।`
          : `For instant pricing & Free 15-Min Audit on "${q}", chat on WhatsApp or call ${AGENCY_INFO.phone}.`;
      if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost') || lower.includes('किमत') || lower.includes('कीमत') || lower.includes('rate')) {
        reply =
          language === 'hi'
            ? `पैकेज: Quick Start ₹450 से, High-Speed Website + WhatsApp ₹3,500 से, AI Chatbot ₹1,499/माह से और Ads ₹2,499/माह से। अभी बुक करने के लिए ${AGENCY_INFO.phone} पर संपर्क करें।`
            : `Packages: Quick Start from ₹450, High-Speed Website from ₹3,500, 24/7 AI Chatbot from ₹1,499/mo, and 15KM Meta/Google Ads from ₹2,499/mo. WhatsApp ${AGENCY_INFO.phone} to start!`;
      } else if (lower.includes('demo') || lower.includes('डेमो') || lower.includes('bakery') || lower.includes('clinic') || lower.includes('gym')) {
        reply =
          language === 'hi'
            ? 'आप ऊपर गैलरी/डेमो सेक्शन में जाकर Bakery, Clinic, Gym, Cloth Store और Automation CRM के लाइव डेमो देख सकते हैं।'
            : 'Check our Gallery & Demos page to test live interactive portals for Bakery, Clinic SaaS, Gym AI, Cloth Store, and Business CRM!';
      } else if (lower.includes('audit') || lower.includes('ऑडिट') || lower.includes('meeting') || lower.includes('book')) {
        reply =
          language === 'hi'
            ? `फ्री 15-मिनट ग्रोथ ऑडिट बुक करने के लिए ${AGENCY_INFO.phone} पर WhatsApp या कॉल करें — हम आज ही स्लॉट कन्फर्म करेंगे।`
            : `To book your Free 15-Min Growth Audit, WhatsApp or call ${AGENCY_INFO.phone} — our Kashipur team responds in under 15 minutes!`;
      }
      setAiMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
    } finally {
      window.clearTimeout(timeoutId);
      setAiLoading(false);
    }
  };

  const handleWidgetAiSend = async (e: FormEvent) => {
    e.preventDefault();
    await sendWidgetMessage(aiInput);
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
    }
  };

  const quickTopics =
    language === 'hi'
      ? [
          'क्विक स्टार्ट (₹450) व वेबसाइट (₹1,499)',
          '24/7 AI चैटबॉट (हिंदी + English)',
          '15KM Meta & Google एड्स',
          'फ्री 15-मिनट बिज़नेस ऑडिट',
        ]
      : language === 'hing'
        ? [
            'Quick Start (₹450) & Website (₹1,499)',
            '24/7 AI Chatbot Demo',
            '15KM Local Meta/Google Ads',
            'Free 15-Min Business Audit',
          ]
        : [
            'Quick Start (₹450) & Website (₹1,499)',
            'Custom 24/7 AI Chatbot Demo',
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
              className={`w-[calc(100vw-1.5rem)] max-w-[356px] max-h-[72vh] flex flex-col rounded-card panel-3d-glass text-[#0B1F44] dark:text-white border overflow-hidden ${
                isSaffron
                  ? 'border-orange-200/80 dark:border-emerald-700/50'
                  : 'border-slate-200 dark:border-[#243B6B]'
              }`}
            >
              <div className="multicolor-bar h-1 w-full shrink-0" aria-hidden="true" />
              <div className="band-3d-gradient text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <p className="font-display text-[15px] sm:text-sm font-bold flex items-center gap-1.5">
                    <Sparkles className={`w-3.5 h-3.5 shrink-0 ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`} />
                    <span className="truncate">Shivay Live AI + WhatsApp</span>
                  </p>
                  <p className={`text-xs sm:text-[11px] leading-snug ${isSaffron ? 'text-orange-200' : 'text-cyan-200'}`}>
                    {language === 'hi'
                      ? '24/7 लाइव AI उत्तर व सीधा WhatsApp'
                      : 'Instant AI Assistant & Direct WhatsApp'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaWidgetOpen(false)}
                  aria-label="Close chat widget"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-control bg-white/12 hover:bg-white/22 btn-3d inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                className={`track-3d mx-3 mt-3 grid grid-cols-2 gap-1.5 p-1 border rounded-control text-[13px] sm:text-xs font-semibold ${
                  isSaffron
                    ? 'border-orange-200/80 dark:border-emerald-800/50'
                    : 'border-slate-200 dark:border-[#243B6B]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setWidgetMode('ai')}
                  className={`min-h-[40px] py-2 rounded-control cursor-pointer transition-colors ${
                    widgetMode === 'ai'
                      ? isSaffron
                        ? 'btn-3d bg-gradient-to-r from-orange-600 to-green-700 text-white'
                        : 'btn-3d bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Live AI Chat
                </button>
                <button
                  type="button"
                  onClick={() => setWidgetMode('wa')}
                  className={`min-h-[40px] py-2 rounded-control cursor-pointer transition-colors ${
                    widgetMode === 'wa'
                      ? 'btn-3d bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  WhatsApp Chat
                </button>
              </div>

              {widgetMode === 'ai' ? (
                <div className="p-3.5 space-y-2.5 overflow-y-auto">
                  <div className="h-44 overflow-y-auto space-y-2 pr-1">
                    {aiMessages.map((m) => (
                      <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[88%] px-3 py-2 rounded-control text-[14px] sm:text-[13px] leading-relaxed break-words ${
                            m.role === 'user'
                              ? isSaffron
                                ? 'btn-3d bg-gradient-to-r from-orange-600 to-green-700 text-white'
                                : 'btn-3d bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                              : isSaffron
                                ? 'tile-3d-inset border border-orange-200/80 dark:border-emerald-800/60'
                                : 'tile-3d-inset border border-slate-200 dark:border-[#243B6B]'
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}
                    {aiLoading && (
                      <p className="text-xs text-slate-500 font-medium">
                        {language === 'hi' ? 'सोच रहा हूँ...' : 'Thinking...'}
                      </p>
                    )}
                    <div ref={aiChatEndRef} />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(language === 'hi'
                      ? ['कीमत क्या है?', 'लाइव डेमो दिखाएं', 'फ्री 15-मिनट ऑडिट']
                      : language === 'hing'
                        ? ['Pricing kya hai?', 'Live demos dikhao', 'Free 15-min audit']
                        : ['Website pricing?', 'Show live demos', 'Book free audit']
                    ).map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        disabled={aiLoading}
                        onClick={() => void sendWidgetMessage(chip)}
                        className={`min-h-[38px] px-2.5 py-1.5 text-[13px] sm:text-xs font-medium rounded-control surface-3d-gradient btn-3d hover:text-white border transition-colors cursor-pointer disabled:opacity-50 text-left ${
                          isSaffron
                            ? 'hover:bg-orange-600 border-orange-200/80 dark:border-emerald-800/60'
                            : 'hover:bg-cyan-600 border-slate-200 dark:border-[#243B6B]'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleWidgetAiSend} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder={language === 'hi' ? 'AI से कीमत या डेमो पूछें...' : 'Ask AI about pricing or demos...'}
                      className="flex-1 min-w-0 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-base sm:text-xs input-3d rounded-control"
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
                    className={`w-full min-h-[40px] text-[13px] sm:text-xs font-semibold hover:underline inline-flex items-center justify-center gap-1 cursor-pointer ${
                      isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    <span>{language === 'hi' ? 'वॉयस AI एजेंट पोर्टल खोलें' : 'Open Full Voice AI Agent'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="p-3.5 space-y-3 overflow-y-auto">
                  <p className="text-[13px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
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
                        className={`min-h-[38px] inline-flex items-center px-2.5 py-1.5 text-[13px] sm:text-xs font-medium rounded-control surface-3d-gradient btn-3d hover:text-white border transition-colors ${
                          isSaffron
                            ? 'hover:bg-orange-600 border-orange-200/80 dark:border-emerald-800/60'
                            : 'hover:bg-violet-600 border-slate-200 dark:border-[#243B6B]'
                        }`}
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
                      className="flex-1 min-w-0 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-base sm:text-xs input-3d rounded-control"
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
              className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 text-[13px] sm:text-sm font-semibold rounded-control multicolor-btn shadow-lg whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
            </a>

            <button
              type="button"
              onClick={() => setWaWidgetOpen((prev) => !prev)}
              aria-expanded={waWidgetOpen}
              aria-label="Shivay AI and WhatsApp Widget"
              className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 text-[13px] sm:text-sm font-semibold rounded-control bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-[#052E16] border border-emerald-700/20 shadow-lg btn-3d whitespace-nowrap cursor-pointer"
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
