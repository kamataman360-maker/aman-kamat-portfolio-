import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { ArtboardPlaceholder } from './ArtboardPlaceholder';

interface WorkSectionProps {
  projects: PortfolioProject[];
  activeCategory: 'All' | ProjectCategory;
  onCategoryChange: (category: 'All' | ProjectCategory) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function WorkSection({
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: WorkSectionProps) {
  const isAllView = activeCategory === 'All';

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFDBD2]">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-3">
              02 · Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111] text-balance">
              Curated visual projects
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#5C5952]">
            Explore branding systems, product campaigns, print posters, social media design, and motion work. Select any project to inspect details.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="pt-7 pb-10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-[#EDEAE2] border border-[#DFDBD2]"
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
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    isActive
                      ? 'bg-[#111111] text-[#F6F4EF] shadow-xs'
                      : 'text-[#5C5952] hover:text-[#111111] hover:bg-[#F6F4EF]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Project Grid */}
        {projects.length === 0 ? (
          <div className="py-16 text-center border border-[#DFDBD2] rounded-xl bg-[#EDEAE2]/40">
            <p className="text-base text-[#5C5952]">
              No projects listed under this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16">
            {projects.map((project, idx) => {
              const spanTwoCols = isAllView && project.featuredSpan;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col ${spanTwoCols ? 'md:col-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left w-full flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-xl"
                  >
                    {/* Visual Frame */}
                    <div
                      className={`w-full overflow-hidden rounded-xl border border-[#DFDBD2] bg-[#EDEAE2] transition-colors duration-200 group-hover:border-[#111111]/40 ${
                        spanTwoCols
                          ? 'aspect-[16/10] sm:aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.018]">
                        <ArtboardPlaceholder
                          imageUrl={project.imageUrl}
                          alt={project.title}
                          variant={project.artworkVariant}
                          swapLabel={project.swapHint}
                        />
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="pt-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-[62ch]">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5952]">
                          <span className="font-mono-tabular text-[#111111] font-medium">
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111] group-hover:text-[#D94E28] transition-colors duration-150">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5952]">
                          {project.shortDescription}
                        </p>
                      </div>

                      {/* View Project Interaction */}
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] whitespace-nowrap shrink-0 sm:pt-6 group-hover:text-[#D94E28] transition-colors duration-150">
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
