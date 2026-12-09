/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  SELECTED_WORKS,
  type PortfolioProject,
  type ProjectCategory,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolkitSection } from './components/ToolkitSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailPage } from './components/ProjectDetailPage';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return SELECTED_WORKS;
    }
    return SELECTED_WORKS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleNavigateSection = useCallback(
    (href: string) => {
      const scrollToTarget = () => {
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const targetId = href.startsWith('#') ? href.slice(1) : href;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (selectedProject) {
        setSelectedProject(null);
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [selectedProject]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#111111] text-[#F5F4EF]">
        <Navbar onNavigateSection={handleNavigateSection} />

        <main className="flex-1">
          {selectedProject ? (
            <ProjectDetailPage
              project={selectedProject}
              projects={filteredProjects}
              onBack={() => setSelectedProject(null)}
              onSelectProject={setSelectedProject}
            />
          ) : (
            <>
              <HeroSection />

              <WorkSection
                projects={filteredProjects}
                totalCount={SELECTED_WORKS.length}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                onOpenProject={setSelectedProject}
              />

              <AboutSection />

              <ServicesSection />

              <ToolkitSection />

              <TestimonialsSection />

              <ContactSection />
            </>
          )}
        </main>

        <Footer onNavigateSection={handleNavigateSection} />
      </div>
    </MotionConfig>
  );
}
