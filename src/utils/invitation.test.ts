import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCalendarMonthGrid,
  buildGoogleCalendarUrl,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
  calculateCountdown,
  extractEventDateParts,
  extractYouTubeVideoId,
  formatGuestCountArabic,
  formatWishesCountArabic,
  generateIcsContent,
  getAudioSourceType,
  hasAudioTrack,
  normalizeSpecialNotes,
  padTwoDigits,
  parseMainNames,
  validateRsvpForm,
} from './invitation';

test('calculateCountdown breaks down future timestamps accurately', () => {
  const now = Date.parse('2026-12-06T07:30:15Z');
  const target = '2026-12-11T09:00:00Z';
  const result = calculateCountdown(target, now);

  assert.equal(result.isValid, true);
  assert.equal(result.isPast, false);
  assert.equal(result.days, 5);
  assert.equal(result.hours, 1);
  assert.equal(result.minutes, 29);
  assert.equal(result.seconds, 45);
});

test('calculateCountdown handles past dates and invalid ISO strings gracefully', () => {
  const pastResult = calculateCountdown(
    '2026-11-01T09:00:00Z',
    Date.parse('2026-11-29T10:00:00Z'),
  );
  assert.equal(pastResult.isValid, true);
  assert.equal(pastResult.isPast, true);
  assert.equal(pastResult.days, 0);

  const invalidResult = calculateCountdown('not-a-date');
  assert.equal(invalidResult.isValid, false);
  assert.equal(invalidResult.days, 0);
});

test('buildCalendarMonthGrid highlights Dec 11, 2026 accurately in Monday-first grid', () => {
  const grid = buildCalendarMonthGrid('2026-12-11T09:00:00');
  assert.equal(grid.monthNameArabic, 'ديسمبر');
  assert.equal(grid.year, 2026);
  assert.equal(grid.eventDay, 11);
  assert.equal(grid.weekdayLabels.length, 7);
  assert.equal(grid.cells[0], null);
  assert.equal(grid.cells[1], 1);
  assert.equal(grid.cells[11], 11);
  assert.equal(grid.cells[31], 31);
  assert.equal(grid.cells.length % 7, 0);
});

test('extractEventDateParts extracts Arabic weekday, month, day, and time', () => {
  const parts = extractEventDateParts('2026-12-11T09:00:00');
  assert.equal(parts.isValid, true);
  assert.equal(parts.weekdayArabic, 'الجمعة');
  assert.equal(parts.day, 11);
  assert.equal(parts.monthArabic, 'ديسمبر');
  assert.equal(parts.year, 2026);
  assert.equal(parts.time24, '09:00');
});

test('parseMainNames splits Arabic couples cleanly', () => {
  const couple = parseMainNames('شهد & عصمت');
  assert.equal(couple.primary, 'شهد');
  assert.equal(couple.secondary, 'عصمت');
  assert.equal(couple.connector, '&');
});

test('validateRsvpForm validates required name and wish message', () => {
  const emptyCheck = validateRsvpForm({
    guestName: '   ',
    attendance: 'attending',
    guestCount: 1,
    message: 'مبروك',
    requireMessage: true,
  });
  assert.equal(emptyCheck.valid, false);

  const validCheck = validateRsvpForm({
    guestName: ' وعد ',
    attendance: 'attending',
    guestCount: 2,
    message: ' الف مبروك ',
    requireMessage: true,
  });
  assert.equal(validCheck.valid, true);
  assert.equal(validCheck.trimmedName, 'وعد');
  assert.equal(validCheck.trimmedMessage, 'الف مبروك');
});

