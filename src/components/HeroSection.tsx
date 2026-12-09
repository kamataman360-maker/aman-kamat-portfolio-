import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Film, Layers } from 'lucide-react';
import { BRAND_PROFILE } from '../data/portfolioData';

type PreviewTab = 'brand' | 'poster' | 'motion';

const PREVIEW_TABS: { id: PreviewTab; label: string; spec: string }[] = [
  { id: 'brand', label: '01 Identity', spec: 'Vector & Grid System' },
  { id: 'poster', label: '02 Print', spec: 'Editorial Composition' },
  { id: 'motion', label: '03 Timeline', spec: 'Motion & Video Cut' },
];

export function HeroSection() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState<PreviewTab>('brand');

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const currentTabMeta =
    PREVIEW_TABS.find((t) => t.id === activeTab) ?? PREVIEW_TABS[0];

  return (
    <section
      id="top"
      className="relative bg-[#111111] text-[#F5F4EF] pt-10 sm:pt-14 lg:pt-16 pb-0 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-16 lg:pb-24">
          {/* Left Column: Editorial Headline, Role & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Creative Identity Discipline Strip */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-[13px] font-medium tracking-wide text-[#A3A098] mb-6"
              >
                <span className="text-[#F5F4EF]">{BRAND_PROFILE.role}</span>
                <span className="mx-2 text-[#6F6C65]" aria-hidden="true">
                  ·
                </span>
                <span>{BRAND_PROFILE.hero.availabilityStatus}</span>
              </motion.p>

              {/* Main Display Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.45rem,4.5vw,4.15rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F5F4EF] text-balance"
              >
                {BRAND_PROFILE.hero.heading}
              </motion.h1>

              {/* Supporting Introduction */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-[50ch] text-base sm:text-[17px] leading-[1.65] text-[#C6C3BA]"
              >
                {BRAND_PROFILE.hero.intro}
              </motion.p>

              {/* Unboxed Discipline Index */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular text-[#8E8B82]"
              >
                {BRAND_PROFILE.identityDisciplines.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < BRAND_PROFILE.identityDisciplines.length - 1 && (
                      <span className="text-[#54524C]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 lg:mt-14 pt-8 border-t border-[#F5F4EF]/12 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F5F4EF] text-[#111111] rounded-md hover:bg-[#C7BFA8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
              >
                <span>{BRAND_PROFILE.hero.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F5F4EF] border border-[#F5F4EF]/24 rounded-md hover:border-[#F5F4EF] hover:bg-[#F5F4EF]/8 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
              >
                <span>{BRAND_PROFILE.hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Graphic Design & Motion Preview Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="relative flex-1 min-h-[390px] sm:min-h-[460px] lg:min-h-[520px] rounded-xl border border-[#F5F4EF]/14 bg-[#171716] studio-grid-dark overflow-hidden p-5 sm:p-7 flex flex-col justify-between select-none"
            >
              {/* Top Canvas Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#A3A098]">
                  <span>Studio Preview</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F5F4EF]/85">{currentTabMeta.spec}</span>
                </div>

                <div
                  role="tablist"
                  aria-label="Design discipline previews"
                  className="inline-flex items-center gap-1 p-1 rounded-md bg-[#111111]/90 border border-[#F5F4EF]/14"
                >
                  {PREVIEW_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#F5F4EF] text-[#111111] font-medium'
                          : 'text-[#A3A098] hover:text-[#F5F4EF]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Center Interactive Artwork Plane */}
              <div className="relative flex-1 my-5 flex items-center justify-center">
                <div
                  style={{
                    transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -14}px, 0)`,
                  }}
                  className="relative w-full max-w-[460px] aspect-[4/3] rounded-lg border border-[#F5F4EF]/20 bg-[#F5F4EF] text-[#111111] shadow-[0_24px_64px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out p-5 sm:p-6 flex flex-col justify-between"
                >
                  {/* Design Canvas Corner Handles */}
                  <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#F5F4EF] border border-[#111111]" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#F5F4EF] border border-[#111111]" />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#F5F4EF] border border-[#111111]" />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#F5F4EF] border border-[#111111]" />

                  <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#5C5952]">
                    <span>ARTBOARD · AK STUDIO</span>
                    <span>{currentTabMeta.label.toUpperCase()}</span>
                  </div>

                  {/* Dynamic Artwork Content */}
                  <div className="relative flex-1 my-3 flex items-center justify-center overflow-hidden">
                    {activeTab === 'brand' && (
                      <div className="w-full h-full grid grid-cols-12 grid-rows-6 gap-2.5">
                        <div className="col-span-7 row-span-4 rounded-sm bg-[#111111] p-4 flex flex-col justify-between text-[#F5F4EF]">
                          <span className="font-mono-tabular text-[10px] text-[#C7BFA8]">
                            IDENTITY SYSTEM
                          </span>
                          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                            Visual Marks &amp; Grid
                          </span>
                        </div>
                        <div className="col-span-5 row-span-4 rounded-sm border border-[#111111]/15 bg-[#EAE7DF] flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full border-2 border-[#111111] flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full bg-[#111111]" />
                          </div>
                        </div>
                        <div className="col-span-12 row-span-2 rounded-sm border border-[#111111]/15 bg-white px-4 flex items-center justify-between">
                          <span className="text-xs font-medium text-[#111111]">
                            Typography · Color · Brand Architecture
                          </span>
                          <span className="font-mono-tabular text-[11px] text-[#5C5952]">
                            AI / PS
                          </span>
                        </div>
                      </div>
                    )}

                    {activeTab === 'poster' && (
                      <div className="w-full h-full flex items-center justify-center gap-4">
                        <div className="h-full aspect-[3/4] bg-[#111111] text-[#F5F4EF] p-3.5 flex flex-col justify-between">
                          <span className="font-mono-tabular text-[9px] text-[#C7BFA8]">
                            EDITION 01
                          </span>
                          <div className="space-y-1.5">
                            <div className="h-3 w-4/5 bg-[#F5F4EF]" />
                            <div className="h-3 w-3/5 bg-[#C7BFA8]" />
                          </div>
                          <div className="w-full aspect-square rounded-full border border-[#F5F4EF]/40" />
                        </div>
                        <div className="h-full aspect-[3/4] border border-[#111111]/25 bg-[#ECEAE2] p-3.5 flex flex-col justify-between">
                          <span className="font-mono-tabular text-[9px] text-[#5C5952]">
                            SWISS GRID
                          </span>
                          <div className="grid grid-cols-3 gap-1 my-auto">
                            {Array.from({ length: 9 }).map((_, idx) => (
                              <div
                                key={idx}
                                className={`aspect-square ${
                                  idx % 2 === 0 ? 'bg-[#111111]' : 'bg-[#111111]/15'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="h-1.5 w-2/3 bg-[#111111]" />
                        </div>
                      </div>
                    )}

                    {activeTab === 'motion' && (
                      <div className="w-full h-full rounded-sm bg-[#111111] text-[#F5F4EF] p-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#A3A098]">
                          <span>COMP 01 · 1920×1080</span>
                          <span>24 FPS</span>
                        </div>
                        <div className="flex items-center gap-3 my-auto">
                          <div className="w-11 h-11 rounded-full border border-[#C7BFA8]/60 flex items-center justify-center shrink-0">
                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-[#F5F4EF] border-b-[6px] border-b-transparent ml-0.5" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="h-2 w-4/5 bg-[#F5F4EF] rounded-xs" />
                            <div className="h-2 w-1/2 bg-[#C7BFA8]/70 rounded-xs" />
                          </div>
                        </div>
                        {/* Timeline tracks */}
                        <div className="space-y-1.5 pt-2 border-t border-[#F5F4EF]/15">
                          <div className="grid grid-cols-12 gap-1">
                            <div className="col-span-5 h-2 rounded-xs bg-[#C7BFA8]" />
                            <div className="col-span-4 h-2 rounded-xs bg-[#F5F4EF]/35" />
                            <div className="col-span-3 h-2 rounded-xs bg-[#F5F4EF]/20" />
                          </div>
                          <div className="grid grid-cols-12 gap-1">
                            <div className="col-span-3 h-1.5 rounded-xs bg-[#F5F4EF]/25" />
                            <div className="col-span-7 h-1.5 rounded-xs bg-[#F5F4EF]/60" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#5C5952]">
                    <span>GRAPHIC DESIGN · VIDEO EDITING</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Floating Foreground Discipline Card */}
                <div
                  style={{
                    transform: `translate3d(${pointer.x * 20}px, ${pointer.y * 20}px, 0)`,
                  }}
                  className="hidden sm:flex absolute -bottom-2 right-1 lg:right-3 rounded-lg border border-[#F5F4EF]/18 bg-[#1A1A19]/95 backdrop-blur-md px-4 py-3 shadow-xl transition-transform duration-300 ease-out items-center gap-3"
                >
                  <div className="w-8 h-8 rounded bg-[#F5F4EF]/10 flex items-center justify-center text-[#C7BFA8]">
                    {activeTab === 'motion' ? (
                      <Film className="w-4 h-4" />
                    ) : (
                      <Layers className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#A3A098]">
                      Dual Practice
                    </p>
                    <p className="text-xs font-medium text-[#F5F4EF]">
                      Static Systems &amp; Motion Cuts
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tabular text-[#8E8B82]">
                <span>Interactive Artboard</span>
                <span>Ai · Ps · Pr · Ae</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Marquee Divider */}
      <div className="border-y border-[#F5F4EF]/12 bg-[#161615] overflow-hidden py-3.5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {[
                'Brand Identity',
                'Graphic Design',
                'Social Media Design',
                'Advertising Creatives',
                'Packaging Design',
                'Posters & Editorial',
                'Motion Graphics',
                'Video Editing',
              ].map((label, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium tracking-wide text-[#A3A098] whitespace-nowrap"
                >
                  <span className="px-6">{label}</span>
                  <span className="text-[#5C5952]" aria-hidden="true">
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
