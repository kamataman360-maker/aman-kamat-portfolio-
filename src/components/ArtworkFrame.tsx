import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { PlaceholderPatternId } from '../data/portfolioData';

interface ArtworkFrameProps {
  src?: string;
  alt: string;
  patternId: PlaceholderPatternId | 'portrait';
  caption?: string;
  /**
   * "contain" (default) preserves original PNG/JPG/WebP proportions without cropping important details.
   * "cover" is available for full-bleed photos if desired.
   */
  fitMode?: 'contain' | 'cover';
  showPlaceholderBadge?: boolean;
  darkSurface?: boolean;
  className?: string;
}

export function ArtworkFrame({
  src,
  alt,
  patternId,
  caption,
  fitMode = 'contain',
  showPlaceholderBadge = true,
  darkSurface = true,
  className = '',
}: ArtworkFrameProps) {
  const [imgError, setImgError] = useState(false);

  const baseUrl = import.meta.env.BASE_URL;
  const resolvedSrc =
    src &&
    src.startsWith('/') &&
    !src.startsWith('//') &&
    !src.startsWith(baseUrl)
      ? `${baseUrl}${src.slice(1)}`
      : src;

  if (resolvedSrc && !imgError) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex items-center justify-center ${
          darkSurface ? 'png-transparency-grid' : 'bg-[#ECEAE2]'
        } ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full ${
            fitMode === 'contain' ? 'object-contain p-3 sm:p-5' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  const isLightFrame =
    patternId === 'portrait' ||
    patternId === 'p02-brand-monogram' ||
    patternId === 'p04-social-story' ||
    patternId === 'p06-ad-campaign' ||
    patternId === 'p08-product-spec' ||
    patternId === 'p10-pack-label' ||
    patternId === 'p11-poster-swiss' ||
    patternId === 'p12-editorial-spread';

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex items-center justify-center ${
        isLightFrame
          ? 'bg-[#ECEAE2] text-[#111111] studio-grid-light'
          : 'bg-[#191918] text-[#F5F4EF] studio-grid-dark'
      } ${className}`}
    >
      {/* 16 Unique Temporary Artwork Compositions + Portrait Frame */}
      <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-8">
        {patternId === 'p01-brand-grid' && (
          <div className="w-full max-w-[440px] aspect-[16/9] border border-[#F5F4EF]/20 bg-[#131312] p-5 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#A3A098]">
              <span>01 · IDENTITY GRID</span>
              <span>PNG / VECTOR</span>
            </div>
            <div className="grid grid-cols-12 gap-3 items-center my-auto">
              <div className="col-span-4 aspect-square rounded-full border border-[#F5F4EF] flex items-center justify-center">
                <div className="w-1/2 h-1/2 rounded-full bg-[#C7BFA8]" />
              </div>
              <div className="col-span-8 space-y-2">
                <div className="h-3 w-4/5 bg-[#F5F4EF]" />
                <div className="h-2.5 w-3/5 bg-[#F5F4EF]/40" />
                <div className="h-2 w-2/3 bg-[#C7BFA8]/65" />
              </div>
            </div>
            <div className="h-px w-full bg-[#F5F4EF]/15" />
          </div>
        )}

        {patternId === 'p02-brand-monogram' && (
          <div className="w-full max-w-[320px] aspect-square border border-[#111111]/20 bg-[#F5F4EF] p-5 flex flex-col justify-between">
            <span className="font-mono-tabular text-[10px] text-[#5C5952]">
              02 · MONOGRAM SPEC
            </span>
            <div className="mx-auto w-28 h-28 border border-[#111111] rotate-45 flex items-center justify-center">
              <div className="w-14 h-14 bg-[#111111] -rotate-45 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#F5F4EF]" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
              <span>1:1 MARK</span>
              <span>PROPORTION LOCKED</span>
            </div>
          </div>
        )}

        {patternId === 'p03-social-carousel' && (
          <div className="w-full max-w-[360px] grid grid-cols-3 gap-2.5 items-center">
            <div className="aspect-[4/5] border border-[#F5F4EF]/20 bg-[#232321] p-3 flex flex-col justify-between">
              <div className="w-4 h-4 rounded-full bg-[#C7BFA8]" />
              <div className="space-y-1.5">
                <div className="h-2 w-full bg-[#F5F4EF]" />
                <div className="h-2 w-2/3 bg-[#F5F4EF]/45" />
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#F5F4EF] text-[#111111] p-3 flex flex-col justify-between -translate-y-2">
              <span className="font-mono-tabular text-[9px]">SLIDE 02</span>
              <div className="h-10 w-full bg-[#111111]" />
              <div className="h-1.5 w-3/4 bg-[#111111]/45" />
            </div>
            <div className="aspect-[4/5] border border-[#F5F4EF]/20 bg-[#232321] p-3 flex flex-col justify-between">
              <div className="h-8 w-full bg-[#F5F4EF]/15" />
              <div className="h-2 w-4/5 bg-[#C7BFA8]" />
            </div>
          </div>
        )}

        {patternId === 'p04-social-story' && (
          <div className="w-full max-w-[340px] flex items-center justify-center gap-3">
            <div className="w-24 aspect-[9/16] bg-[#111111] p-2.5 flex flex-col justify-between">
              <div className="h-1 w-full bg-[#F5F4EF]/40" />
              <div className="w-10 h-10 rounded-full border border-[#C7BFA8] mx-auto" />
              <div className="h-2 w-4/5 bg-[#F5F4EF]" />
            </div>
            <div className="w-24 aspect-[9/16] border border-[#111111]/30 bg-[#F5F4EF] p-2.5 flex flex-col justify-between translate-y-2">
              <div className="h-1 w-full bg-[#111111]/25" />
              <div className="h-14 w-full bg-[#111111]/12" />
              <div className="h-2 w-3/4 bg-[#111111]" />
            </div>
          </div>
        )}

        {patternId === 'p05-ad-keyvisual' && (
          <div className="w-full max-w-[440px] aspect-[16/9] border border-[#F5F4EF]/20 bg-[#121211] p-5 flex items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <span className="font-mono-tabular text-[10px] text-[#C7BFA8]">
                05 · KEY VISUAL
              </span>
              <div className="h-4 w-5/6 bg-[#F5F4EF]" />
              <div className="h-4 w-3/5 bg-[#F5F4EF]/35" />
              <div className="h-7 w-24 border border-[#C7BFA8] mt-3" />
            </div>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-t-full bg-gradient-to-b from-[#C7BFA8] to-[#5C5952] shrink-0" />
          </div>
        )}

        {patternId === 'p06-ad-campaign' && (
          <div className="w-full max-w-[360px] aspect-[4/3] border border-[#111111]/20 bg-[#F5F4EF] p-4 grid grid-cols-12 gap-2.5">
            <div className="col-span-8 bg-[#111111] p-3 flex flex-col justify-between">
              <div className="w-6 h-6 rounded-full bg-[#C7BFA8]" />
              <div className="h-3 w-4/5 bg-[#F5F4EF]" />
            </div>
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="flex-1 bg-[#111111]/15" />
              <div className="flex-1 border border-[#111111]" />
            </div>
          </div>
        )}

        {patternId === 'p07-product-ui' && (
          <div className="w-full max-w-[380px] aspect-[4/3] rounded-md border border-[#F5F4EF]/20 bg-[#141413] p-4 flex flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#F5F4EF]/30" />
              <span className="w-2 h-2 rounded-full bg-[#F5F4EF]/30" />
              <span className="w-2 h-2 rounded-full bg-[#F5F4EF]/30" />
            </div>
            <div className="grid grid-cols-12 gap-2.5 flex-1 mt-3">
              <div className="col-span-4 rounded-xs bg-[#222220] p-2 space-y-2">
                <div className="h-2 w-full bg-[#F5F4EF]/40" />
                <div className="h-2 w-2/3 bg-[#F5F4EF]/20" />
              </div>
              <div className="col-span-8 rounded-xs border border-[#F5F4EF]/15 p-3 flex flex-col justify-between">
                <div className="h-12 w-full bg-[#C7BFA8]/25" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 bg-[#F5F4EF]/10" />
                  <div className="h-8 bg-[#F5F4EF]/10" />
                </div>
              </div>
            </div>
          </div>
        )}

        {patternId === 'p08-product-spec' && (
          <div className="w-full max-w-[360px] aspect-[4/3] border border-[#111111]/25 bg-[#F5F4EF] p-4 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
              <span>08 · PRODUCT SYSTEM</span>
              <span>UI SPEC</span>
            </div>
            <div className="space-y-2.5 my-auto">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#111111]" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-2.5 w-3/4 bg-[#111111]" />
                  <div className="h-2 w-1/2 bg-[#111111]/35" />
                </div>
              </div>
              <div className="h-px bg-[#111111]/15" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 border border-[#111111]/25" />
                <div className="h-10 bg-[#111111]/10" />
                <div className="h-10 bg-[#111111]" />
              </div>
            </div>
          </div>
        )}

        {patternId === 'p09-pack-dieline' && (
          <div className="w-full max-w-[440px] aspect-[16/9] border border-dashed border-[#C7BFA8]/50 bg-[#141413] p-5 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-3 h-full border border-[#F5F4EF]/20" />
            <div className="col-span-6 h-full border border-[#C7BFA8]/60 p-4 flex flex-col justify-between bg-[#1C1C1A]">
              <span className="font-mono-tabular text-[9px] text-[#C7BFA8]">
                DIELINE FRONT
              </span>
              <div className="w-12 h-12 rounded-full border border-[#F5F4EF] mx-auto" />
              <div className="h-2 w-2/3 mx-auto bg-[#F5F4EF]" />
            </div>
            <div className="col-span-3 h-full border border-[#F5F4EF]/20" />
          </div>
        )}

        {patternId === 'p10-pack-label' && (
          <div className="w-full max-w-[300px] aspect-[4/3] border border-[#111111] bg-[#F5F4EF] p-5 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular">
              <span>NO. 10</span>
              <span>NET WEIGHT</span>
            </div>
            <div className="border-y border-[#111111] py-3 space-y-1.5">
              <div className="h-3.5 w-4/5 bg-[#111111]" />
              <div className="h-2 w-1/2 bg-[#111111]/45" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-0.5 h-5 bg-[#111111]" />
                ))}
              </div>
              <div className="w-6 h-6 rounded-full border border-[#111111]" />
            </div>
          </div>
        )}

        {patternId === 'p11-poster-swiss' && (
          <div className="h-full max-h-[300px] aspect-[3/4] border border-[#111111] bg-[#F5F4EF] p-4 flex flex-col justify-between shadow-sm">
            <div className="flex justify-between text-[9px] font-mono-tabular">
              <span>POSTER 11</span>
              <span>A1</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-6 w-full bg-[#111111]" />
              <div className="h-6 w-4/5 bg-[#111111]" />
              <div className="h-6 w-2/3 bg-[#C7BFA8]" />
            </div>
            <div className="w-14 h-14 rounded-full bg-[#111111] self-end" />
          </div>
        )}

        {patternId === 'p12-editorial-spread' && (
          <div className="w-full max-w-[380px] aspect-[16/10] border border-[#111111]/25 bg-[#F5F4EF] grid grid-cols-2 divide-x divide-[#111111]/20">
            <div className="p-4 flex flex-col justify-between">
              <div className="h-16 w-full bg-[#111111]" />
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#111111]/35" />
                <div className="h-1.5 w-4/5 bg-[#111111]/35" />
              </div>
            </div>
            <div className="p-4 flex flex-col justify-between">
              <span className="font-mono-tabular text-[9px] text-[#5C5952]">
                EDITORIAL SPREAD
              </span>
              <div className="space-y-1.5">
                <div className="h-3 w-4/5 bg-[#111111]" />
                <div className="h-1.5 w-full bg-[#111111]/25" />
                <div className="h-1.5 w-5/6 bg-[#111111]/25" />
                <div className="h-1.5 w-2/3 bg-[#111111]/25" />
              </div>
            </div>
          </div>
        )}

        {patternId === 'p13-motion-keyframes' && (
          <div className="w-full max-w-[440px] aspect-[16/9] border border-[#F5F4EF]/20 bg-[#121211] p-5 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#A3A098]">
              <span>13 · KEYFRAME PATH</span>
              <span>AE 60FPS</span>
            </div>
            <div className="relative h-16 flex items-center justify-between px-4">
              <div className="absolute inset-x-6 top-1/2 h-px bg-[#C7BFA8]/45" />
              <div className="relative w-5 h-5 rotate-45 bg-[#F5F4EF]" />
              <div className="relative w-8 h-8 rounded-full border-2 border-[#C7BFA8] bg-[#121211]" />
              <div className="relative w-5 h-5 rotate-45 bg-[#C7BFA8]" />
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {[35, 70, 100, 85, 55, 40].map((h, i) => (
                <div key={i} className="h-6 bg-[#1F1F1D] flex items-end p-0.5">
                  <div
                    className="w-full bg-[#C7BFA8]"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {patternId === 'p14-motion-type' && (
          <div className="w-full max-w-[360px] aspect-[16/10] border border-[#F5F4EF]/20 bg-[#141413] p-5 flex flex-col justify-between">
            <span className="font-mono-tabular text-[10px] text-[#A3A098]">
              14 · KINETIC TITLE
            </span>
            <div className="space-y-2 my-auto">
              <div className="h-4 w-4/5 bg-[#F5F4EF] translate-x-2" />
              <div className="h-4 w-3/4 bg-[#C7BFA8] -translate-x-1" />
              <div className="h-4 w-2/3 bg-[#F5F4EF]/45 translate-x-4" />
            </div>
            <div className="h-1 w-full bg-[#F5F4EF]/15">
              <div className="h-full w-2/3 bg-[#C7BFA8]" />
            </div>
          </div>
        )}

        {patternId === 'p15-video-timeline' && (
          <div className="w-full max-w-[380px] aspect-[16/10] border border-[#F5F4EF]/20 bg-[#131312] p-4 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#A3A098]">
              <span>15 · PREMIERE SEQUENCE</span>
              <span>01:20</span>
            </div>
            <div className="flex items-center justify-center my-auto">
              <div className="w-12 h-12 rounded-full border border-[#F5F4EF]/50 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-[#F5F4EF] border-b-[6px] border-b-transparent ml-0.5" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="grid grid-cols-12 gap-1">
                <div className="col-span-4 h-2.5 bg-[#C7BFA8]" />
                <div className="col-span-5 h-2.5 bg-[#F5F4EF]/70" />
                <div className="col-span-3 h-2.5 bg-[#F5F4EF]/30" />
              </div>
              <div className="grid grid-cols-12 gap-1">
                <div className="col-span-7 h-2 bg-[#F5F4EF]/35" />
                <div className="col-span-5 h-2 bg-[#C7BFA8]/55" />
              </div>
            </div>
          </div>
        )}

        {patternId === 'p16-video-color' && (
          <div className="w-full max-w-[380px] aspect-[16/10] border border-[#F5F4EF]/20 bg-[#151514] p-4 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#A3A098]">
              <span>16 · SHOWREEL &amp; GRADE</span>
              <span>2.39:1</span>
            </div>
            <div className="h-20 border-y border-[#F5F4EF]/25 flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#2F2E2B] border border-[#F5F4EF]/25" />
              <div className="w-10 h-10 rounded-full bg-[#757066] border border-[#F5F4EF]/25" />
              <div className="w-10 h-10 rounded-full bg-[#C7BFA8] border border-[#F5F4EF]/25" />
            </div>
            <span className="font-mono-tabular text-[10px] text-[#A3A098] text-right">
              LUT / COLOR BALANCE
            </span>
          </div>
        )}

        {patternId === 'portrait' && (
          <div className="w-full max-w-[260px] aspect-[3/4] border border-[#111111]/20 bg-[#F5F4EF] p-5 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
              <span>PROFILE VISUAL</span>
              <span>AK</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 my-auto">
              <div className="w-20 h-20 rounded-full border border-[#111111]/30 bg-[#ECEAE2] flex items-center justify-center">
                <span className="font-display text-lg font-semibold text-[#111111]">
                  AK
                </span>
              </div>
              <div className="w-28 h-12 rounded-t-full border border-b-0 border-[#111111]/25 bg-[#ECEAE2]" />
            </div>
            <p className="text-center text-[10px] font-mono-tabular text-[#5C5952]">
              Replace with PNG / JPG / WebP
            </p>
          </div>
        )}
      </div>

      {/* Subtle Swap Indicator */}
      {showPlaceholderBadge && caption && (
        <div
          className={`absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded border text-[11px] font-mono-tabular flex items-center justify-between gap-2 backdrop-blur-sm ${
            isLightFrame
              ? 'bg-[#F5F4EF]/88 border-[#111111]/15 text-[#5C5952]'
              : 'bg-[#111111]/80 border-[#F5F4EF]/14 text-[#A3A098]'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            <ImageIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{caption}</span>
          </span>
          <span className="shrink-0 opacity-75">Editable Slot</span>
        </div>
      )}
    </div>
  );
}
