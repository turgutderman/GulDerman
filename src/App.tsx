import { LanguageProvider } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Gallery from './components/Gallery';
import AboutSection from './components/AboutSection';
import Timeline from './components/Timeline';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <HeroSection />
        <Gallery />
        <AboutSection />
        <Timeline />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
