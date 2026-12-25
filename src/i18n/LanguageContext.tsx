import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Language } from './translations';
import { navigate, parsePath, pathFor } from '../lib/router';

type TranslationSet = typeof translations.en;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSet;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'tr',
  setLang: () => {},
  t: translations.tr as unknown as TranslationSet,
});

// Turkish is the default. English lives at /en, so each language has its own address.
function langFromPath(): Language {
  return window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'tr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(langFromPath);

  useEffect(() => {
    const onPath = () => setLangState(langFromPath());
    window.addEventListener('popstate', onPath);
    window.addEventListener('gd:navigate', onPath);
    return () => {
      window.removeEventListener('popstate', onPath);
      window.removeEventListener('gd:navigate', onPath);
    };
  }, []);

  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    // Stay on the same page (and filter) in the other language.
    const path = pathFor(parsePath(window.location.pathname), newLang);
    navigate(path + window.location.search + window.location.hash, { keepScroll: true });
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] as unknown as TranslationSet }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
