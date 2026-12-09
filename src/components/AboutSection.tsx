import { motion } from 'motion/react';
import { BRAND_PROFILE } from '../data/portfolioData';
import { ArtworkFrame } from './ArtworkFrame';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F5F4EF] text-[#111111] py-20 sm:py-28 border-t border-[#DCD9CF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="pb-12 border-b border-[#DCD9CF] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#5C5952] mb-3">
              About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#111111] text-balance">
              {BRAND_PROFILE.about.heading}
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono-tabular text-[#5C5952]">
            {BRAND_PROFILE.name} · {BRAND_PROFILE.role}
          </p>
        </div>

        {/* Two-Column Editorial Split */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Visual Profile Area */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] w-full rounded-xl overflow-hidden border border-[#DCD9CF] bg-[#ECEAE2]">
              <ArtworkFrame
                src={BRAND_PROFILE.about.portraitSrc}
                alt={BRAND_PROFILE.about.portraitAlt}
                patternId="portrait"
                caption="Profile Image Slot · PNG / JPG / WebP"
                fitMode="contain"
                darkSurface={false}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#5C5952]">
              <span className="font-medium text-[#111111]">{BRAND_PROFILE.name}</span>
              <span className="font-mono-tabular">{BRAND_PROFILE.role}</span>
            </div>
          </motion.div>

          {/* Right Column: Introduction, Approach, Philosophy & Software */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10"
          >
            {/* Introduction */}
            <div className="space-y-4 max-w-[62ch]">
              <p className="text-lg sm:text-xl leading-[1.6] font-medium text-[#111111]">
                {BRAND_PROFILE.about.introParagraph}
              </p>
              <p className="text-base leading-[1.7] text-[#5C5952]">
                {BRAND_PROFILE.about.bioPlaceholder}
              </p>
            </div>

            {/* Creative Approach & Design Philosophy */}
            <div className="pt-8 border-t border-[#DCD9CF] grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-3">
                  Creative Approach
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.68] text-[#111111]/85">
                  {BRAND_PROFILE.about.creativeApproach}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-3">
                  Design Philosophy
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.68] text-[#111111]/85">
                  {BRAND_PROFILE.about.designPhilosophy}
                </p>
              </div>
            </div>

            {/* Software Expertise Overview */}
            <div className="pt-8 border-t border-[#DCD9CF]">
              <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-4">
                Software Expertise
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#DCD9CF]">
                {BRAND_PROFILE.about.softwareSummary.map((tool) => (
                  <li
                    key={tool}
                    className="py-3.5 pr-4 border-b border-[#DCD9CF] text-sm font-medium text-[#111111] flex items-center justify-between"
                  >
                    <span>{tool}</span>
                    <span className="text-[#5C5952]" aria-hidden="true">
                      ·
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