test('URL builders generate valid Maps, Calendar, and WhatsApp URLs', () => {
  const embed = buildGoogleMapsEmbedUrl('New Halfa, Sudan');
  assert.ok(embed.includes('maps.google.com/maps?q=New%20Halfa%2C%20Sudan'));
  assert.ok(embed.includes('z=13'));
  assert.ok(embed.includes('output=embed'));

  const houseEmbed = buildGoogleMapsEmbedUrl('14.5121269,33.074144');
  assert.ok(houseEmbed.includes('q=14.5121269%2C33.074144'));
  assert.ok(houseEmbed.includes('z=17'));

  const dir = buildGoogleMapsDirectionsUrl('14.5121269,33.074144');
  assert.ok(
    dir.includes('google.com/maps/dir/?api=1&destination=14.5121269%2C33.074144'),
  );

  const waUrl = buildWhatsAppUrl(
    {
      whatsappNumber: '+966 50-123-4567',
      occasionTitle: 'عقد قرآن',
      mainNames: 'شهد & عصمت',
      displayDate: '١١ ديسمبر ٢٠٢٦',
    },
    {
      guestName: 'وعد',
      attendance: 'attending',
      guestCount: 1,
      message: 'مبروك',
    },
  );
  assert.ok(waUrl.startsWith('https://wa.me/966501234567?text='));

  const gcalUrl = buildGoogleCalendarUrl({
    occasionTitle: 'عقد قرآن',
    brideShortName: 'شهد',
    groomShortName: 'عصمت',
    ceremonyHeading: 'ستقام مراسم عقد القران',
    eventDateISO: '2026-12-11T09:00:00Z',
    eventDurationHours: 3,
    venueName: 'حلفا الجديدة. ارقين . قرية ٥',
  });
  assert.ok(gcalUrl.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(gcalUrl.includes('20261211T090000Z'));
});

test('generateIcsContent produces valid RFC 5545 calendar invite', () => {
  const ics = generateIcsContent({
    occasionTitle: 'عقد قرآن',
    brideShortName: 'شهد',
    groomShortName: 'عصمت',
    eventDateISO: '2026-12-11T09:00:00Z',
    eventDurationHours: 3,
    venueName: 'حلفا الجديدة. ارقين . قرية ٥',
    invitationMessage: 'يسعدنا حضوركم',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=New+Halfa,+Sudan',
  });

  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('DTSTART:20261211T090000Z'));
  assert.ok(ics.includes('DTEND:20261211T120000Z'));
  assert.ok(ics.includes('END:VCALENDAR'));
});

test('helper utilities handle notes, audio URLs, padding, and Arabic plurals', () => {
  assert.deepEqual(normalizeSpecialNotes('جنة الأطفال منازلهم / يُمنع التصوير'), [
    'جنة الأطفال منازلهم',
    'يُمنع التصوير',
  ]);
  assert.equal(hasAudioTrack(''), false);
  assert.equal(hasAudioTrack('https://example.com/music.mp3'), true);
  assert.equal(hasAudioTrack('data:audio/mpeg;base64,AAA='), true);
  assert.equal(padTwoDigits(9), '09');
  assert.equal(formatGuestCountArabic(2), 'ضيفان');
  assert.equal(formatWishesCountArabic(6), '6 تهانٍ');
});

test('extractYouTubeVideoId and getAudioSourceType parse YouTube, MP3, and synth modes', () => {
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=TNw62PGDwwE'),
    'TNw62PGDwwE',
  );
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/TNw62PGDwwE?si=abc123'),
    'TNw62PGDwwE',
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/embed/TNw62PGDwwE?autoplay=1'),
    'TNw62PGDwwE',
  );
  assert.equal(extractYouTubeVideoId('TNw62PGDwwE'), 'TNw62PGDwwE');
  assert.equal(extractYouTubeVideoId('https://example.com/wedding.mp3'), null);

  assert.equal(
    getAudioSourceType('https://www.youtube.com/watch?v=TNw62PGDwwE'),
    'youtube',
  );
  assert.equal(
    getAudioSourceType('https://example.com/wedding.mp3'),
    'audio',
  );
  assert.equal(
    getAudioSourceType('data:audio/mp3;base64,SUQz'),
    'audio',
  );
  assert.equal(getAudioSourceType(''), 'synth');
});
