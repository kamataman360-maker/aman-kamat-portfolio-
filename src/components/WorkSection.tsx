import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { ArtworkFrame } from './ArtworkFrame';

interface WorkSectionProps {
  projects: PortfolioProject[];
  totalCount: number;
  activeCategory: 'All' | ProjectCategory;
  onCategoryChange: (category: 'All' | ProjectCategory) => void;
  onOpenProject: (project: PortfolioProject) => void;
}

export function WorkSection({
  projects,
  totalCount,
  activeCategory,
  onCategoryChange,
  onOpenProject,
}: WorkSectionProps) {
  const isAllView = activeCategory === 'All';

  return (
    <section
      id="work"
      className="bg-[#111111] text-[#F5F4EF] py-20 sm:py-28 border-t border-[#F5F4EF]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F5F4EF]/14">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#A3A098] mb-3">
              Selected Works · {String(projects.length).padStart(2, '0')} /{' '}
              {String(totalCount).padStart(2, '0')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F5F4EF] text-balance">
              Selected Works
            </h2>
          </div>

          <p className="max-w-[46ch] text-sm sm:text-base leading-relaxed text-[#A3A098]">
            A collection of visual experiments, creative projects and design explorations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="pt-7 pb-10 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-[#1A1A19] border border-[#F5F4EF]/12"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF] ${
                    isActive
                      ? 'bg-[#F5F4EF] text-[#111111]'
                      : 'text-[#A3A098] hover:text-[#F5F4EF] hover:bg-[#F5F4EF]/8'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Grid (Desktop Varied Editorial / Tablet 2-col / Mobile 1-col) */}
        {projects.length === 0 ? (
          <div className="py-16 text-center border border-[#F5F4EF]/12 rounded-xl bg-[#171716]">
            <p className="text-base text-[#A3A098]">
              No projects listed under this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16">
            {projects.map((project, idx) => {
              const spanTwoCols = isAllView && project.featuredWide;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 4) * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col ${spanTwoCols ? 'md:col-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="text-left w-full flex flex-col cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF]"
                  >
                    {/* Large Uncropped Image Container */}
                    <div
                      className={`w-full overflow-hidden rounded-xl border border-[#F5F4EF]/14 bg-[#181817] transition-colors duration-200 group-hover:border-[#C7BFA8]/60 ${
                        spanTwoCols
                          ? 'aspect-[16/10] sm:aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                        <ArtworkFrame
                          src={project.mainImage.src}
                          alt={project.mainImage.alt}
                          patternId={project.mainImage.patternId}
                          caption={project.mainImage.caption}
                          fitMode="contain"
                          darkSurface={true}
                        />
                      </div>
                    </div>

                    {/* Project Card Details */}
                    <div className="pt-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-[64ch]">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
                          <span className="font-mono-tabular text-[#C7BFA8] font-medium">
                            {project.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F5F4EF] group-hover:text-[#C7BFA8] transition-colors duration-150">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3A098]">
                          {project.shortDescription}
                        </p>
                      </div>

                      {/* View Project Interaction */}
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F4EF] whitespace-nowrap shrink-0 sm:pt-6 group-hover:text-[#C7BFA8] transition-colors duration-150">
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
