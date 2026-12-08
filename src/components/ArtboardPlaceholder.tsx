import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import type { ArtworkVariant } from '../data/portfolioData';

interface ArtboardPlaceholderProps {
  imageUrl?: string;
  alt: string;
  variant: ArtworkVariant | 'portrait';
  swapLabel: string;
  className?: string;
  showSwapHint?: boolean;
}

export function ArtboardPlaceholder({
  imageUrl,
  alt,
  variant,
  swapLabel,
  className = '',
  showSwapHint = true,
}: ArtboardPlaceholderProps) {
  const [imgError, setImgError] = useState(false);

  const baseUrl = import.meta.env.BASE_URL;
  const resolvedImageUrl =
    imageUrl &&
    imageUrl.startsWith('/') &&
    !imageUrl.startsWith('//') &&
    !imageUrl.startsWith(baseUrl)
      ? `${baseUrl}${imageUrl.slice(1)}`
      : imageUrl;

  if (resolvedImageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#EDEAE2] ${className}`}>
        <img
          src={resolvedImageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${
        variant === 'monolith'
          ? 'bg-[#171716] text-[#F6F4EF]'
          : variant === 'advertising'
            ? 'bg-[#E5E0D5] text-[#111111]'
            : variant === 'poster'
              ? 'bg-[#ECE7DD] text-[#111111]'
              : variant === 'social'
                ? 'bg-[#E9E6DF] text-[#111111]'
                : variant === 'motion'
                  ? 'bg-[#1D1C1A] text-[#F6F4EF]'
                  : variant === 'packaging'
                    ? 'bg-[#EAE4D7] text-[#111111]'
                    : 'bg-[#E7E3DA] text-[#111111]'
      } ${className}`}
    >
      {/* Subtle Swiss Grid Overlay */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          variant === 'monolith' || variant === 'motion'
            ? 'opacity-15'
            : 'opacity-35'
        }`}
        style={{
          backgroundImage:
            variant === 'monolith' || variant === 'motion'
              ? 'linear-gradient(to right, rgba(246,244,239,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.22) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(17,17,17,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.12) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Bespoke Editorial Abstract Composition Per Slot */}
      <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-10">
        {variant === 'monolith' && (
          <div className="w-full max-w-[540px] aspect-[16/9] border border-[#F6F4EF]/25 p-5 sm:p-7 flex flex-col justify-between bg-[#1F1F1D]/80">
            <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#F6F4EF]/60">
              <span>IDENTITY ARTBOARD</span>
              <span>GRID 12 × 6</span>
            </div>
            <div className="grid grid-cols-12 gap-3 items-center my-auto">
              <div className="col-span-5 aspect-square rounded-full border border-[#F6F4EF]/80 flex items-center justify-center">
                <div className="w-1/2 h-1/2 rounded-full bg-[#D94E28]" />
              </div>
              <div className="col-span-7 space-y-2.5">
                <div className="h-3 w-4/5 bg-[#F6F4EF]" />
                <div className="h-3 w-3/5 bg-[#F6F4EF]/45" />
                <div className="h-px w-full bg-[#F6F4EF]/20 my-2" />
                <div className="h-2 w-2/3 bg-[#F6F4EF]/30" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#F6F4EF]/50">
              <span>PRIMARY MARK</span>
              <span>TYPE SPECIMEN</span>
            </div>
          </div>
        )}

        {variant === 'advertising' && (
          <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
            <div className="absolute inset-4 rounded-full border border-[#111111]/25" />
            <div className="w-40 h-52 sm:w-48 sm:h-60 rounded-t-full bg-[#111111] flex flex-col items-center justify-end p-5">
              <div className="w-10 h-10 rounded-full bg-[#D94E28] mb-4" />
              <div className="w-16 h-1 bg-[#F6F4EF]/70" />
            </div>
            <div className="absolute top-6 right-6 w-14 h-14 border border-[#111111] bg-[#F6F4EF]" />
          </div>
        )}

        {variant === 'poster' && (
          <div className="w-full max-w-[280px] aspect-[3/4] border border-[#111111]/30 bg-[#F6F4EF] p-5 flex flex-col justify-between shadow-sm">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
              <span>A1 PRINT</span>
              <span>03</span>
            </div>
            <div className="space-y-2">
              <div className="h-7 w-full bg-[#111111]" />
              <div className="h-7 w-3/4 bg-[#D94E28]" />
              <div className="h-7 w-5/6 bg-[#111111]" />
            </div>
            <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-[#111111]/15">
              <div className="h-8 bg-[#111111]/15" />
              <div className="h-8 bg-[#111111]/35" />
              <div className="h-8 bg-[#111111]/65" />
              <div className="h-8 bg-[#111111]" />
            </div>
          </div>
        )}

        {variant === 'social' && (
          <div className="w-full max-w-[380px] grid grid-cols-3 gap-3 items-center">
            <div className="aspect-[4/5] bg-[#FFFFFF] border border-[#CFCAC0] p-3 flex flex-col justify-between">
              <div className="w-5 h-5 rounded-full bg-[#D94E28]" />
              <div className="space-y-1.5">
                <div className="h-2 w-full bg-[#111111]" />
                <div className="h-2 w-2/3 bg-[#111111]/40" />
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#111111] p-3 flex flex-col justify-between translate-y-3">
              <div className="w-6 h-6 border border-[#F6F4EF]/50" />
              <div className="space-y-1.5">
                <div className="h-2 w-4/5 bg-[#F6F4EF]" />
                <div className="h-2 w-1/2 bg-[#F6F4EF]/50" />
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#FFFFFF] border border-[#CFCAC0] p-3 flex flex-col justify-between">
              <div className="h-12 w-full bg-[#EDEAE2]" />
              <div className="h-2 w-3/4 bg-[#111111]" />
            </div>
          </div>
        )}

        {variant === 'motion' && (
          <div className="w-full max-w-[360px] aspect-video border border-[#F6F4EF]/25 bg-[#121211] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#F6F4EF]/55">
              <span>00:00:14:08</span>
              <span>24 FPS</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full border border-[#F6F4EF]/40 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[12px] border-l-[#D94E28] border-b-[7px] border-b-transparent ml-0.5" />
              </div>
              <div className="w-28 space-y-2">
                <div className="h-1.5 w-full bg-[#F6F4EF]" />
                <div className="h-1.5 w-3/4 bg-[#F6F4EF]/45" />
              </div>
            </div>
            <div className="grid grid-cols-8 gap-1">
              {[40, 85, 60, 95, 70, 50, 90, 65].map((w, i) => (
                <div
                  key={i}
                  className={`h-1.5 ${i === 3 ? 'bg-[#D94E28]' : 'bg-[#F6F4EF]/30'}`}
                  style={{ opacity: w / 100 }}
                />
              ))}
            </div>
          </div>
        )}

        {variant === 'packaging' && (
          <div className="w-full max-w-[460px] grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 aspect-[4/3] border border-[#111111]/25 bg-[#F6F4EF] p-5 flex flex-col justify-between">
              <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
                <span>DIELINE A</span>
                <span>UNCOATED 350GSM</span>
              </div>
              <div className="border border-dashed border-[#111111]/30 flex-1 my-3 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[#F6F4EF]" />
                </div>
              </div>
              <div className="h-2 w-1/2 bg-[#111111]" />
            </div>
            <div className="col-span-5 aspect-[3/4] bg-[#111111] p-4 flex flex-col justify-between text-[#F6F4EF]">
              <div className="w-4 h-4 bg-[#D94E28]" />
              <div className="space-y-1.5">
                <div className="h-2.5 w-4/5 bg-[#F6F4EF]" />
                <div className="h-2 w-1/2 bg-[#F6F4EF]/50" />
              </div>
            </div>
          </div>
        )}

        {variant === 'portrait' && (
          <div className="w-full max-w-[260px] aspect-[3/4] border border-[#111111]/20 bg-[#F6F4EF]/90 p-5 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] font-mono-tabular text-[#5C5952]">
              <span>PORTRAIT FRAME</span>
              <span>3:4</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 my-auto">
              <div className="w-20 h-20 rounded-full border border-[#111111]/30 bg-[#EDEAE2] flex items-center justify-center">
                <div className="w-7 h-7 rounded-full border border-[#111111]/45" />
              </div>
              <div className="w-28 h-12 rounded-t-full border border-b-0 border-[#111111]/30 bg-[#EDEAE2]" />
            </div>
            <div className="text-center text-[11px] font-mono-tabular text-[#5C5952]">
              Swap in portfolioData.ts
            </div>
          </div>
        )}
      </div>

      {/* Subtle Corner Swap Label */}
      {showSwapHint && (
        <div
          className={`absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded border text-[11px] font-mono-tabular backdrop-blur-sm ${
            variant === 'monolith' || variant === 'motion'
              ? 'bg-[#111111]/70 border-[#F6F4EF]/15 text-[#F6F4EF]/80'
              : 'bg-[#F6F4EF]/85 border-[#CFCAC0] text-[#5C5952]'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            <ImageIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{swapLabel}</span>
          </span>
          <span className="shrink-0 opacity-75">Placeholder</span>
        </div>
      )}
    </div>
  );
}
