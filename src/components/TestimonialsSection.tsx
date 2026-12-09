import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, User } from 'lucide-react';
import { TESTIMONIALS_CONFIG } from '../data/portfolioData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!TESTIMONIALS_CONFIG.enabled || TESTIMONIALS_CONFIG.items.length === 0) {
    return null;
  }

  const items = TESTIMONIALS_CONFIG.items;
  const current = items[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#F5F4EF] text-[#111111] py-20 sm:py-28 border-t border-[#DCD9CF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#DCD9CF]">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.1em] text-[#5C5952] mb-3">
              Testimonials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#111111] text-balance">
              {TESTIMONIALS_CONFIG.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono-tabular text-xs text-[#5C5952] mr-2">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-md border border-[#DCD9CF] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-md border border-[#DCD9CF] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial Carousel Card */}
        <div className="pt-12">
          <div className="rounded-xl border border-[#DCD9CF] bg-[#FFFFFF] p-7 sm:p-10 lg:p-14 min-h-[280px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <blockquote className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-[1.38] tracking-[-0.015em] text-[#111111] max-w-[52ch]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-[#DCD9CF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Optional Client Image Placeholder */}
                    <div className="w-12 h-12 rounded-full border border-[#DCD9CF] bg-[#ECEAE2] overflow-hidden flex items-center justify-center shrink-0">
                      {current.avatarUrl ? (
                        <img
                          src={current.avatarUrl}
                          alt={current.clientName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-5 h-5 text-[#5C5952]" />
                      )}
                    </div>

                    <div>
                      <p className="text-sm sm:text-base font-semibold text-[#111111]">
                        {current.clientName}
                      </p>
                      <p className="text-xs sm:text-sm text-[#5C5952]">
                        {current.clientRole}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-mono-tabular text-[#5C5952]">
                    {current.projectType}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="mt-4 text-xs font-mono-tabular text-[#5C5952]">
            {TESTIMONIALS_CONFIG.placeholderNotice}
          </p>
        </div>
      </div>
    </section>
  );
}
