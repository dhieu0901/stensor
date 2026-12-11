import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SITE_CONTENT, type Lang, type PillarId } from './data/siteContent';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { StorySection, NewsOfficesCareersSection } from './components/CommunityAndAboutSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [activePillar, setActivePillar] = useState<PillarId>('operations');
  const [contactBranch, setContactBranch] = useState<PillarId | 'general'>('operations');

  const dict = SITE_CONTENT[lang];

  const handleSelectPillar = (id: PillarId) => {
    setActivePillar(id);
    setContactBranch(id);
  };

  const handleConsultPillar = (id: PillarId) => {
    setActivePillar(id);
    setContactBranch(id);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-[#F5F4EE] text-[#12131A]">
        <Header lang={lang} onToggleLang={setLang} t={dict.nav} />

        <main className="flex-1">
          <HeroSection
            lang={lang}
            t={dict.hero}
            previews={dict.previews}
            onSelectPillar={handleSelectPillar}
          />

          <StorySection story={dict.storySection} />

          <PillarsSection
            lang={lang}
            t={dict.pillarsSection}
            activePillar={activePillar}
            onSelectPillar={handleSelectPillar}
            onConsultPillar={handleConsultPillar}
          />

          <CapabilitiesSection t={dict.capabilitiesSection} />

          <NewsOfficesCareersSection
            lang={lang}
            news={dict.newsSection}
            offices={dict.officesSection}
            careers={dict.careersSection}
          />

          <ContactAndFooter
            lang={lang}
            t={dict.contactSection}
            footer={dict.footer}
            nav={dict.nav}
            pillars={dict.pillarsSection.items}
            selectedPillar={contactBranch}
            onChangePillar={setContactBranch}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
export default App;
