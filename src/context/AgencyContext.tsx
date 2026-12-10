import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DesignTemplate,
  Language,
  LanguagePreference,
  ProjectCaseStudy,
  ThemeMode,
} from '../types';

interface AgencyContextValue {
  language: Language;
  languagePreference: LanguagePreference;
  detectedBrowserLanguage: Language;
  setLanguagePreference: (pref: LanguagePreference) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  designTemplate: DesignTemplate;
  setDesignTemplate: (tpl: DesignTemplate) => void;
  customDemos: ProjectCaseStudy[];
  addCustomDemo: (demo: ProjectCaseStudy) => void;
  updateCustomDemo: (demo: ProjectCaseStudy) => void;
  deleteCustomDemo: (id: string) => void;
}

const AgencyContext = createContext<AgencyContextValue | null>(null);

export function AgencyProvider({ children }: { children: React.ReactNode }) {
  const detectedBrowserLanguage: Language =
    typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('hi')
      ? 'hi'
      : 'en';

  const [languagePreference, setLanguagePreferenceState] = useState<LanguagePreference>(() => {
    if (typeof window === 'undefined') return 'auto';
    const saved = window.localStorage.getItem('shivay_lang_pref');
    return saved === 'en' || saved === 'hi' || saved === 'hing' || saved === 'auto'
      ? saved
      : 'auto';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('shivay_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'light';
  });

  const [designTemplate, setDesignTemplateState] = useState<DesignTemplate>(() => {
    if (typeof window === 'undefined') return 'growth';
    const saved = window.localStorage.getItem('shivay_template');
    return saved === 'growth' || saved === 'editorial' || saved === 'swiss' ? saved : 'growth';
  });

  const [customDemos, setCustomDemos] = useState<ProjectCaseStudy[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('shivay_custom_demos');
      return raw ? (JSON.parse(raw) as ProjectCaseStudy[]) : [];
    } catch {
      return [];
    }
  });

  const language: Language =
    languagePreference === 'auto' ? detectedBrowserLanguage : languagePreference;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('shivay_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-template', designTemplate);
    window.localStorage.setItem('shivay_template', designTemplate);
  }, [designTemplate]);

  useEffect(() => {
    document.documentElement.lang = language === 'hing' ? 'hi' : language;
    window.localStorage.setItem('shivay_lang_pref', languagePreference);
  }, [language, languagePreference]);

  const persistCustomDemos = (next: ProjectCaseStudy[]) => {
    setCustomDemos(next);
    try {
      window.localStorage.setItem('shivay_custom_demos', JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const addCustomDemo = (demo: ProjectCaseStudy) => {
    persistCustomDemos([{ ...demo, isCustomDemo: true }, ...customDemos]);
  };

  const updateCustomDemo = (demo: ProjectCaseStudy) => {
    persistCustomDemos(
      customDemos.map((item) => (item.id === demo.id ? { ...demo, isCustomDemo: true } : item))
    );
  };

  const deleteCustomDemo = (id: string) => {
    persistCustomDemos(customDemos.filter((item) => item.id !== id));
  };

  return (
    <AgencyContext.Provider
      value={{
        language,
        languagePreference,
        detectedBrowserLanguage,
        setLanguagePreference: setLanguagePreferenceState,
        theme,
        toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
        designTemplate,
        setDesignTemplate: setDesignTemplateState,
        customDemos,
        addCustomDemo,
        updateCustomDemo,
        deleteCustomDemo,
      }}
    >
      {children}
    </AgencyContext.Provider>
  );
}

export function useAgency() {
  const ctx = useContext(AgencyContext);
  if (!ctx) throw new Error('useAgency must be used inside AgencyProvider');
  return ctx;
}
