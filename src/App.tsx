import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedExperienceTrack, setSelectedExperienceTrack] = useState<string>('all');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJumpToTrack = (trackId: string) => {
    setSelectedExperienceTrack(trackId);
    setSelectedProject(null);
    requestAnimationFrame(() => {
      const target = document.getElementById(`track-${trackId}`) ?? document.getElementById('experience');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="architectural-grid min-h-screen bg-[#0A0E14] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection
          selectedTrack={selectedExperienceTrack}
          onSelectTrack={setSelectedExperienceTrack}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationSection />
        <CertificationsSection />
      </main>

      <ContactFooter />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onJumpToTrack={handleJumpToTrack}
      />
    </div>
  );
}
