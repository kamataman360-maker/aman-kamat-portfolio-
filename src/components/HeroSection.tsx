import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolioData';

type CanvasMode = 'grid' | 'form' | 'motion';

const CANVAS_MODES: { id: CanvasMode; label: string; caption: string }[] = [
  { id: 'grid', label: '01 Grid', caption: 'Swiss Modular Composition' },
  { id: 'form', label: '02 Form', caption: 'Sculptural Typographic Balance' },
  { id: 'motion', label: '03 Motion', caption: 'Layered Kinetic Planes' },
];

export function HeroSection() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [canvasMode, setCanvasMode] = useState<CanvasMode>('grid');

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section id="top" className="relative pt-10 sm:pt-14 lg:pt-16 pb-0">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-14 lg:pb-20">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#5C5952] mb-6">
                <span>Portfolio</span>
                <span className="mx-2 text-[#8A867D]" aria-hidden="true">·</span>
                <span>{SITE_PROFILE.locationPlaceholder}</span>
              </p>

              <h1 className="font-display text-[clamp(2.6rem,4.8vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#111111] text-balance">
                {SITE_PROFILE.name}
              </h1>

              <p className="mt-4 font-display text-xl sm:text-2xl lg:text-[26px] font-medium tracking-[-0.015em] text-[#5C5952]">
                {SITE_PROFILE.title}
              </p>

              <p className="mt-7 max-w-[46ch] text-base sm:text-lg leading-[1.6] text-[#111111]/85">
                {SITE_PROFILE.intro}
              </p>
            </div>

            <div className="mt-10 lg:mt-14 pt-8 border-t border-[#DFDBD2]">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#111111] text-[#F6F4EF] rounded-md hover:bg-[#2A2926] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#111111] bg-transparent border border-[#CFCAC0] rounded-md hover:border-[#111111] hover:bg-[#EDEAE2]/70 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <p className="mt-5 text-xs text-[#5C5952]">
                {SITE_PROFILE.availabilityLabel}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Kinetic Editorial Grid with Layered Geometric Frames */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="relative flex-1 min-h-[380px] sm:min-h-[450px] lg:min-h-[500px] rounded-xl border border-[#DFDBD2] bg-[#EDEAE2]/65 artboard-grid overflow-hidden p-5 sm:p-7 flex flex-col justify-between select-none"
            >
              {/* Top Artboard Header Strip */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#5C5952] font-mono-tabular">
                  <span>Artboard 01</span>
                  <span aria-hidden="true">·</span>
                  <span>{CANVAS_MODES.find((m) => m.id === canvasMode)?.caption}</span>
                </div>

                {/* Interactive Plane Switcher */}
                <div
                  role="tablist"
                  aria-label="Hero composition modes"
                  className="inline-flex items-center gap-1 p-1 rounded-md bg-[#F6F4EF]/90 border border-[#DFDBD2]"
                >
                  {CANVAS_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={canvasMode === mode.id}
                      onClick={() => setCanvasMode(mode.id)}
                      className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        canvasMode === mode.id
                          ? 'bg-[#111111] text-[#F6F4EF]'
                          : 'text-[#5C5952] hover:text-[#111111]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Layered Kinetic Geometric Planes */}
              <div className="relative flex-1 my-4 flex items-center justify-center">
                {/* Back Plane: Subtle Warm Paper Frame with Registration Crosshairs */}
                <div
                  style={{
                    transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -14}px, 0)`,
                  }}
                  className="relative w-full max-w-[440px] aspect-[4/3] rounded-lg border border-[#CFCAC0] bg-[#F6F4EF] shadow-[0_12px_40px_rgba(17,17,17,0.05)] transition-transform duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between"
                >
                  {/* Corner Selection Handles (Framer/Design-Canvas Nod) */}
                  <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#F6F4EF] border border-[#111111]" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#F6F4EF] border border-[#111111]" />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#F6F4EF] border border-[#111111]" />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#F6F4EF] border border-[#111111]" />

                  <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#8A867D]">
                    <span>FRAME 1440 × 1080</span>
                    <span>RATIO 4:3</span>
                  </div>

                  {/* Interactive Geometric Composition */}
                  <div className="relative flex-1 my-3 flex items-center justify-center overflow-hidden">
                    {canvasMode === 'grid' && (
                      <div className="w-full h-full grid grid-cols-12 grid-rows-6 gap-2.5">
                        <div className="col-span-7 row-span-4 rounded-sm bg-[#111111] p-4 flex flex-col justify-between text-[#F6F4EF]">
                          <span className="text-[10px] font-mono-tabular text-[#F6F4EF]/65">
                            01 · SYSTEM
                          </span>
                          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight leading-tight">
                            Form &amp; Proportion
                          </span>
                        </div>
                        <div className="col-span-5 row-span-3 rounded-sm bg-[#D94E28] flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full border-2 border-[#F6F4EF]" />
                        </div>
                        <div className="col-span-5 row-span-3 rounded-sm border border-[#111111]/20 bg-[#EDEAE2] flex items-center justify-center">
                          <div className="w-full h-px bg-[#111111]/25 -rotate-12" />
                        </div>
                        <div className="col-span-7 row-span-2 rounded-sm border border-[#111111]/15 bg-white/70 px-3.5 flex items-center justify-between">
                          <span className="text-xs font-medium text-[#111111]">
                            Editorial Precision
                          </span>
                          <span className="font-mono-tabular text-[11px] text-[#5C5952]">
                            12-COL
                          </span>
                        </div>
                      </div>
                    )}

                    {canvasMode === 'form' && (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[#111111] flex items-center justify-center">
                          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#111111] flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-[#D94E28]" />
                          </div>
                        </div>
                        <div className="absolute inset-y-3 left-1/2 w-px bg-[#111111]/20" />
                        <div className="absolute inset-x-6 top-1/2 h-px bg-[#111111]/20" />
                      </div>
                    )}

                    {canvasMode === 'motion' && (
                      <div className="w-full h-full flex items-center justify-between gap-2 px-2">
                        {[0.25, 0.45, 0.7, 1, 0.7, 0.45].map((scale, idx) => (
                          <div
                            key={idx}
                            style={{ height: `${Math.round(scale * 82)}%` }}
                            className={`flex-1 rounded-sm transition-all duration-300 ${
                              idx === 3
                                ? 'bg-[#D94E28]'
                                : idx === 2 || idx === 4
                                  ? 'bg-[#111111]'
                                  : 'bg-[#111111]/20'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#5C5952]">
                    <span>IDENTITY · PRINT · MOTION</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Floating Foreground Accent Plane */}
                <div
                  style={{
                    transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 22}px, 0)`,
                  }}
                  className="hidden sm:flex absolute -bottom-2 right-2 lg:right-4 w-48 rounded-md border border-[#111111]/15 bg-[#FFFFFF]/95 backdrop-blur-sm px-4 py-3 shadow-[0_8px_24px_rgba(17,17,17,0.08)] transition-transform duration-300 ease-out flex-col gap-1"
                >
                  <span className="text-[11px] font-mono-tabular text-[#8A867D]">
                    SELECTED DISCIPLINES
                  </span>
                  <span className="text-xs font-medium text-[#111111]">
                    Branding · Editorial · Advertising
                  </span>
                </div>
              </div>

              {/* Bottom Artboard Footer */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tabular text-[#5C5952]">
                <span>Interactive Studio Canvas</span>
                <span>Move pointer to inspect layers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div className="border-y border-[#DFDBD2] bg-[#EDEAE2]/45 overflow-hidden py-3.5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {SITE_PROFILE.marqueeItems.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium tracking-wide text-[#5C5952] whitespace-nowrap"
                >
                  <span className="px-5 sm:px-7">{item}</span>
                  <span className="text-[#8A867D]" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
