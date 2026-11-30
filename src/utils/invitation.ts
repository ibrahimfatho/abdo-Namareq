import type {
  AttendanceStatus,
  CalendarMonthGrid,
  CountdownState,
  InvitationConfig,
  RsvpSubmission,
  RsvpValidationResult,
} from '../types/invitation';

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ARABIC_WEEKDAYS_LONG = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const CALENDAR_WEEKDAY_LABELS = ['إث', 'ثل', 'أر', 'خم', 'جم', 'سب', 'أح'];

export function calculateCountdown(
  eventDateISO: string,
  nowMs: number = Date.now(),
): CountdownState {
  const targetMs = Date.parse(eventDateISO);
  if (Number.isNaN(targetMs)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: false,
      isValid: false,
    };
  }

  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
      isValid: true,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: false,
    isValid: true,
  };
}

export function extractEventDateParts(eventDateISO: string): {
  weekdayArabic: string;
  day: number;
  monthArabic: string;
  year: number;
  time24: string;
  isValid: boolean;
} {
  const match = eventDateISO.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/,
  );
  if (!match) {
    const fallback = new Date(eventDateISO);
    if (Number.isNaN(fallback.getTime())) {
      return {
        weekdayArabic: 'الجمعة',
        day: 11,
        monthArabic: ARABIC_MONTHS[11],
        year: 2026,
        time24: '09:00',
        isValid: false,
      };
    }
    return {
      weekdayArabic: ARABIC_WEEKDAYS_LONG[fallback.getDay()],
      day: fallback.getDate(),
      monthArabic: ARABIC_MONTHS[fallback.getMonth()],
      year: fallback.getFullYear(),
      time24: `${padTwoDigits(fallback.getHours())}:${padTwoDigits(fallback.getMinutes())}`,
      isValid: true,
    };
  }

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const hours = match[4] ?? '09';
  const minutes = match[5] ?? '00';
  const utcDate = new Date(Date.UTC(year, monthIndex, day));

  return {
    weekdayArabic: ARABIC_WEEKDAYS_LONG[utcDate.getUTCDay()],
    day,
    monthArabic: ARABIC_MONTHS[monthIndex] ?? ARABIC_MONTHS[0],
    year,
    time24: `${hours}:${minutes}`,
    isValid: true,
  };
}

