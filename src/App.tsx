import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AllProjectsPage } from './components/AllProjectsPage';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { TeamPage } from './components/TeamPage';
import type { ArchitecturalProject } from './data/studio';

const SECTION_IDS = ['accueil', 'a-propos', 'portfolio', 'services', 'contact'];

type AppView = 'home' | 'all-projects' | 'team';

function getViewFromLocation(): AppView {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;

  if (pathname === '/notre-equipe' || hash === '#notre-equipe') {
    return 'team';
  }
  if (pathname === '/tous-les-projets' || hash === '#tous-les-projets') {
    return 'all-projects';
  }
  return 'home';
}

export default function App() {
  const [view, setView] = useState<AppView>(() => getViewFromLocation());
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [selectedProject, setSelectedProject] = useState<ArchitecturalProject | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const syncFromLocation = () => {
      const nextView = getViewFromLocation();
      setView(nextView);
      if (nextView === 'all-projects') {
        setActiveSection('portfolio');
      } else if (nextView === 'team') {
        setActiveSection('services');
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (view === 'all-projects') {
      setActiveSection('portfolio');
      return;
    }
    if (view === 'team') {
      setActiveSection('services');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [view]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (view !== 'home') {
        setView('home');
        window.history.pushState(null, '', `/#${sectionId}`);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const target = document.getElementById(sectionId);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          });
        });
      } else {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [view]
  );

  const openAllProjects = useCallback(() => {
    setView('all-projects');
    setActiveSection('portfolio');
    window.history.pushState(null, '', '#tous-les-projets');
  }, []);

  const openTeamPage = useCallback(() => {
    setView('team');
    setActiveSection('services');
    window.history.pushState(null, '', '#notre-equipe');
  }, []);

  const handleInquireFromProject = () => {
    setSelectedProject(null);
    navigateToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#2B2E33]">
      {/* Architectural 1px Reading Progress Hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#101B3A] origin-left z-50 pointer-events-none"
        />
      )}

      <Navbar
        activeSection={activeSection}
        forceSolidHeader={view !== 'home'}
        onNavigateSection={navigateToSection}
      />

      {view === 'all-projects' ? (
        <main>
          <AllProjectsPage
            onBackHome={() => navigateToSection('portfolio')}
            onSelectProject={setSelectedProject}
            onContactClick={() => navigateToSection('contact')}
          />
        </main>
      ) : view === 'team' ? (
        <main>
          <TeamPage
            onBackHome={() => navigateToSection('services')}
            onContactClick={() => navigateToSection('contact')}
          />
        </main>
      ) : (
        <main>
          <HeroSection />
          <AboutSection />
          <PortfolioSection
            onSelectProject={setSelectedProject}
            onOpenAllProjects={openAllProjects}
          />
          <ServicesSection onOpenTeamPage={openTeamPage} />
          <ContactSection />
        </main>
      )}

      <Footer onNavigateSection={navigateToSection} onOpenAllProjects={openAllProjects} />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
            onInquire={handleInquireFromProject}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
