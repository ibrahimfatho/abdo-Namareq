export interface InvitationTheme {
  background: string;
  primaryNavy: string;
  primaryText: string;
  champagneGold: string;
  softGold: string;
  hydrangeaBlue: string;
}

export interface InvitationConfig {
  // Header & Occasion
  coverEyebrow: string;
  occasionTitle: string;
  ceremonyHeading: string;
  receptionLead: string;
  openingVerse: string;
  openingVerseRef?: string;

  // Names & Families
  mainNames: string;
  brideShortName: string;
  groomShortName: string;
  brideFullName: string;
  brideSubtitle: string;
  groomFullName: string;
  groomSubtitle: string;
  familyOneLabel: string;
  familyOneName: string;
  familyTwoLabel: string;
  familyTwoName: string;

  // Editorial Copy
  heroHeadline: string;
  subtitle: string;
  invitationMessage: string;
  coverFooterNote: string;

  // Date, Time & Venue
  eventDateISO: string;
  eventDurationHours?: number;
  displayDate: string;
  eventTime: string;
  venueName: string;
  venueAddress?: string;
  mapQuery: string;
  googleMapsUrl: string;
  whatsappNumber: string;

  // Media & Notes
  bridePhotoUrl: string;
  groomPhotoUrl: string;
  couplePhotoUrl: string;
  specialNotes: string | string[];
  audioUrl: string;
  theme: InvitationTheme;
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isValid: boolean;
}

export interface CalendarMonthGrid {
  monthNameArabic: string;
  year: number;
  eventDay: number;
  weekdayLabels: string[];
  cells: Array<number | null>;
}

export type AttendanceStatus = 'attending' | 'declining';

export interface RsvpSubmission {
  guestName: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
  submittedAt: string;
}

export interface RsvpValidationResult {
  valid: boolean;
  error?: string;
  normalizedCount: number;
  trimmedName: string;
  trimmedMessage: string;
}

export interface GuestWish {
  id: string;
  author: string;
  message: string;
  createdAtLabel: string;
}