export function buildCalendarMonthGrid(eventDateISO: string): CalendarMonthGrid {
  const parts = extractEventDateParts(eventDateISO);
  const match = eventDateISO.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const year = match ? Number(match[1]) : parts.year;
  const monthIndex = match ? Number(match[2]) - 1 : 0;

  const firstDayUtc = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const leadingEmptyCount = (firstDayUtc + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();

  const cells: Array<number | null> = [];
  for (let i = 0; i < leadingEmptyCount; i += 1) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(d);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return {
    monthNameArabic: ARABIC_MONTHS[monthIndex] ?? ARABIC_MONTHS[0],
    year,
    eventDay: parts.day,
    weekdayLabels: CALENDAR_WEEKDAY_LABELS,
    cells,
  };
}

export function padTwoDigits(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function parseMainNames(mainNames: string): {
  primary: string;
  secondary: string | null;
  connector: string;
} {
  const cleaned = mainNames.trim();
  const splitPatterns = [/\s+و\s+/, /\s*&\s*/];

  for (const pattern of splitPatterns) {
    const parts = cleaned
      .split(pattern)
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length === 2) {
      return {
        primary: parts[0],
        secondary: parts[1],
        connector: '&',
      };
    }
  }

  return {
    primary: cleaned,
    secondary: null,
    connector: '',
  };
}

export function normalizeSpecialNotes(notes?: string | string[]): string[] {
  if (!notes) {
    return [];
  }
  if (Array.isArray(notes)) {
    return notes.map((item) => item.trim()).filter(Boolean);
  }
  return notes
    .split(/\s*[/\n•]\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function hasAudioTrack(audioUrl?: string): boolean {
  if (!audioUrl) {
    return false;
  }
  const trimmed = audioUrl.trim();
  if (!trimmed) {
    return false;
  }
  return (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith('/') ||
    /^data:audio\//i.test(trimmed) ||
    /^blob:/i.test(trimmed)
  );
}

export function extractYouTubeVideoId(url?: string): string | null {
  if (!url) {
    return null;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }
  // Allow bare 11-character YouTube video IDs
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const queryId = parsed.searchParams.get('v');
      if (queryId && /^[a-zA-Z0-9_-]{11}$/.test(queryId)) {
        return queryId;
      }
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        segments.length >= 2 &&
        ['embed', 'shorts', 'live', 'v'].includes(segments[0]) &&
        /^[a-zA-Z0-9_-]{11}$/.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export type AudioSourceType = 'youtube' | 'audio' | 'synth';

export function getAudioSourceType(audioUrl?: string): AudioSourceType {
  if (extractYouTubeVideoId(audioUrl)) {
    return 'youtube';
  }
  if (hasAudioTrack(audioUrl)) {
    return 'audio';
  }
  return 'synth';
}

export function validateRsvpForm(input: {
  guestName: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
  requireMessage?: boolean;
}): RsvpValidationResult {
  const trimmedName = input.guestName.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    return {
      valid: false,
      error: 'يُرجى إدخال اسمك الكريم أولاً.',
      normalizedCount: 1,
      trimmedName,
      trimmedMessage,
    };
  }

  if (input.requireMessage && trimmedMessage.length < 2) {
    return {
      valid: false,
      error: 'يُرجى كتابة تهنئتك قبل الإرسال.',
      normalizedCount: 1,
      trimmedName,
      trimmedMessage,
    };
  }

  const clampedCount =
    input.attendance === 'declining'
      ? 0
      : Math.min(10, Math.max(1, Math.round(Number(input.guestCount) || 1)));

  return {
    valid: true,
    normalizedCount: clampedCount,
    trimmedName,
    trimmedMessage,
  };
}

export function sanitizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(
  config: Pick<
    InvitationConfig,
    'whatsappNumber' | 'occasionTitle' | 'mainNames' | 'displayDate'
  >,
  rsvp: Pick<
    RsvpSubmission,
    'guestName' | 'attendance' | 'guestCount' | 'message'
  >,
): string {
  const digits = sanitizeWhatsAppNumber(config.whatsappNumber);
  const attendanceLine =
    rsvp.attendance === 'attending'
      ? `تأكيد الحضور: سأحضر بكل سرور (عدد الضيوف: ${rsvp.guestCount})`
      : 'الرد على الدعوة: أعتذر عن الحضور مع خالص التمنيات بالتوفيق';

  const lines = [
    `السلام عليكم ورحمة الله وبركاته`,
    `رد على دعوة ${config.occasionTitle} — ${config.mainNames}`,
    `الاسم: ${rsvp.guestName.trim()}`,
    attendanceLine,
  ];

  if (rsvp.message.trim()) {
    lines.push(`كلمة تهنئة: ${rsvp.message.trim()}`);
  }

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${digits}?text=${encodedText}`;
}

export function extractCoordinatesFromMapInput(input: string): string | null {
  const trimmed = input.trim();
  const directCoords = trimmed.match(
    /^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/,
  );
  if (directCoords) {
    return `${directCoords[1]},${directCoords[2]}`;
  }
  const urlCoords =
    trimmed.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/) ||
    trimmed.match(/place\/(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/) ||
    trimmed.match(/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/) ||
    trimmed.match(/[?&]q=(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);
  if (urlCoords) {
    return `${urlCoords[1]},${urlCoords[2]}`;
  }
  return null;
}

export function buildGoogleMapsEmbedUrl(mapQuery: string): string {
  const trimmed = mapQuery.trim() || '14.5121269,33.074144';
  const coords = extractCoordinatesFromMapInput(trimmed);
  const query = coords ?? trimmed;
  const zoom = coords ? 17 : 13;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
}

export function buildGoogleMapsDirectionsUrl(mapQuery: string): string {
  const trimmed = mapQuery.trim() || '14.5121269,33.074144';
  const coords = extractCoordinatesFromMapInput(trimmed);
  const destination = coords ?? trimmed;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function formatIcsUtcDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = padTwoDigits(date.getUTCMonth() + 1);
  const day = padTwoDigits(date.getUTCDate());
  const hours = padTwoDigits(date.getUTCHours());
  const minutes = padTwoDigits(date.getUTCMinutes());
  const seconds = padTwoDigits(date.getUTCSeconds());
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildGoogleCalendarUrl(
  config: Pick<
    InvitationConfig,
    | 'occasionTitle'
    | 'brideShortName'
    | 'groomShortName'
    | 'ceremonyHeading'
    | 'eventDateISO'
    | 'eventDurationHours'
    | 'venueName'
  >,
): string {
  const startDate = new Date(config.eventDateISO);
  const safeStart = Number.isNaN(startDate.getTime()) ? new Date() : startDate;
  const durationHours =
    config.eventDurationHours && config.eventDurationHours > 0
      ? config.eventDurationHours
      : 3;
  const endDate = new Date(safeStart.getTime() + durationHours * MS_PER_HOUR);

  const title = `${config.occasionTitle} ${config.brideShortName} و ${config.groomShortName}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${formatIcsUtcDate(safeStart)}/${formatIcsUtcDate(endDate)}`,
    details: `${config.ceremonyHeading} - ${title}`,
    location: config.venueName,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateIcsContent(
  config: Pick<
    InvitationConfig,
    | 'occasionTitle'
    | 'brideShortName'
    | 'groomShortName'
    | 'eventDateISO'
    | 'eventDurationHours'
    | 'venueName'
    | 'invitationMessage'
    | 'googleMapsUrl'
  >,
): string {
  const startDate = new Date(config.eventDateISO);
  const safeStart = Number.isNaN(startDate.getTime()) ? new Date() : startDate;
  const durationHours =
    config.eventDurationHours && config.eventDurationHours > 0
      ? config.eventDurationHours
      : 3;
  const endDate = new Date(safeStart.getTime() + durationHours * MS_PER_HOUR);

  const summary = `${config.occasionTitle} ${config.brideShortName} و ${config.groomShortName}`;
  const description = `${config.invitationMessage}\nالموقع: ${config.googleMapsUrl}`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Luxury Arabic Digital Invitation//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:invitation-${safeStart.getTime()}@wedding-invite`,
    `DTSTAMP:${formatIcsUtcDate(safeStart)}`,
    `DTSTART:${formatIcsUtcDate(safeStart)}`,
    `DTEND:${formatIcsUtcDate(endDate)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(config.venueName)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function formatGuestCountArabic(count: number): string {
  if (count <= 1) return 'ضيف واحد';
  if (count === 2) return 'ضيفان';
  return `${count} ضيوف`;
}

export function formatWishesCountArabic(count: number): string {
  if (count === 1) return 'تهنئة واحدة';
  if (count === 2) return 'تهنئتان';
  if (count >= 3 && count <= 10) return `${count} تهانٍ`;
  return `${count} تهنئة`;
}

export function formatWishTimestamp(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const rawHours = date.getHours();
  const period = rawHours >= 12 ? 'م' : 'ص';
  const hours12 = rawHours % 12 || 12;
  const mins = padTwoDigits(date.getMinutes());
  const secs = padTwoDigits(date.getSeconds());
  return `${y}/${m}/${d}، ${hours12}:${mins}:${secs} ${period}`;
}
