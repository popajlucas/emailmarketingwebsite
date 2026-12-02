import { bookingConfig } from "./config";
import { zoneParts, zonedTimeToUtc } from "./time";

export type AppointmentSlot = {
  id: string;
  start: Date;
};

const weekdayNumber: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

function londonSlots(year: number, month: number, day: number): AppointmentSlot[] {
  const noon = zonedTimeToUtc(year, month, day, 12, 0, bookingConfig.hostTimeZone);
  const weekday = weekdayNumber[zoneParts(noon, bookingConfig.hostTimeZone).weekday] ?? 0;
  if (!new Set<number>(bookingConfig.weekdays).has(weekday)) return [];
  return bookingConfig.slotTimes.map((time) => {
    const [hour, minute] = time.split(":").map(Number);
    const start = zonedTimeToUtc(year, month, day, hour, minute, bookingConfig.hostTimeZone);
    return { id: start.toISOString(), start };
  });
}

export function slotsOnDisplayDate(
  year: number,
  month: number,
  day: number,
  displayTimeZone: string,
  now = new Date(),
): AppointmentSlot[] {
  const anchor = zonedTimeToUtc(year, month, day, 12, 0, displayTimeZone);
  const horizon = now.getTime() + bookingConfig.horizonDays * 24 * 60 * 60 * 1000;
  const seen = new Map<string, AppointmentSlot>();
  for (let offset = -1; offset <= 1; offset += 1) {
    const probe = new Date(anchor.getTime() + offset * 24 * 60 * 60 * 1000);
    const london = zoneParts(probe, bookingConfig.hostTimeZone);
    for (const slot of londonSlots(london.year, london.month, london.day)) {
      if (slot.start.getTime() <= now.getTime() || slot.start.getTime() > horizon) continue;
      const shown = zoneParts(slot.start, displayTimeZone);
      if (shown.year === year && shown.month === month && shown.day === day) seen.set(slot.id, slot);
    }
  }
  return [...seen.values()].sort((a, b) => a.start.getTime() - b.start.getTime());
}

export function civilToday(timeZone: string, now = new Date()) {
  const parts = zoneParts(now, timeZone);
  return { year: parts.year, month: parts.month, day: parts.day };
}

export function civilValue(year: number, month: number, day: number) {
  return year * 10000 + month * 100 + day;
}

export function isBeforeToday(year: number, month: number, day: number, timeZone: string, now = new Date()) {
  const today = civilToday(timeZone, now);
  return civilValue(year, month, day) < civilValue(today.year, today.month, today.day);
}
