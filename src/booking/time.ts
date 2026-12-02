export type ZoneParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: string;
};

export function zoneParts(date: Date, timeZone: string): ZoneParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  });
  const values: Record<string, string> = {};
  for (const part of formatter.formatToParts(date)) values[part.type] = part.value;
  let hour = Number(values.hour);
  if (hour === 24) hour = 0;
  return {
    year: Number(values.year),
    month: Number(values.month) - 1,
    day: Number(values.day),
    hour,
    minute: Number(values.minute),
    weekday: values.weekday,
  };
}

export function zonedTimeToUtc(year: number, month: number, day: number, hour: number, minute: number, timeZone: string) {
  const guess = new Date(Date.UTC(year, month, day, hour, minute));
  const parts = zoneParts(guess, timeZone);
  const asUtc = Date.UTC(parts.year, parts.month, parts.day, parts.hour, parts.minute);
  const desired = Date.UTC(year, month, day, hour, minute);
  return new Date(guess.getTime() - (asUtc - desired));
}

export function formatWhen(date: Date, timeZone: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone }).format(date);
}

export function formatClock(date: Date, timeZone: string) {
  return formatWhen(date, timeZone, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
}

export function formatLongDate(date: Date, timeZone: string) {
  return formatWhen(date, timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function timeZoneLabel(timeZone: string, date = new Date()) {
  const city = timeZone.split("/").pop()?.replaceAll("_", " ") ?? timeZone;
  try {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "shortOffset" }).formatToParts(date);
    const offset = parts.find((part) => part.type === "timeZoneName")?.value;
    return offset ? `${city} · ${offset}` : city;
  } catch {
    return city;
  }
}
