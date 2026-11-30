import type { InvitationConfig } from '../types/invitation';
import { HydrangeaCluster } from './BotanicalDecor';
import { GoldenAmbienceOverlay } from './GoldenAmbienceOverlay';
import { CoupleConnector, OrnamentalDivider } from './OrnamentalDivider';

interface RoyalInvitationCardProps {
  config: InvitationConfig;
}

export function RoyalInvitationCard({ config }: RoyalInvitationCardProps) {
  return (
    <section aria-label="بطاقة الدعوة الرئيسية" className="relative px-4 py-3.5">
      <div className="royal-navy-surface relative overflow-visible rounded-[26px] px-6 py-10 text-center text-white">
        {/* Subtle Inner Gilded Stationery Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E5D3B3]/18"
        />

        {/* Falling Golden Rose Petals & Slow Light Motes */}
        <GoldenAmbienceOverlay variant="card" />

        {/* Corner Hydrangea Botanical Clusters */}
        <HydrangeaCluster
          className="absolute -left-7 top-[48%] z-20 h-24 w-24 -translate-y-1/2 rotate-6"
          flip
        />
        <HydrangeaCluster className="absolute -right-6 bottom-8 z-20 h-24 w-24 -rotate-12" />

        <div className="relative z-10">
          {/* Editorial Display Heading in Amiri */}
          <h2 className="font-display-arabic text-[2.1rem] font-bold leading-snug text-white text-balance">
            {config.heroHeadline}
          </h2>

          <OrnamentalDivider
            variant="simple"
            className="my-3.5 opacity-80"
          />

          {/* Optional Opening Verse (hidden cleanly when empty) */}
          {config.openingVerse.trim() ? (
            <p className="mt-2 text-xs leading-relaxed text-[#E5D3B3]/90">
              ﴿ {config.openingVerse} ﴾
            </p>
          ) : null}

          {/* Two-Column Families Row with Centered Gold Hairline */}
          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-1">
            <div className="px-2 text-center">
              <p className="text-[11px] font-medium text-[#E5D3B3]/80">
                {config.familyOneLabel}
              </p>
              <p className="mt-1 text-sm font-bold leading-relaxed text-white">
                {config.familyOneName}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="h-12 w-px bg-gradient-to-b from-transparent via-[#E5D3B3]/50 to-transparent"
            />
            <div className="px-2 text-center">
              <p className="text-[11px] font-medium text-[#E5D3B3]/80">
                {config.familyTwoLabel}
              </p>
              <p className="mt-1 text-sm font-bold leading-relaxed text-white">
                {config.familyTwoName}
              </p>
            </div>
          </div>

          {/* Poetic Blessing / Invitation Message */}
          <p className="mx-auto mt-7 max-w-[30ch] text-[13.5px] leading-[2.05] text-white/90">
            {config.invitationMessage}
          </p>

          {/* Occasion Announcement */}
          <div className="mt-7 px-4">
            <p className="mx-auto max-w-[27ch] text-xs leading-relaxed text-white/80">
              {config.subtitle}
            </p>
            <p className="mt-2 font-display-arabic text-xl font-bold tracking-wide text-[#E5D3B3]">
              {config.occasionTitle}
            </p>
          </div>

          {/* Groom & Bride Full Names Showcase (title above name, Groom first) */}
          <div className="mt-6 space-y-4">
            <div>
              {config.groomSubtitle ? (
                <p className="text-xs font-medium tracking-wide text-[#E5D3B3]/85">
                  {config.groomSubtitle}
                </p>
              ) : null}
              <p className="mt-1 font-display-arabic text-[1.6rem] font-bold leading-snug text-white">
                {config.groomFullName}
              </p>
            </div>

            <CoupleConnector variant="card" />

            <div>
              {config.brideSubtitle ? (
                <p className="text-xs font-medium tracking-wide text-[#E5D3B3]/85">
                  {config.brideSubtitle}
                </p>
              ) : null}
              <p className="mt-1 font-display-arabic text-[1.6rem] font-bold leading-snug text-white">
                {config.brideFullName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
