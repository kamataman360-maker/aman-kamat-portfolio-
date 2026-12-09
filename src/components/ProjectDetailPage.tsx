import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PortfolioProject, ProjectMediaItem } from '../data/portfolioData';
import { ArtworkFrame } from './ArtworkFrame';

interface ProjectDetailPageProps {
  project: PortfolioProject;
  projects: PortfolioProject[];
  onBack: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectDetailPage({
  project,
  projects,
  onBack,
  onSelectProject,
}: ProjectDetailPageProps) {
  const allMedia = useMemo<ProjectMediaItem[]>(
    () => [project.mainImage, ...project.supportingImages],
    [project]
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const currentIdx = projects.findIndex((item) => item.id === project.id);
  const prevProject =
    currentIdx > 0
      ? projects[currentIdx - 1]
      : projects.length > 1
        ? projects[projects.length - 1]
        : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : projects.length > 1
        ? projects[0]
        : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLightboxIndex(null);
    setZoomed(false);
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onBack();
        }
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((i) =>
            i === null ? null : (i - 1 + allMedia.length) % allMedia.length
          );
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((i) =>
            i === null ? null : (i + 1) % allMedia.length
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, allMedia.length, onBack]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  const activeLightboxMedia =
    lightboxIndex !== null ? allMedia[lightboxIndex] : null;

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#111111] text-[#F5F4EF] min-h-screen"
    >
      {/* Sub-Header Navigation Bar */}
      <div className="border-b border-[#F5F4EF]/12 bg-[#161615]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F4EF] hover:text-[#C7BFA8] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#A3A098]">
            <span>
              Project {project.number} / {String(projects.length).padStart(2, '0')}
            </span>
            {prevProject && (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#F5F4EF]/18 text-[#F5F4EF] hover:bg-[#F5F4EF]/10 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
            )}
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#F5F4EF]/18 text-[#F5F4EF] hover:bg-[#F5F4EF]/10 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Editorial Detail Body */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Project Header */}
        <header className="max-w-[82ch] pb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono-tabular text-[#A3A098] mb-4">
            <span className="text-[#C7BFA8]">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F4EF] text-balance">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-[1.65] text-[#C6C3BA]">
            {project.shortDescription}
          </p>
        </header>

        {/* Full-Width Main Artwork Presentation (Uncropped PNG/JPG/WebP) */}
        <div className="relative group rounded-xl overflow-hidden border border-[#F5F4EF]/14 bg-[#181817] aspect-[16/10] sm:aspect-[16/9]">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="Inspect main artwork in high-resolution lightbox"
            className="w-full h-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
          >
            <ArtworkFrame
              src={project.mainImage.src}
              alt={project.mainImage.alt}
              patternId={project.mainImage.patternId}
              caption={project.mainImage.caption}
              fitMode="contain"
              darkSurface={true}
            />
          </button>

          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#111111]/90 border border-[#F5F4EF]/20 text-xs font-medium text-[#F5F4EF] hover:bg-[#F5F4EF] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>High-Res Preview</span>
          </button>
        </div>

