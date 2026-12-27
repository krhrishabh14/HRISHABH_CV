/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { SectionId, Project } from './types';
import { NAV_ITEMS } from './data/portfolioData';
import { ParallaxBackground } from './components/ParallaxBackground';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { AboutDivision } from './components/divisions/AboutDivision';
import { AcademicDivision } from './components/divisions/AcademicDivision';
import { ExperienceDivision } from './components/divisions/ExperienceDivision';
import { SkillsDivision } from './components/divisions/SkillsDivision';
import { ProjectsDivision } from './components/divisions/ProjectsDivision';
import { LinksDivision } from './components/divisions/LinksDivision';
import { LanguagesDivision } from './components/divisions/LanguagesDivision';
import { ToolsDivision } from './components/divisions/ToolsDivision';
import { AchievementsDivision } from './components/divisions/AchievementsDivision';
import { GoalsDivision } from './components/divisions/GoalsDivision';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { NavigationProvider } from './context/NavigationContext';

const LetsConnectDivision = lazy(() =>
  import('./components/divisions/LetsConnectDivision').then((m) => ({
    default: m.LetsConnectDivision,
  }))
);
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';

const VALID_SECTIONS = new Set<SectionId>(NAV_ITEMS.map((item) => item.id));

function getInitialSection(): SectionId {
  if (typeof window === 'undefined') return 'about';
  const hash = window.location.hash.replace('#', '') as SectionId;
  if (VALID_SECTIONS.has(hash)) return hash;
  const pathSection = window.location.pathname.replace(/^\/+|\/+$/g, '') as SectionId;
  return VALID_SECTIONS.has(pathSection) ? pathSection : 'about';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectCategoryFilter, setProjectCategoryFilter] = useState<string>('all');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Global Ctrl+K / Cmd+K shortcut for quick navigation palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync URL hash -> active section (supports browser back/forward & deep links)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as SectionId;
      if (VALID_SECTIONS.has(hash)) {
        setActiveSection(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update page title & hash on section change
  useEffect(() => {
    const currentNav = NAV_ITEMS.find((n) => n.id === activeSection);
    if (currentNav) {
      document.title =
        activeSection === 'about'
          ? 'Hrishabh Kumar | ECE (AI & ML), Embedded & GPU'
          : `${currentNav.label} — Hrishabh Kumar`;
    }
    const desiredHash = `#${activeSection}`;
    if (window.location.hash !== desiredHash) {
      window.history.replaceState(null, '', desiredHash);
    }
  }, [activeSection]);

  // Mobile window scroll-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle print helper class so only the CV modal prints when open
  useEffect(() => {
    if (isResumeOpen) {
      document.body.classList.add('resume-printing');
    } else {
      document.body.classList.remove('resume-printing');
    }
    return () => document.body.classList.remove('resume-printing');
  }, [isResumeOpen]);

  const handleSelectSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    if (id !== 'projects') {
      setProjectCategoryFilter('all');
    }
    if (window.scrollY > 150) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateToProjects = useCallback((category = 'all') => {
    setProjectCategoryFilter(category);
    setActiveSection('projects');
    if (window.scrollY > 150) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveDivision = () => {
    switch (activeSection) {
      case 'about':
        return (
          <AboutDivision
            onNavigateToSection={handleSelectSection}
            onNavigateToProjects={handleNavigateToProjects}
          />
        );
      case 'academic':
        return <AcademicDivision />;
      case 'experience':
        return <ExperienceDivision />;
      case 'skills':
        return <SkillsDivision />;
      case 'projects':
        return (
          <ProjectsDivision
            onSelectProject={(p) => setSelectedProject(p)}
            initialCategory={projectCategoryFilter}
          />
        );
      case 'links':
        return <LinksDivision />;
      case 'languages':
        return <LanguagesDivision />;
      case 'tools':
        return <ToolsDivision />;
      case 'achievements':
        return <AchievementsDivision />;
      case 'lets-connect':
        return (
          <Suspense
            fallback={
              <div className="w-full lg:h-full rounded-2xl bg-white dark:bg-[#0e0e0e] border border-[#c5a059]/30 dark:border-[#d4af37]/30 flex items-center justify-center p-8 text-xs font-mono text-[#555555] dark:text-[#a8a8a8]">
                Loading contact panel...
              </div>
            }
          >
            <LetsConnectDivision />
          </Suspense>
        );
      case 'goals':
        return <GoalsDivision />;
      default:
        return (
          <AboutDivision
            onNavigateToSection={handleSelectSection}
            onNavigateToProjects={handleNavigateToProjects}
          />
        );
    }
  };

  const activeLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label ?? activeSection;

  return (
    <MotionConfig reducedMotion="user">
      <NavigationProvider navigateTo={handleSelectSection}>
      <div className="min-h-screen bg-[#fbfbf9] dark:bg-[#070707] text-[#0a0a0a] dark:text-[#f5f5f5] relative font-sans selection:bg-[#c5a059]/25 dark:selection:bg-[#d4af37]/35 selection:text-[#684c10] dark:selection:text-[#f7e7b4] transition-colors duration-300">
        {/* Background Parallax and Ambient Golden Glows */}
        <ParallaxBackground />

        {/* Main Single-Sheet Layout Container (free scroll on mobile, viewport-locked on lg+) */}
        <main className="relative z-10 w-full max-w-[1380px] mx-auto p-3 sm:p-4 lg:p-5 lg:h-screen lg:max-h-screen flex flex-col justify-between lg:overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch gap-4 xl:gap-5 w-full flex-1 lg:min-h-0 lg:overflow-hidden">
            {/* Left Sidebar Panel */}
            <div className="w-full lg:w-auto lg:h-full flex-shrink-0 lg:overflow-y-auto custom-scrollbar">
              <Sidebar
                onOpenResume={() => setIsResumeOpen(true)}
                onNavigateToConnect={() => handleSelectSection('lets-connect')}
              />
            </div>

            {/* Right Main Container (Top Navigation + Active Division) */}
            <div className="flex-1 w-full min-w-0 flex flex-col lg:h-full gap-3 lg:overflow-hidden">
              <div className="flex-shrink-0 w-full">
                <TopNav
                  activeSection={activeSection}
                  onSelectSection={handleSelectSection}
                  onOpenCommandPalette={() => setIsPaletteOpen(true)}
                />
              </div>

              <div className="flex-1 lg:min-h-0 w-full lg:overflow-hidden flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="w-full lg:h-full flex flex-col lg:min-h-0 lg:overflow-hidden"
                  >
                    {renderActiveDivision()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-2.5 pt-2.5 border-t border-[#c5a059]/20 dark:border-[#d4af37]/20 text-center text-xs text-[#555555] dark:text-[#a0a0a0] flex flex-col sm:flex-row items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#d4af37]" />
              <span className="font-mono text-[#444444] dark:text-[#cccccc] font-medium">
                Hrishabh Kumar &copy; {new Date().getFullYear()} — ECE (AI &amp; ML)
              </span>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono text-[#666666] dark:text-[#999999]">
              <span>Prayagraj, India</span>
              <span>•</span>
              <span className="text-[#8c6b23] dark:text-[#d4af37] uppercase tracking-wider font-bold">
                View: {activeLabel}
              </span>
            </div>
          </footer>
        </main>

        {/* Floating Scroll-to-Top Action (mobile / tablet window scroll) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="lg:hidden fixed bottom-5 right-5 z-40 p-3 rounded-full bg-white/95 dark:bg-[#151515]/95 hover:bg-[#f7f5ee] dark:hover:bg-[#202020] text-[#8c6b23] dark:text-[#d4af37] shadow-xl shadow-[#c5a059]/20 dark:shadow-[#000000]/60 border border-[#c5a059]/40 dark:border-[#d4af37]/40 backdrop-blur-sm transition-all active:scale-90 flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Interactive Project Inspector Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        {/* Printable / Downloadable CV Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Quick Navigation Command Palette (Ctrl+K / Cmd+K) */}
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onSelectSection={handleSelectSection}
          onSelectProject={(p) => setSelectedProject(p)}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </div>
      </NavigationProvider>
    </MotionConfig>
  );
}
