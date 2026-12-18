import { useEffect, useState } from 'react';
import { LenisProvider } from './lib/lenis';
import { setupThemeTriggers } from './lib/scrollAnimations';
import { Preloader } from './components/layout/Preloader';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ManifestoSection } from './components/sections/ManifestoSection';
import { FeaturedSection } from './components/sections/FeaturedSection';
import { FiguresSection } from './components/sections/FiguresSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { QuoteSection } from './components/sections/QuoteSection';
import { InstagramSection } from './components/sections/InstagramSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('is-locked', !introDone);
  }, [introDone]);

  useEffect(() => {
    const cleanup = setupThemeTriggers();
    return cleanup;
  }, []);

  return (
    <LenisProvider locked={!introDone}>
      <Preloader onComplete={() => setIntroDone(true)} />
      <Header introDone={introDone} />
      <main>
        <HeroSection introDone={introDone} />
        <ManifestoSection />
        <FeaturedSection />
        <FiguresSection />
        <SkillsSection />
        <QuoteSection />
        <InstagramSection />
        <ContactSection />
      </main>
      <Footer />
    </LenisProvider>
  );
}
