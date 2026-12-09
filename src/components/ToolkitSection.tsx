import { motion } from 'motion/react';
import { SOFTWARE_TOOLKIT } from '../data/portfolioData';

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="bg-[#111111] text-[#F5F4EF] py-20 sm:py-28 border-t border-[#F5F4EF]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F4EF]/14">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#A3A098] mb-3">
              Software &amp; Creative Toolkit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F5F4EF] text-balance">
              Tools of the Craft
            </h2>
          </div>

          <p className="max-w-[46ch] text-sm sm:text-base leading-relaxed text-[#A3A098]">
            Core production software used across vector identity design, high-resolution compositing, motion graphics, and editorial video editing.
          </p>
        </div>

        {/* Clean Editorial Toolset Grid (Zero progress bars or fake percentages) */}
        <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SOFTWARE_TOOLKIT.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl border border-[#F5F4EF]/14 bg-[#171716] hover:border-[#C7BFA8]/55 transition-colors duration-200 p-6 flex flex-col justify-between gap-8"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Official-style Adobe Monogram Emblem */}
                <div className="w-12 h-12 rounded-md border border-[#F5F4EF]/24 bg-[#111111] flex items-center justify-center font-display text-lg font-bold tracking-tight text-[#F5F4EF] group-hover:bg-[#F5F4EF] group-hover:text-[#111111] transition-colors duration-200">
                  {tool.code}
                </div>
                <span className="font-mono-tabular text-[11px] text-[#8E8B82]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#C7BFA8] mb-1.5">
                  {tool.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#F5F4EF] mb-2.5">
                  {tool.name}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#A3A098]">
                  {tool.usageNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
