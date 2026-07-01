import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SectorPublico } from './components/SectorPublico';
import { Services } from './components/Services';
import { Seguros } from './components/Seguros';
import { Collaborations } from './components/Collaborations';
import { Projects } from './components/Projects';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { CookieSettingsButton } from './components/CookieSettingsButton';

export default function App() {
  const [forceCookieOpen, setForceCookieOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={scrollToSection} />
      <main>
        <Hero onNavigate={scrollToSection} />
        <About />
        <Services onNavigate={scrollToSection} />
        <SectorPublico onNavigate={scrollToSection} />
        <Seguros onNavigate={scrollToSection} />
        <Collaborations onNavigate={scrollToSection} />
        <Projects />
        <FAQ />
        <Contact />
      </main>
      <Footer onNavigate={scrollToSection} />
      <CookieConsent forceOpen={forceCookieOpen} onForceOpenChange={setForceCookieOpen} />
      <CookieSettingsButton onClick={() => setForceCookieOpen(true)} />
    </div>
  );
}
