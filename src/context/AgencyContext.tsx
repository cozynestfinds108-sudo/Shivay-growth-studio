import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ColorTheme,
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
  colorTheme: ColorTheme;
  setColorTheme: (ct: ColorTheme) => void;
  designTemplate: DesignTemplate;
  setDesignTemplate: (tpl: DesignTemplate) => void;
  customDemos: ProjectCaseStudy[];
  addCustomDemo: (demo: ProjectCaseStudy) => void;
  updateCustomDemo: (demo: ProjectCaseStudy) => void;
  deleteCustomDemo: (id: string) => void;
}

const STORAGE_KEYS = {
  langPref: 'shivay_lang_pref',
  theme: 'shivay_theme',
  colorTheme: 'shivay_color_theme',
  template: 'shivay_template',
  customDemos: 'shivay_custom_demos',
} as const;

const AgencyContext = createContext<AgencyContextValue | null>(null);

export function AgencyProvider({ children }: { children: React.ReactNode }) {
  const detectedBrowserLanguage: Language =
    typeof navigator !== 'undefined' &&
    typeof navigator.language === 'string' &&
    navigator.language.toLowerCase().startsWith('hi')
      ? 'hi'
      : 'en';

  const [languagePreference, setLanguagePreferenceState] = useState<LanguagePreference>(() => {
    if (typeof window === 'undefined') return 'auto';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.langPref);
      return saved === 'en' || saved === 'hi' || saved === 'hing' || saved === 'auto'
        ? saved
        : 'auto';
    } catch {
      return 'auto';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'light' || saved === 'dark' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const [colorTheme, setColorThemeState] = useState<ColorTheme>(() => {
    if (typeof window === 'undefined') return 'saffron';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.colorTheme);
      return saved === 'saffron' || saved === 'classic' ? saved : 'saffron';
    } catch {
      return 'saffron';
    }
  });

  const [designTemplate, setDesignTemplateState] = useState<DesignTemplate>(() => {
    if (typeof window === 'undefined') return 'growth';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.template);
      return saved === 'growth' || saved === 'editorial' || saved === 'swiss' ? saved : 'growth';
    } catch {
      return 'growth';
    }
  });

  const [customDemos, setCustomDemos] = useState<ProjectCaseStudy[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.customDemos);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ProjectCaseStudy[]) : [];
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
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore storage errors in private mode
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-color-theme', colorTheme);
    try {
      window.localStorage.setItem(STORAGE_KEYS.colorTheme, colorTheme);
    } catch {
      // ignore storage errors in private mode
    }
  }, [colorTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-template', designTemplate);
    try {
      window.localStorage.setItem(STORAGE_KEYS.template, designTemplate);
    } catch {
      // ignore storage errors in private mode
    }
  }, [designTemplate]);

  useEffect(() => {
    document.documentElement.lang = language === 'hing' ? 'hi' : language;
    try {
      window.localStorage.setItem(STORAGE_KEYS.langPref, languagePreference);
    } catch {
      // ignore storage errors in private mode
    }
  }, [language, languagePreference]);

  const updateDemosWithStorage = (updater: (prev: ProjectCaseStudy[]) => ProjectCaseStudy[]) => {
    setCustomDemos((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEYS.customDemos, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const addCustomDemo = (demo: ProjectCaseStudy) => {
    updateDemosWithStorage((prev) => [{ ...demo, isCustomDemo: true }, ...prev]);
  };

  const updateCustomDemo = (demo: ProjectCaseStudy) => {
    updateDemosWithStorage((prev) =>
      prev.map((item) => (item.id === demo.id ? { ...demo, isCustomDemo: true } : item))
    );
  };

  const deleteCustomDemo = (id: string) => {
    updateDemosWithStorage((prev) => prev.filter((item) => item.id !== id));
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
        colorTheme,
        setColorTheme: setColorThemeState,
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
