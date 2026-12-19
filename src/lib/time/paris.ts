/** Date helpers pinned to Europe/Paris, where every TrainIT session happens. */

export const TIME_ZONE = "Europe/Paris";

function partsOf(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute") };
}

/** "2026-12-19" for the Paris calendar day of `date`. */
export function parisDay(date: Date): string {
  const { year, month, day } = partsOf(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** The instant of `hour:minute` Paris time on the Paris day `ymd`. */
export function parisTime(ymd: string, hour: number, minute = 0): Date {
  const [year, month, day] = ymd.split("-").map(Number);
  const guess = Date.UTC(year, month - 1, day, hour, minute);
  const seen = partsOf(new Date(guess));
  const seenUtc = Date.UTC(seen.year, seen.month - 1, seen.day, seen.hour, seen.minute);
  return new Date(guess - (seenUtc - guess));
}

/** Adds whole days to a Paris day string. */
export function addDays(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days, 12));
  return next.toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday, for a Paris day string. */
export function weekdayIndex(ymd: string): number {
  const [year, month, day] = ymd.split("-").map(Number);
  return (new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay() + 6) % 7;
}

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("fr-FR", { timeZone: TIME_ZONE, ...options });

/** "7h00", "18h30" */
export function formatHour(iso: string): string {
  const parts = fmt({ hour: "numeric", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(iso));
  const hour = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  return `${Number(hour)}h${minute}`;
}
/** "7:00", "18:30", as on the mockups. */
export function formatClock(iso: string): string {
  const { hour, minute } = partsOf(new Date(iso));
  return `${hour}:${String(minute).padStart(2, "0")}`;
}

/** Paris hour of an instant, with minutes as a fraction (18:30 = 18.5). */
export function parisHour(iso: string): number {
  const { hour, minute } = partsOf(new Date(iso));
  return hour + minute / 60;
}

export const formatDayShort = (ymd: string) => fmt({ weekday: "short", day: "numeric", month: "short" }).format(parisTime(ymd, 12));
export const formatWeekday = (ymd: string) => fmt({ weekday: "short" }).format(parisTime(ymd, 12)).replace(".", "");
export const formatDayNumber = (ymd: string) => fmt({ day: "numeric", month: "short" }).format(parisTime(ymd, 12)).replace(".", "");
export const formatLongDate = (iso: string) =>
  fmt({ weekday: "long", day: "numeric", month: "long" }).format(new Date(iso));

/** "Aujourd'hui", "Demain" or "sam. 20 déc." */
export function relativeDayLabel(ymd: string, today: string): string {
  if (ymd === today) return "Aujourd'hui";
  if (ymd === addDays(today, 1)) return "Demain";
  return formatDayShort(ymd).replace(/\./g, "");
}
