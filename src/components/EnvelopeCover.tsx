import { motion } from 'motion/react';
import { Mail, Music } from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';
import { GoldenAmbienceOverlay } from './GoldenAmbienceOverlay';
import { HeartAmpersand, OrnamentalDivider } from './OrnamentalDivider';
import { GoldHeartSeal, HydrangeaCluster } from './BotanicalDecor';

interface EnvelopeCoverProps {
  config: InvitationConfig;
  onOpen: () => void;
}

export function EnvelopeCover({ config, onOpen }: EnvelopeCoverProps) {
  return (
    <motion.section
      key="envelope-cover"
      aria-label="غلاف الدعوة"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.98 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-h-dvh md:min-h-[800px] flex-col items-center justify-center overflow-hidden px-6 py-10 text-center"
    >
      {/* Subtle Falling Golden Petals & Light Motes on Page Open */}
      <GoldenAmbienceOverlay variant="hero" className="opacity-75" />

      {/* Top Gold Diamond Filigree Divider & Eyebrow */}
      <div className="relative z-10 w-full">
        <OrnamentalDivider variant="diamond" className="w-56" />
        <p className="mt-4 text-lg font-medium text-[#062853]">
          {config.coverEyebrow}
        </p>
      </div>

      {/* Interactive Deep Royal Navy Envelope with Gold Heart Wax Seal & Hydrangeas */}
      <div className="relative z-10 my-9 w-full max-w-[330px]">
        {/* Top-left floral cluster (visually right edge in LTR / left edge in RTL matching ref) */}
        <HydrangeaCluster
          className="absolute -left-6 -top-2 z-20 h-32 w-32 rotate-6"
          flip
        />
        <HydrangeaCluster className="absolute -right-7 -bottom-6 z-20 h-36 w-36 -rotate-6" />

        <button
          type="button"
          onClick={onOpen}
          aria-label="افتح الدعوة وشغل الموسيقى"
          className="group relative block w-full rounded-[16px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-[14px] bg-[#062853] shadow-[0_24px_48px_-14px_rgba(4,24,54,0.48)] transition-transform duration-300 ease-out group-hover:scale-[1.015] group-active:scale-[0.99]">
            <svg
              aria-hidden="true"
              viewBox="0 0 340 240"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="envBodyRef" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#093066" />
                  <stop offset="100%" stopColor="#051F42" />
                </linearGradient>
                <linearGradient id="envFlapRef" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#0C3772" />
                  <stop offset="100%" stopColor="#06254E" />
                </linearGradient>
                <filter id="flapShadowRef" x="-10%" y="-10%" width="120%" height="130%">
                  <feDropShadow
                    dx="0"
                    dy="5"
                    stdDeviation="5"
                    floodColor="#021026"
                    floodOpacity="0.48"
                  />
                </filter>
              </defs>

              <rect width="340" height="240" fill="url(#envBodyRef)" />
              <polygon points="0,0 165,126 0,240" fill="#072752" />
              <polygon points="340,0 175,126 340,240" fill="#06234A" />
              <polygon
                points="0,240 170,116 340,240"
                fill="#092D5E"
                stroke="#15417C"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <polygon
                points="0,0 170,138 340,0"
                fill="url(#envFlapRef)"
                filter="url(#flapShadowRef)"
              />
            </svg>

            <span className="absolute left-1/2 top-[56%] z-10 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out group-hover:scale-105">
              <GoldHeartSeal className="h-[68px] w-[68px]" />
            </span>
          </div>
        </button>
      </div>

      {/* Couple Names Side by Side in Amiri + Heart Ampersand */}
      <div className="relative z-10 mt-3 flex flex-col items-center">
        <h1 className="flex items-center justify-center gap-3 text-[#062853]">
          <span className="font-display-arabic text-[2.15rem] sm:text-[2.45rem] font-bold leading-tight whitespace-nowrap">
            {config.groomShortName}
          </span>
          <HeartAmpersand tone="gold" className="h-11 w-5 sm:h-12 sm:w-6" />
          <span className="font-display-arabic text-[2.15rem] sm:text-[2.45rem] font-bold leading-tight whitespace-nowrap">
            {config.brideShortName}
          </span>
        </h1>

        <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-[#5F6C80]">
          {config.coverFooterNote}
        </p>

        {/* Signature Royal Navy Pill CTA Button */}
        <button
          type="button"
          onClick={onOpen}
          className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-3.5 rounded-full bg-[#062853] px-8 py-3 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(6,40,83,0.55)] ring-1 ring-[#E5D3B3]/25 transition-all duration-200 hover:bg-[#0A356D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] whitespace-nowrap"
        >
          <Mail className="h-[18px] w-[18px] shrink-0 text-[#E5D3B3]" aria-hidden="true" />
          <span>اضغط لفتح الدعوة</span>
          <Music className="h-[17px] w-[17px] shrink-0 text-white/80" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
