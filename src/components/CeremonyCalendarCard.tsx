import { useEffect, useState } from 'react';
import type { InvitationConfig } from '../types/invitation';
import {
  buildCalendarMonthGrid,
  calculateCountdown,
  extractEventDateParts,
  padTwoDigits,
} from '../utils/invitation';
import { HydrangeaCluster } from './BotanicalDecor';

interface CeremonyCalendarCardProps {
  config: InvitationConfig;
}

export function CeremonyCalendarCard({ config }: CeremonyCalendarCardProps) {
  const [countdown, setCountdown] = useState(() =>
    calculateCountdown(config.eventDateISO),
  );

  useEffect(() => {
    setCountdown(calculateCountdown(config.eventDateISO));
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown(config.eventDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.eventDateISO]);

  const dateParts = extractEventDateParts(config.eventDateISO);
  const calendarGrid = buildCalendarMonthGrid(config.eventDateISO);

  return (
    <section aria-label="موعد المراسم والتقويم" className="relative px-4 py-3.5">
      <div className="royal-navy-surface relative overflow-visible rounded-[26px] px-5 pt-10 pb-9 text-center text-white">
        {/* Subtle Inner Gilded Stationery Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E5D3B3]/18"
        />

        {/* Corner Hydrangeas — positioned cleanly around the calendar edges without touching date text */}
        <HydrangeaCluster className="absolute -right-7 top-[38%] z-20 h-22 w-22 -rotate-6" />
        <HydrangeaCluster
          className="absolute -left-6 bottom-4 z-20 h-22 w-22 rotate-12"
          flip
        />

        {/* Heading, Reception Lead & Weekday */}
        <div className="relative z-10">
          <h2 className="font-display-arabic text-[1.95rem] font-bold leading-snug text-white text-balance">
            {config.ceremonyHeading}
          </h2>
          <p className="mt-2.5 text-[13px] font-medium tracking-wide text-white/85">
            {config.receptionLead}
          </p>

          {/* Weekday directly beneath reception lead, flanked by fine gold hairlines (no time) */}
          <div className="mx-auto mt-2 flex max-w-[220px] items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-l from-[#E5D3B3]/55 to-transparent"
            />
            <p className="font-display-arabic text-2xl font-bold leading-tight text-[#E5D3B3]">
              {dateParts.weekdayArabic}
            </p>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-[#E5D3B3]/55 to-transparent"
            />
          </div>

          {/* Simple, Clean Date Display */}
          <div
            className="mx-auto mt-4 flex items-baseline justify-center gap-2.5"
            aria-label="تاريخ المناسبة"
          >
            <span
              dir="ltr"
              className="font-numerals text-2xl font-bold leading-none text-white"
            >
              {padTwoDigits(dateParts.day)}
            </span>
            <span className="text-xl font-bold text-[#E5D3B3]">
              {dateParts.monthArabic}
            </span>
            <span
              dir="ltr"
              className="font-numerals text-2xl font-bold leading-none text-white"
            >
              {dateParts.year}
            </span>
          </div>

          {/* Live Architectural 4-Column Countdown Readout */}
          {countdown.isValid ? (
            <div className="mx-auto mt-6 max-w-[310px]" data-testid="countdown-readout">
              <p className="text-[11px] font-medium tracking-wide text-[#E5D3B3]/80">
                العد التنازلي
              </p>
              {countdown.isPast ? (
                <p className="mt-2 text-sm font-medium text-[#E5D3B3]">
                  حان موعد المناسبة — نتشرف بحضوركم
                </p>
              ) : (
                <div className="mt-2.5 grid grid-cols-4 divide-x divide-x-reverse divide-[#E5D3B3]/20 border-y border-[#E5D3B3]/18 py-3">
                  <div className="px-1">
                    <p dir="ltr" className="font-numerals text-lg font-bold leading-none text-white">
                      {countdown.days}
                    </p>
                    <p className="mt-1.5 text-[11px] text-white/70">يوم</p>
                  </div>
                  <div className="px-1">
                    <p dir="ltr" className="font-numerals text-lg font-bold leading-none text-white">
                      {padTwoDigits(countdown.hours)}
                    </p>
                    <p className="mt-1.5 text-[11px] text-white/70">ساعة</p>
                  </div>
                  <div className="px-1">
                    <p dir="ltr" className="font-numerals text-lg font-bold leading-none text-white">
                      {padTwoDigits(countdown.minutes)}
                    </p>
                    <p className="mt-1.5 text-[11px] text-white/70">دقيقة</p>
                  </div>
                  <div className="px-1">
                    <p dir="ltr" className="font-numerals text-lg font-bold leading-none text-[#E5D3B3]">
                      {padTwoDigits(countdown.seconds)}
                    </p>
                    <p className="mt-1.5 text-[11px] text-white/70">ثانية</p>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Embedded Crisp White Monthly Calendar Card with Heart Highlight */}
        <div
          data-testid="monthly-calendar"
          className="relative z-10 mt-6 rounded-[20px] border border-[#E5D3B3]/35 bg-white px-4 py-5 text-[#062853] shadow-[0_12px_28px_-10px_rgba(2,14,34,0.45)]"
        >
          <div className="flex items-center justify-center gap-2 border-b border-[#EFEAE1] pb-3">
            <span className="text-[15px] font-bold text-[#062853]">
              {calendarGrid.monthNameArabic}
            </span>
            <span aria-hidden="true" className="text-[#C5A059]">
              ·
            </span>
            <span
              dir="ltr"
              className="font-numerals text-sm font-semibold tracking-wider text-[#64748B]"
            >
              {calendarGrid.year}
            </span>
          </div>

          {/* Weekday Labels */}
          <div className="mt-3.5 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#7A8699]">
            {calendarGrid.weekdayLabels.map((label) => (
              <span key={label} className="py-1">
                {label}
              </span>
            ))}
          </div>

          {/* Month Days Grid */}
          <div className="mt-1.5 grid grid-cols-7 gap-y-2 gap-x-1 text-center text-xs">
            {calendarGrid.cells.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} className="h-8" />;
              }

              const isEventDay = day === calendarGrid.eventDay;

              if (isEventDay) {
                return (
                  <span
                    key={day}
                    data-testid="calendar-event-day"
                    aria-label={`${day} ${calendarGrid.monthNameArabic} ${calendarGrid.year}`}
                    className="relative mx-auto flex h-8 w-8 items-center justify-center font-bold text-white"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 32 30"
                      className="absolute inset-0 h-full w-full text-[#062853] drop-shadow-[0_3px_6px_rgba(6,40,83,0.3)]"
                    >
                      <path
                        d="M16 28.2C16 28.2 2.5 19.8 2.5 10.6C2.5 5.8 6.1 2.2 10.6 2.2C13.3 2.2 15.1 3.7 16 5.5C16.9 3.7 18.7 2.2 21.4 2.2C25.9 2.2 29.5 5.8 29.5 10.6C29.5 19.8 16 28.2 16 28.2Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="font-numerals relative z-10 -mt-0.5 text-[12px] font-bold">
                      {day}
                    </span>
                  </span>
                );
              }

              return (
                <span
                  key={day}
                  className="font-numerals mx-auto flex h-8 w-8 items-center justify-center text-[13px] font-medium text-[#334155]"
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
