import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

export function ServicesSection() {
  const [activeService, setActiveService] = useState<string>(SERVICES_LIST[0].number);

  return (
    <section id="services" className="py-20 sm:py-28 border-t border-[#DFDBD2]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#DFDBD2]">
          <div className="lg:col-span-6">
            <p className="text-xs font-mono-tabular uppercase tracking-[0.08em] text-[#5C5952] mb-3">
              04 · Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111] text-balance">
              Creative capabilities
            </h2>
          </div>

          <div className="lg:col-span-6 flex items-end justify-between gap-6">
            <p className="max-w-[48ch] text-sm sm:text-base leading-relaxed text-[#5C5952]">
              Focused visual disciplines tailored for founders, brands, cultural institutions, and creative teams looking for cohesive direction.
            </p>
          </div>
        </div>

        {/* Clean Editorial Services Directory */}
        <div className="divide-y divide-[#DFDBD2] border-b border-[#DFDBD2]">
          {SERVICES_LIST.map((service, idx) => {
            const isHighlighted = activeService === service.number;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveService(service.number)}
                  onFocus={() => setActiveService(service.number)}
                  onClick={() => setActiveService(service.number)}
                  className={`w-full text-left py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start transition-colors duration-150 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    isHighlighted ? 'bg-[#EDEAE2]/55' : 'hover:bg-[#EDEAE2]/30'
                  }`}
                >
                  {/* Number & Service Title */}
                  <div className="lg:col-span-5 flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono-tabular text-sm transition-colors duration-150 ${
                        isHighlighted ? 'text-[#D94E28]' : 'text-[#8A867D]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                      {service.title}
                    </h3>
                  </div>

                  {/* Summary */}
                  <div className="lg:col-span-4">
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5952]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Unboxed Deliverables */}
                  <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4">
                    <p className="text-xs font-mono-tabular text-[#5C5952] leading-relaxed lg:text-right">
                      {service.deliverables.join(' · ')}
                    </p>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isHighlighted
                          ? 'text-[#D94E28] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#8A867D]'
                      }`}
                    />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
