import { motion } from 'motion/react';
import { SERVICES_LIST, type ServiceCategory } from '../data/portfolioData';

function ServiceGraphic({ variant }: { variant: ServiceCategory['graphicVariant'] }) {
  if (variant === 'graphic') {
    return (
      <svg
        viewBox="0 0 120 84"
        fill="none"
        aria-hidden="true"
        className="w-28 h-20 shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="82"
          rx="4"
          className="stroke-[#111111]/20 fill-[#F5F4EF]"
          strokeWidth="1"
        />
        <rect x="14" y="16" width="38" height="52" className="fill-[#111111]" />
        <circle cx="80" cy="34" r="16" className="stroke-[#111111]" strokeWidth="1.5" />
        <rect x="64" y="58" width="40" height="8" className="fill-[#C7BFA8]" />
      </svg>
    );
  }

  if (variant === 'brand') {
    return (
      <svg
        viewBox="0 0 120 84"
        fill="none"
        aria-hidden="true"
        className="w-28 h-20 shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="82"
          rx="4"
          className="stroke-[#111111]/20 fill-[#F5F4EF]"
          strokeWidth="1"
        />
        <circle cx="46" cy="42" r="20" className="stroke-[#111111]" strokeWidth="1.5" />
        <circle cx="74" cy="42" r="20" className="fill-[#111111]" />
        <circle cx="74" cy="42" r="6" className="fill-[#F5F4EF]" />
      </svg>
    );
  }

  if (variant === 'motion') {
    return (
      <svg
        viewBox="0 0 120 84"
        fill="none"
        aria-hidden="true"
        className="w-28 h-20 shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="82"
          rx="4"
          className="stroke-[#111111]/20 fill-[#F5F4EF]"
          strokeWidth="1"
        />
        <path
          d="M18 58C38 58 42 26 62 26C82 26 84 58 102 58"
          className="stroke-[#111111]"
          strokeWidth="1.75"
        />
        <circle cx="18" cy="58" r="3.5" className="fill-[#111111]" />
        <circle cx="62" cy="26" r="4.5" className="fill-[#C7BFA8] stroke-[#111111]" strokeWidth="1.2" />
        <circle cx="102" cy="58" r="3.5" className="fill-[#111111]" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      aria-hidden="true"
      className="w-28 h-20 shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="118"
        height="82"
        rx="4"
        className="stroke-[#111111]/20 fill-[#F5F4EF]"
        strokeWidth="1"
      />
      <rect x="14" y="18" width="92" height="16" rx="2" className="fill-[#111111]" />
      <rect x="14" y="42" width="44" height="10" rx="1.5" className="fill-[#C7BFA8]" />
      <rect x="64" y="42" width="42" height="10" rx="1.5" className="fill-[#111111]/25" />
      <rect x="14" y="58" width="66" height="8" rx="1.5" className="fill-[#111111]/15" />
    </svg>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#F5F4EF] text-[#111111] py-20 sm:py-28 border-t border-[#DCD9CF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DCD9CF]">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#5C5952] mb-3">
              Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#111111] text-balance">
              What I Bring to the Table
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#5C5952]">
            Focused visual design and post-production services built for brands, creators, and creative teams.
          </p>
        </div>

        {/* 4 Service Categories Grid */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SERVICES_LIST.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl border border-[#DCD9CF] bg-[#ECEAE2]/55 hover:bg-[#FFFFFF] hover:border-[#111111]/35 transition-colors duration-200 p-6 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="font-mono-tabular text-xs text-[#5C5952] block mb-2">
                    {service.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                    {service.number} — {service.title}
                  </h3>
                </div>

                <div className="transition-transform duration-200 group-hover:scale-[1.03]">
                  <ServiceGraphic variant={service.graphicVariant} />
                </div>
              </div>

              <div className="space-y-5">
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#5C5952]">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-[#DCD9CF] text-xs font-mono-tabular text-[#111111]">
                  {service.deliverables.join(' · ')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
