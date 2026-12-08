import { motion } from 'motion/react';
import { ABOUT_CONTENT, SITE_PROFILE } from '../data/portfolioData';
import { ArtboardPlaceholder } from './ArtboardPlaceholder';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-t border-[#DFDBD2] bg-[#EDEAE2]/35"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-12 border-b border-[#DFDBD2] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-3">
              03 · About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111] max-w-[22ch] text-balance">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C5952] font-mono-tabular">
            {SITE_PROFILE.name} · {SITE_PROFILE.locationPlaceholder}
          </p>
        </div>

        {/* Editorial 2-Column Split */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Portrait Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] w-full rounded-xl overflow-hidden border border-[#DFDBD2] bg-[#EDEAE2]">
              <ArtboardPlaceholder
                imageUrl={ABOUT_CONTENT.portraitImageUrl}
                alt={`${SITE_PROFILE.name} portrait`}
                variant="portrait"
                swapLabel={ABOUT_CONTENT.portraitSwapLabel}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#5C5952]">
              <span>{SITE_PROFILE.name}</span>
              <span className="font-mono-tabular">{SITE_PROFILE.title}</span>
            </div>
          </motion.div>

          {/* Right Column: Biography, Creative Approach, Interests & Software Skills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10"
          >
            {/* Biography */}
            <div className="space-y-4 max-w-[62ch]">
              <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8A867D]">
                Biography
              </h3>
              {ABOUT_CONTENT.bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-[17px] leading-[1.68] text-[#111111]/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Creative Approach */}
            <div className="pt-8 border-t border-[#DFDBD2] max-w-[62ch]">
              <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8A867D] mb-3">
                Creative Approach
              </h3>
              <p className="text-base leading-[1.68] text-[#5C5952]">
                {ABOUT_CONTENT.creativeApproach}
              </p>
            </div>

            {/* Design Interests & Software Skills */}
            <div className="pt-8 border-t border-[#DFDBD2] grid grid-cols-1 sm:grid-cols-2 gap-10">
              {/* Design Interests */}
              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8A867D] mb-4">
                  Design Interests
                </h3>
                <ul className="divide-y divide-[#DFDBD2] border-t border-b border-[#DFDBD2]">
                  {ABOUT_CONTENT.designInterests.map((interest) => (
                    <li
                      key={interest}
                      className="py-3 text-sm font-medium text-[#111111]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Software Skills */}
              <div>
                <h3 className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#8A867D] mb-4">
                  Software &amp; Toolkit
                </h3>
                <ul className="divide-y divide-[#DFDBD2] border-t border-b border-[#DFDBD2]">
                  {ABOUT_CONTENT.softwareSkills.map((skill) => (
                    <li
                      key={skill.name}
                      className="py-3 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-sm font-medium text-[#111111]">
                        {skill.name}
                      </span>
                      <span className="text-xs text-[#5C5952] text-right">
                        {skill.focus}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
