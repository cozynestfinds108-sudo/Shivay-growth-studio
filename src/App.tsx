import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { AgencyProvider, useAgency } from './context/AgencyContext';
import { getTranslations, parseHashRoute } from './data/fullAgencyData';
import { ProjectCaseStudy, RouteState } from './types';
import { SiteHeader, PreferencesToolbar, MobileBottomDock, SiteFooter } from './components/NavbarAndPrefs';
import { FreeAuditModal, LiveAdvisorModal, AddDemoWorkModal } from './components/AgencyModals';
import { PortfolioSection } from './components/PortfolioSection';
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

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAddDemo = (editing?: ProjectCaseStudy) => {
    setEditingDemo(editing || null);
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
        return <PortfolioSection onOpenAddDemo={openAddDemo} />;
      case 'project':
        return <ProjectDetailPage projectId={route.projectId} />;
      case 'gallery':
        return <GalleryPage />;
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
    }
  };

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

      <button
        type="button"
        onClick={() => setAdvisorOpen(true)}
        className="hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 h-11 px-4 text-sm font-semibold rounded-control multicolor-btn border border-white/20 whitespace-nowrap cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.liveAdvisor.triggerLabel}</span>
      </button>

      <FreeAuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
      <LiveAdvisorModal open={advisorOpen} onClose={() => setAdvisorOpen(false)} />
      <AddDemoWorkModal
        open={addDemoOpen}
        editingProject={editingDemo}
        onClose={() => {
          setAddDemoOpen(false);
          setEditingDemo(null);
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
