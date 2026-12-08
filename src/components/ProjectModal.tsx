import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ArtboardPlaceholder } from './ArtboardPlaceholder';

interface ProjectModalProps {
  project: PortfolioProject | null;
  projects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const currentIndex = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0
      ? projects[currentIndex - 1]
      : projects.length > 1
        ? projects[projects.length - 1]
        : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects.length > 1
        ? projects[0]
        : null;

  useEffect(() => {
    setZoomed(false);
  }, [project?.id, lightboxOpen]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxOpen, prevProject, nextProject, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#F6F4EF] overflow-y-auto"
        >
          {/* Sticky Modal Header */}
          <div className="sticky top-0 z-20 bg-[#F6F4EF]/95 backdrop-blur-md border-b border-[#DFDBD2]">
            <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5C5952] truncate">
                <span className="font-mono-tabular font-medium text-[#111111]">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.category}</span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline font-mono-tabular">
                  {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    aria-label="Previous project"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#DFDBD2] text-[#111111] hover:bg-[#EDEAE2] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    aria-label="Next project"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#DFDBD2] text-[#111111] hover:bg-[#EDEAE2] transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-[#111111] text-[#F6F4EF] hover:bg-[#2A2926] transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Modal Content */}
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
            {/* Project Title & Intro */}
            <div className="max-w-[78ch] mb-8 sm:mb-10">
              <h2
                id="project-modal-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111111] text-balance"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C5952]">
                {project.shortDescription}
              </p>
            </div>

            {/* Large Interactive Visual Preview with Lightbox Trigger */}
            <div className="relative group rounded-xl overflow-hidden border border-[#DFDBD2] bg-[#EDEAE2] aspect-[16/10] sm:aspect-[16/9]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen image lightbox"
                className="w-full h-full block text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <ArtboardPlaceholder
                  imageUrl={project.imageUrl}
                  alt={project.title}
                  variant={project.artworkVariant}
                  swapLabel={project.swapHint}
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#111111]/88 text-[#F6F4EF] text-xs font-medium backdrop-blur-sm hover:bg-[#111111] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Open Lightbox</span>
              </button>
            </div>

            {/* Project Metadata & Editorial Brief */}
            <div className="mt-12 pt-10 border-t border-[#DFDBD2] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5 grid grid-cols-2 gap-6 content-start">
                <div>
                  <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A867D] mb-1.5">
                    Client
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#111111]">
                    {project.clientPlaceholder}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A867D] mb-1.5">
                    Year
                  </p>
                  <p className="text-sm sm:text-base font-medium font-mono-tabular text-[#111111]">
                    {project.year}
                  </p>
                </div>

                <div className="col-span-2 pt-2 border-t border-[#DFDBD2]">
                  <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A867D] mb-1.5">
                    Category
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#111111]">
                    {project.category}
                  </p>
                </div>

                <div className="col-span-2 pt-2 border-t border-[#DFDBD2]">
                  <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A867D] mb-3">
                    Deliverables
                  </p>
                  <ul className="space-y-1.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#111111] flex items-center gap-2"
                      >
                        <span className="text-[#8A867D]" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A867D]">
                  Creative Direction &amp; Overview
                </p>
                <p className="text-base sm:text-lg leading-[1.65] text-[#111111]/90 max-w-[62ch]">
                  {project.fullDescription}
                </p>

                <div className="pt-6 border-t border-[#DFDBD2] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono-tabular text-[#5C5952]">
                    Image Slot: {project.aspectRatioLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#F6F4EF] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect Full-Screen Preview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Independent Full-Screen Image Lightbox Layer */}
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                key="image-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Full-screen image lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[60] bg-[#0B0B0A]/96 flex flex-col justify-between p-4 sm:p-6"
              >
                {/* Lightbox Top Controls */}
                <div className="flex items-center justify-between gap-4 text-[#F6F4EF]">
                  <div className="text-xs sm:text-sm truncate">
                    <span className="font-medium">{project.title}</span>
                    <span className="mx-2 text-[#F6F4EF]/45" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#F6F4EF]/70">{project.category}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#F6F4EF]/20 text-xs font-medium text-[#F6F4EF] hover:bg-[#F6F4EF]/10 transition-colors cursor-pointer"
                    >
                      {zoomed ? (
                        <>
                          <ZoomOut className="w-4 h-4" />
                          <span className="hidden sm:inline">Fit</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="w-4 h-4" />
                          <span className="hidden sm:inline">Zoom</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close lightbox"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#F6F4EF] text-[#111111] text-xs font-medium hover:bg-[#EDEAE2] transition-colors cursor-pointer"
                    >
                      <span>Close</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Lightbox Artwork Canvas */}
                <div className="flex-1 my-4 overflow-auto flex items-center justify-center">
                  <div
                    className={`w-full max-w-[1280px] aspect-[16/9] rounded-lg overflow-hidden border border-[#F6F4EF]/15 transition-transform duration-200 ease-out ${
                      zoomed ? 'scale-125 sm:scale-135 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                    onClick={() => setZoomed((z) => !z)}
                  >
                    <ArtboardPlaceholder
                      imageUrl={project.imageUrl}
                      alt={project.title}
                      variant={project.artworkVariant}
                      swapLabel={project.swapHint}
                      showSwapHint={false}
                    />
                  </div>
                </div>

                {/* Lightbox Bottom Navigation */}
                <div className="flex items-center justify-between gap-4 text-xs text-[#F6F4EF]/75">
                  <span className="font-mono-tabular">
                    {project.index} / {String(projects.length).padStart(2, '0')} · Press ESC to close
                  </span>
                  <div className="flex items-center gap-2">
                    {prevProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#F6F4EF]/20 hover:bg-[#F6F4EF]/10 text-[#F6F4EF] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Previous</span>
                      </button>
                    )}
                    {nextProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#F6F4EF]/20 hover:bg-[#F6F4EF]/10 text-[#F6F4EF] transition-colors cursor-pointer"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
