import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Language } from './translations';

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
    const onPop = () => setLangState(langFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    const path = newLang === 'en' ? '/en' : '/';
    window.history.pushState(null, '', path + window.location.hash);
    setLangState(newLang);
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
