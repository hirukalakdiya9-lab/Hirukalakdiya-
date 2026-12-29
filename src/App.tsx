import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ProjectShowcaseItem } from './data/portfolioData';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { LaptopDiveSection } from './components/LaptopDiveSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectLightbox } from './components/ProjectLightbox';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectShowcaseItem | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
        <main>
          <HeroSection onNavigate={scrollToSection} />
          <MarqueeSection />
          <AboutSection onContactClick={() => scrollToSection('contact')} />
          <LaptopDiveSection onContactClick={() => scrollToSection('contact')} />
          <ServicesSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection />
        </main>

        <ProjectLightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}
