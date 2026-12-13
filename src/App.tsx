import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  SITE_CONTENT,
  type Lang,
  type PillarId,
  type ThemeMode,
} from './data/siteContent';
import { Header } from './components/Header';
import { SCurveRail } from './components/SCurveRail';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { PillarsSection } from './components/PillarsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { WorkflowAndNewsSection } from './components/WorkflowAndNewsSection';
import { StudioAndCareersSection } from './components/StudioAndCareersSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('stensor-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });
  const [seed, setSeed] = useState<number>(() =>
    Math.floor(1000 + Math.random() * 9000),
  );
  const [activePillar, setActivePillar] = useState<PillarId>('operations');
  const [contactBranch, setContactBranch] = useState<PillarId | 'general'>('operations');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('stensor-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const dict = SITE_CONTENT[lang];

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleMutateSeed = () => {
    setSeed(Math.floor(1000 + Math.random() * 9000));
  };

  const handlePickDomainFromHero = (id: PillarId, scrollToBench = false) => {
    setActivePillar(id);
    setContactBranch(id);
    if (scrollToBench) {
      document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPillar = (id: PillarId) => {
    setActivePillar(id);
    setContactBranch(id);
  };

  const handleConsultPillar = (id: PillarId) => {
    setActivePillar(id);
    setContactBranch(id);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <Header
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          t={dict.nav}
        />

        <SCurveRail nodes={dict.sNodes} />

        <main className="flex-1">
          <HeroSection
            lang={lang}
            t={dict.hero}
            theme={theme}
            seed={seed}
            onMutateSeed={handleMutateSeed}
            activePillar={activePillar}
            onPickDomain={handlePickDomainFromHero}
          />

          <StorySection t={dict.story} sNodes={dict.sNodes} />

          <PillarsSection
            lang={lang}
            t={dict.solutions}
            activePillar={activePillar}
            onSelectPillar={handleSelectPillar}
            onConsultPillar={handleConsultPillar}
          />

          <CapabilitiesSection t={dict.capabilities} />

          <WorkflowAndNewsSection t={dict.workflow} />

          <StudioAndCareersSection lang={lang} t={dict.studio} />

          <ContactAndFooter
            lang={lang}
            t={dict.contact}
            footer={dict.footer}
            nav={dict.nav}
            pillars={dict.solutions.items}
            selectedPillar={contactBranch}
            onChangePillar={setContactBranch}
            seed={seed}
            onMutateSeed={handleMutateSeed}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
export default App;
