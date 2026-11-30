import { useState } from 'react';
import type { InvitationConfig } from '../types/invitation';
import { EditorialCoupleIllustration } from './BotanicalDecor';

interface CouplePortraitCardProps {
  config: InvitationConfig;
}

const LEGACY_COUPLE_PREFIX = '/src/assets/images/couple_editorial_portrait';
const DEFAULT_UNIFIED_COUPLE_PHOTO =
  '/assets/aistudio/file_00000000c20c82089dfee3be492a57a4_b597079d.png';

export function CouplePortraitCard({ config }: CouplePortraitCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const rawUrl = config.couplePhotoUrl?.trim() ?? '';
  const isLegacyUrl = rawUrl.startsWith(LEGACY_COUPLE_PREFIX);
  const resolvedCouplePhoto =
    rawUrl && !isLegacyUrl ? rawUrl : DEFAULT_UNIFIED_COUPLE_PHOTO;
  const isDefaultPortrait = resolvedCouplePhoto === DEFAULT_UNIFIED_COUPLE_PHOTO;

  return (
    <section aria-label="صورة العروسين" className="px-4 py-3.5">
      <div className="ivory-card-surface overflow-hidden rounded-[26px] p-3.5">
        <div className="relative overflow-hidden rounded-[18px] border border-[#E5D3B3]/55 bg-white">
          {!imgFailed ? (
            <img
              src={resolvedCouplePhoto}
              alt={`${config.groomShortName} و ${config.brideShortName}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={
                isDefaultPortrait
                  ? 'mx-auto block aspect-[3/4] w-full bg-white object-contain px-2 py-3'
                  : 'mx-auto block aspect-[3/4] w-full object-cover object-top'
              }
            />
          ) : (
            <EditorialCoupleIllustration
              variant="full"
              className="mx-auto block aspect-[3/4] w-full object-contain"
            />
          )}
        </div>
      </div>
    </section>
  );
}
