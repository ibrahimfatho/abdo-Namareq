import { MapPin } from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';
import {
  buildGoogleMapsEmbedUrl,
  normalizeSpecialNotes,
} from '../utils/invitation';

interface VenueMapSectionProps {
  config: InvitationConfig;
}

export function VenueMapSection({ config }: VenueMapSectionProps) {
  const embedUrl = buildGoogleMapsEmbedUrl(config.mapQuery);
  const specialNotes = normalizeSpecialNotes(config.specialNotes);

  return (
    <section
      aria-label="موقع المناسبة والخريطة"
      className="px-4 py-4 text-center"
    >
      {/* Venue Name Header */}
      <div className="flex flex-col items-center">
        <p className="text-[11px] font-medium tracking-wide text-[#9A7A3B]">
          موقع المناسبة
        </p>
        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[15px] font-bold text-[#062853]">
          <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" aria-hidden="true" />
          <span>{config.venueName}</span>
        </p>
      </div>

      {/* Embedded Live Google Map Card */}
      <div className="ivory-card-surface relative mt-4 overflow-hidden rounded-[24px] p-2">
        <div className="overflow-hidden rounded-[17px] border border-[#EAE4DA] bg-[#ECEAE4]">
          <iframe
            title={`خريطة موقع ${config.venueName}`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-64 w-full border-0"
          />
        </div>
      </div>

      {/* Optional Special Notes (shown only if configured) */}
      {specialNotes.length > 0 ? (
        <div
          aria-label="ملاحظات هامة"
          className="mt-4 rounded-2xl border border-[#E5D3B3]/75 bg-white/85 px-5 py-4 text-center"
        >
          <p className="text-xs font-semibold text-[#9A7A3B]">ملاحظات هامة</p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#475569]">
            {specialNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