        {/* Optional Embedded Video Preview Section */}
        {project.videoPreview && (
          <section className="mt-10 rounded-xl border border-[#F5F4EF]/14 bg-[#171716] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#C7BFA8]">
                <Film className="w-4 h-4" />
                <span>VIDEO PREVIEW</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A3A098]">{project.videoPreview.durationLabel}</span>
              </div>
              <span className="text-xs text-[#A3A098]">
                {project.videoPreview.caption}
              </span>
            </div>

            <div className="aspect-video w-full rounded-lg overflow-hidden border border-[#F5F4EF]/12 bg-[#111111] flex items-center justify-center">
              {project.videoPreview.url ? (
                project.videoPreview.type === 'embed' ? (
                  <iframe
                    src={project.videoPreview.url}
                    title={`${project.title} video preview`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={project.videoPreview.url}
                    poster={project.videoPreview.posterUrl}
                    controls
                    playsInline
                    className="w-full h-full object-contain"
                  />
                )
              ) : (
                <div className="text-center px-6 py-10 space-y-3">
                  <div className="mx-auto w-14 h-14 rounded-full border border-[#F5F4EF]/25 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#C7BFA8] border-b-[8px] border-b-transparent ml-1" />
                  </div>
                  <p className="text-sm font-medium text-[#F5F4EF]">
                    Embedded Video Player Ready
                  </p>
                  <p className="text-xs font-mono-tabular text-[#8E8B82] max-w-[48ch] mx-auto">
                    Add an MP4 file path or YouTube/Vimeo embed URL to videoPreview.url in src/data/portfolioData.ts
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Editorial Case Study Brief */}
        <section className="mt-14 pt-12 border-t border-[#F5F4EF]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Metadata & Tools */}
          <div className="lg:col-span-4 space-y-8">
            <div className="pb-6 border-b border-[#F5F4EF]/12">
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8E8B82] mb-2">
                Category
              </p>
              <p className="text-base font-medium text-[#F5F4EF]">{project.category}</p>
            </div>

            <div className="pb-6 border-b border-[#F5F4EF]/12">
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8E8B82] mb-3">
                Tools Used
              </p>
              <ul className="space-y-2">
                {project.toolsUsed.map((tool) => (
                  <li
                    key={tool}
                    className="text-sm text-[#F5F4EF]/90 flex items-center gap-2.5"
                  >
                    <span className="text-[#C7BFA8]" aria-hidden="true">
                      —
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Overview, Objective, Approach */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="text-xs font-mono-tabular uppercase tracking-wider text-[#C7BFA8] mb-3">
                Project Overview
              </h2>
              <p className="text-base sm:text-lg leading-[1.7] text-[#F5F4EF]/90">
                {project.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#F5F4EF]/12">
              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#8E8B82] mb-3">
                  Creative Objective
                </h3>
                <p className="text-sm sm:text-base leading-[1.68] text-[#C6C3BA]">
                  {project.creativeObjective}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#8E8B82] mb-3">
                  Design Approach
                </h3>
                <p className="text-sm sm:text-base leading-[1.68] text-[#C6C3BA]">
                  {project.designApproach}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Multiple Supporting Images Showcase */}
        {project.supportingImages.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#F5F4EF]/12 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono-tabular uppercase tracking-wider text-[#8E8B82]">
                Supporting Visuals ({project.supportingImages.length})
              </h2>
              <span className="text-xs text-[#A3A098]">
                Click any frame for full-resolution preview
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.supportingImages.map((media, idx) => {
                const isFull =
                  media.layout === 'full' || project.supportingImages.length === 1;
                return (
                  <figure
                    key={media.id}
                    className={`flex flex-col ${isFull ? 'md:col-span-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx + 1)}
                      className={`group w-full overflow-hidden rounded-xl border border-[#F5F4EF]/14 bg-[#181817] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF] ${
                        isFull ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.015]">
                        <ArtworkFrame
                          src={media.src}
                          alt={media.alt}
                          patternId={media.patternId}
                          caption={media.caption}
                          fitMode="contain"
                          darkSurface={true}
                        />
                      </div>
                    </button>
                    <figcaption className="mt-3 text-xs font-mono-tabular text-[#A3A098]">
                      {media.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Prev / Next Project Navigation */}
        <nav
          aria-label="Project sequence navigation"
          className="mt-20 pt-10 border-t border-[#F5F4EF]/14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group text-left p-5 rounded-xl border border-[#F5F4EF]/14 bg-[#171716] hover:border-[#C7BFA8]/60 transition-colors cursor-pointer sm:max-w-[45%]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-[#8E8B82] mb-1.5">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Project</span>
              </span>
              <p className="font-display text-base sm:text-lg font-medium text-[#F5F4EF] group-hover:text-[#C7BFA8] transition-colors truncate">
                {prevProject.title}
              </p>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 text-xs font-medium rounded-md border border-[#F5F4EF]/20 text-[#F5F4EF] hover:bg-[#F5F4EF] hover:text-[#111111] transition-colors cursor-pointer self-center"
          >
            Back to All Projects
          </button>

          {nextProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group text-left sm:text-right p-5 rounded-xl border border-[#F5F4EF]/14 bg-[#171716] hover:border-[#C7BFA8]/60 transition-colors cursor-pointer sm:max-w-[45%]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-[#8E8B82] mb-1.5 sm:justify-end w-full">
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="font-display text-base sm:text-lg font-medium text-[#F5F4EF] group-hover:text-[#C7BFA8] transition-colors truncate">
                {nextProject.title}
              </p>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </div>

      {/* High-Resolution Darkroom Lightbox Overlay */}
      <AnimatePresence>
        {activeLightboxMedia && (
          <motion.div
            key="detail-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="High-resolution artwork preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#080807]/96 flex flex-col justify-between p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 text-[#F5F4EF]">
              <p className="text-xs sm:text-sm truncate">
                <span className="font-medium">{project.title}</span>
                <span className="mx-2 text-[#F5F4EF]/40" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#A3A098]">{activeLightboxMedia.caption}</span>
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#F5F4EF]/20 text-xs font-medium hover:bg-[#F5F4EF]/10 transition-colors cursor-pointer"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="w-4 h-4" />
                      <span>Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-4 h-4" />
                      <span>Zoom</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#F5F4EF] text-[#111111] text-xs font-semibold hover:bg-[#C7BFA8] transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 my-4 overflow-auto flex items-center justify-center">
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`w-full max-w-[1280px] aspect-[16/9] rounded-lg overflow-hidden border border-[#F5F4EF]/15 transition-transform duration-200 ${
                  zoomed ? 'scale-135 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              >
                <ArtworkFrame
                  src={activeLightboxMedia.src}
                  alt={activeLightboxMedia.alt}
                  patternId={activeLightboxMedia.patternId}
                  showPlaceholderBadge={false}
                  fitMode="contain"
                  darkSurface={true}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono-tabular text-[#A3A098]">
              <span>
                Image {(lightboxIndex ?? 0) + 1} / {allMedia.length} · ESC to close
              </span>
              {allMedia.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((i) =>
                        i === null ? 0 : (i - 1 + allMedia.length) % allMedia.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#F5F4EF]/20 text-[#F5F4EF] hover:bg-[#F5F4EF]/10 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((i) =>
                        i === null ? 0 : (i + 1) % allMedia.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#F5F4EF]/20 text-[#F5F4EF] hover:bg-[#F5F4EF]/10 cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
