import { useState } from 'react';
import type { InvitationConfig } from '../types/invitation';
import { GoldenAmbienceOverlay } from './GoldenAmbienceOverlay';
import { CoupleConnector, OrnamentalDivider } from './OrnamentalDivider';
import {
  EditorialCoupleIllustration,
  GoldHeartSeal,
  HydrangeaCluster,
} from './BotanicalDecor';

interface OpenedEnvelopeHeroProps {
  config: InvitationConfig;
}

export function OpenedEnvelopeHero({ config }: OpenedEnvelopeHeroProps) {
  const [brideImgFailed, setBrideImgFailed] = useState(false);
  const [groomImgFailed, setGroomImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden pt-8 sm:pt-10 pb-10 sm:pb-12 text-center">
      {/* Gentle Falling Golden Petals & Light Motes on Page Open */}
      <GoldenAmbienceOverlay variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-[540px] px-4">
        {/* Top Gold Diamond Filigree Divider + Eyebrow */}
        <OrnamentalDivider variant="diamond" className="my-2" />
        <h1 className="mt-2 font-tajawal text-lg sm:text-xl font-medium tracking-wide text-[#062853]">
          {config.coverEyebrow}
        </h1>

        {/* Large Dramatic Open Royal Navy Envelope with Two Tilted White Polaroid Portraits */}
        <div className="relative mx-auto mt-5 w-full max-w-[390px] sm:max-w-[430px] pt-[124px] sm:pt-[142px] pb-6 px-4 select-none">
          {/* Side Hydrangea clusters */}
          <div className="pointer-events-none absolute -left-5 sm:-left-8 top-[52%] z-20 w-28 sm:w-32">
            <HydrangeaCluster className="h-28 w-28 sm:h-32 sm:w-32" />
          </div>
          <div className="pointer-events-none absolute -right-5 sm:-right-8 top-[56%] z-30 w-32 sm:w-36">
            <HydrangeaCluster
              className="h-32 w-32 sm:h-36 sm:w-36"
              flip
            />
          </div>

          <div className="relative mx-auto w-[285px] sm:w-[325px]">
            {/* Open Back Triangular Flap behind portraits */}
            <svg
              aria-hidden="true"
              viewBox="0 0 325 96"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 -top-[72px] sm:-top-[82px] z-0 h-[78px] sm:h-[88px] w-full"
            >
              <polygon points="0,96 162.5,4 325,96" fill="#041B3A" />
            </svg>

            {/* Navy Envelope Pocket Container */}
            <div className="relative h-[215px] sm:h-[240px] w-full rounded-b-[10px] bg-[#031733] shadow-[0_18px_38px_rgba(4,24,52,0.28)]">
              {/* Two Crisp White Polaroid Portraits Peeking Out Cleanly Below Eyebrow */}
              <div className="pointer-events-none absolute inset-x-0 -top-[76px] sm:-top-[88px] z-10 h-[240px] sm:h-[268px] overflow-visible">
                {/* Bride Polaroid (Left, tilted -6deg) */}
                <div
                  className="absolute left-[18px] sm:left-[24px] top-0 w-[132px] sm:w-[148px] rounded-[4px] border border-[#EFEAE0] bg-white p-1.5 pb-4 shadow-[0_10px_24px_rgba(0,0,0,0.22)]"
                  style={{ transform: 'rotate(-6deg)' }}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                    {config.bridePhotoUrl && !brideImgFailed ? (
                      <img
                        src={config.bridePhotoUrl}
                        alt={config.brideShortName}
                        referrerPolicy="no-referrer"
                        onError={() => setBrideImgFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <EditorialCoupleIllustration
                        variant="bride"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>

                {/* Groom Polaroid (Right, tilted +6deg) */}
                <div
                  className="absolute right-[18px] sm:right-[24px] top-[14px] sm:top-[18px] z-10 w-[132px] sm:w-[148px] rounded-[4px] border border-[#EFEAE0] bg-white p-1.5 pb-4 shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
                  style={{ transform: 'rotate(6deg)' }}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                    {config.groomPhotoUrl && !groomImgFailed ? (
                      <img
                        src={config.groomPhotoUrl}
                        alt={config.groomShortName}
                        referrerPolicy="no-referrer"
                        onError={() => setGroomImgFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <EditorialCoupleIllustration
                        variant="groom"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Front Overlapping Royal Navy Envelope V-Fold Pocket */}
              <svg
                aria-hidden="true"
                viewBox="0 0 325 240"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-b-[10px]"
              >
                <defs>
                  <linearGradient id="openEnvLeft" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#082D5E" />
                    <stop offset="100%" stopColor="#051E40" />
                  </linearGradient>
                  <linearGradient id="openEnvRight" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06254E" />
                    <stop offset="100%" stopColor="#041A38" />
                  </linearGradient>
                  <linearGradient id="openEnvBottom" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#0A3369" />
                    <stop offset="100%" stopColor="#052147" />
                  </linearGradient>
                </defs>
                <polygon points="0,34 162.5,142 0,240" fill="url(#openEnvLeft)" />
                <polygon points="325,34 162.5,142 325,240" fill="url(#openEnvRight)" />
                <polygon
                  points="0,240 162.5,116 325,240"
                  fill="url(#openEnvBottom)"
                  stroke="#1B4B8A"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              </svg>

              {/* Gold Heart Wax Seal Centered at Fold Intersection */}
              <div className="pointer-events-none absolute left-1/2 top-[96px] sm:top-[108px] z-30 h-[54px] w-[54px] sm:h-[60px] sm:w-[60px] -translate-x-1/2">
                <GoldHeartSeal className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Stacked Couple Names Framed by Bespoke Gold Rings Emblem */}
        <div className="relative mt-4 py-2">
          <div className="relative flex flex-col items-center justify-center">
            <p className="relative z-10 font-amiri text-[2.45rem] sm:text-[2.7rem] font-bold leading-[1.18] text-[#062853]">
              {config.groomShortName}
            </p>
            <CoupleConnector variant="hero" className="my-2" />
            <p className="relative z-10 font-amiri text-[2.45rem] sm:text-[2.7rem] font-bold leading-[1.18] text-[#062853]">
              {config.brideShortName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
