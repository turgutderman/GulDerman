import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Selected from './components/Selected';
import Gallery from './components/Gallery';
import WorkPage from './components/WorkPage';
import PrivateCollections from './components/PrivateCollections';
import PublicCollections from './components/PublicCollections';
import WorksOverview from './components/WorksOverview';
import AboutSection from './components/AboutSection';
import PressSection from './components/PressSection';
import Timeline from './components/Timeline';
import Inquiries from './components/Inquiries';
import Footer from './components/Footer';
import { ARTWORKS } from './lib/artworks';
import { IMOGA_ARTWORKS } from './lib/catalogue';
import { PRIVATE_ARTWORKS } from './lib/private';
import { BAYREUTH_ARTWORKS } from './lib/museum';
import { workTitle } from './lib/format';
import { navigate, parsePath, pathFor, useLocation, type Route } from './lib/router';

const SITE = 'https://www.gulderman.org';

function Pages() {
  const { pathname, search, hash } = useLocation();
  const { lang, t } = useLanguage();
  const parsed = parsePath(pathname);
  const artwork = parsed.page === 'work'
    ? ARTWORKS.find(a => a.id === parsed.id) ?? IMOGA_ARTWORKS.find(a => a.id === parsed.id)
      ?? PRIVATE_ARTWORKS.find(a => a.id === parsed.id)
      ?? BAYREUTH_ARTWORKS.find(a => a.id === parsed.id)
    : undefined;
  // An unknown work goes to the gallery.
  const route: Route = parsed.page === 'work' && !artwork ? { page: 'works' } : parsed;

  // Old one-page links to the gallery still work.
  useEffect(() => {
    if (route.page === 'home' && hash === '#gallery') navigate(pathFor({ page: 'works' }, lang), { replace: true });
  }, [route.page, hash, lang]);

  const title = artwork
    ? `${workTitle(artwork, lang)} | Gül Derman`
    : route.page === 'works' ? `${t.gallery.heading} | Gül Derman`
    : route.page === 'public' ? `${lang === 'tr' ? 'Kamu Koleksiyonları' : 'Public Collections'} | Gül Derman`
    : route.page === 'private' ? `${t.collections.heading} | Gül Derman` : t.meta.title;
  const trPath = pathFor(route, 'tr');
  const enPath = pathFor(route, 'en');

  useEffect(() => {
    document.title = title;
    const set = (selector: string, attr: string, value: string) => document.querySelector(selector)?.setAttribute(attr, value);
    set('link[hreflang="tr"]', 'href', SITE + trPath);
    set('link[hreflang="x-default"]', 'href', SITE + enPath);
    set('link[hreflang="en"]', 'href', SITE + enPath);
    set('meta[property="og:url"]', 'content', SITE + (lang === 'en' ? enPath : trPath));
  }, [title, trPath, enPath, lang]);

  return (
    <>
      <Navbar route={route} />
      <main>
        {route.page === 'works' && (new URLSearchParams(search).has('k') ? <Gallery search={search} /> : <WorksOverview />)}
        {route.page === 'public' && <PublicCollections />}
        {route.page === 'private' && <PrivateCollections />}
        {route.page === 'work' && artwork && <WorkPage key={lang} artwork={artwork} search={search} />}
        {route.page === 'home' && (
          <>
            <HeroSection />
            <Selected />
            <AboutSection />
            <PressSection />
            <Timeline />
            <Inquiries />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Pages />
    </LanguageProvider>
  );
}
