import { CALENDAR_CONFIG } from "@/config/calendar";

export interface ChicagoTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  formattedClock: string;
  formattedDate: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export type SimulatedDayMode = number | "all" | "before" | null;

export interface CalendarUnlockState {
  phase: "before" | "active" | "after";
  maxUnlockedDay: number;
  todayDay: number | null;
  nextUnlockDay: number | null;
  countdown: CountdownParts | null;
  chicagoClock: string;
  chicagoDateLabel: string;
}

const MONTH_NAMES_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function getFormatter(timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function getChicagoParts(
  nowMs: number,
  timeZone: string = CALENDAR_CONFIG.timeZone
): ChicagoTimeParts {
  const formatter = getFormatter(timeZone);
  const parts = formatter.formatToParts(new Date(nowMs));
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = Number.parseInt(part.value, 10);
    }
  }

  const year = map.year ?? 2026;
  const month = map.month ?? 1;
  const day = map.day ?? 1;
  const hour = (map.hour ?? 0) % 24;
  const minute = map.minute ?? 0;
  const second = map.second ?? 0;

  const monthName = MONTH_NAMES_ES[month - 1] ?? "";
  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
    formattedClock: `${pad2(hour)}:${pad2(minute)}:${pad2(second)}`,
    formattedDate: `${day} de ${monthName} de ${year}`,
  };
}

/**
 * Returns the offset in ms between UTC and `timeZone` at `dateUtcMs`
 * such that: wallTimeMs = dateUtcMs + offsetMs.
 */
export function getTimeZoneOffsetMs(
  dateUtcMs: number,
  timeZone: string = CALENDAR_CONFIG.timeZone
): number {
  const parts = getChicagoParts(dateUtcMs, timeZone);
  const asUtcMs = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
  // Truncate sub-second portion of dateUtcMs so comparison is clean
  const roundedUtcMs = Math.floor(dateUtcMs / 1000) * 1000;
  return asUtcMs - roundedUtcMs;
}

/**
 * Converts a wall-clock date/time in `timeZone` (default America/Chicago)
 * into the exact UTC timestamp in milliseconds, respecting CST/CDT transitions.
 */
export function chicagoWallTimeToUtcMs(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
  timeZone: string = CALENDAR_CONFIG.timeZone
): number {
  const targetWallMs = Date.UTC(year, month - 1, day, hour, minute, second);
  // Two-pass refinement handles DST boundaries accurately
  const guessOffset = getTimeZoneOffsetMs(targetWallMs, timeZone);
  const firstGuessUtc = targetWallMs - guessOffset;
  const refinedOffset = getTimeZoneOffsetMs(firstGuessUtc, timeZone);
  return targetWallMs - refinedOffset;
}

function diffToCountdown(diffMs: number): CountdownParts {
  const safeSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const days = Math.floor(safeSeconds / 86400);
  const hours = Math.floor((safeSeconds % 86400) / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function getCalendarUnlockState(
  nowMs: number,
  simulatedDay: SimulatedDayMode = null
): CalendarUnlockState {
  const parts = getChicagoParts(nowMs);
  const { targetYear, targetMonth, totalDays } = CALENDAR_CONFIG;

  if (simulatedDay === "all") {
    return {
      phase: "after",
      maxUnlockedDay: totalDays,
      todayDay: null,
      nextUnlockDay: null,
      countdown: null,
      chicagoClock: parts.formattedClock,
      chicagoDateLabel: "Vista previa · Todos los sobres",
    };
  }

  if (simulatedDay === "before") {
    const startUtc = chicagoWallTimeToUtcMs(targetYear, targetMonth, 1, 0, 0, 0);
    const diffMs = startUtc > nowMs ? startUtc - nowMs : 3 * 86400 * 1000 + 5 * 3600 * 1000;
    return {
      phase: "before",
      maxUnlockedDay: 0,
      todayDay: null,
      nextUnlockDay: 1,
      countdown: diffToCountdown(diffMs),
      chicagoClock: parts.formattedClock,
      chicagoDateLabel: "Vista previa · Antes del 1 de diciembre",
    };
  }

  if (typeof simulatedDay === "number" && simulatedDay >= 1 && simulatedDay <= totalDays) {
    const simulatedNowMs = chicagoWallTimeToUtcMs(
      targetYear,
      targetMonth,
      simulatedDay,
      parts.hour,
      parts.minute,
      parts.second
    );
    const nextDay = simulatedDay < totalDays ? simulatedDay + 1 : null;
    const nextUnlockUtc = nextDay
      ? chicagoWallTimeToUtcMs(targetYear, targetMonth, nextDay, 0, 0, 0)
      : null;

    return {
      phase: "active",
      maxUnlockedDay: simulatedDay,
      todayDay: simulatedDay,
      nextUnlockDay: nextDay,
      countdown: nextUnlockUtc ? diffToCountdown(nextUnlockUtc - simulatedNowMs) : null,
      chicagoClock: parts.formattedClock,
      chicagoDateLabel: `Vista previa · ${simulatedDay} de diciembre de ${targetYear}`,
    };
  }

  const startOfAdventUtc = chicagoWallTimeToUtcMs(targetYear, targetMonth, 1, 0, 0, 0);

  // Before Dec 1 of targetYear in Chicago
  if (
    parts.year < targetYear ||
    (parts.year === targetYear && parts.month < targetMonth)
  ) {
    return {
      phase: "before",
      maxUnlockedDay: 0,
      todayDay: null,
      nextUnlockDay: 1,
      countdown: diffToCountdown(startOfAdventUtc - nowMs),
      chicagoClock: parts.formattedClock,
      chicagoDateLabel: parts.formattedDate,
    };
  }

  // After targetYear or after December 24 in Chicago
  if (
    parts.year > targetYear ||
    (parts.year === targetYear && parts.month === targetMonth && parts.day > totalDays)
  ) {
    return {
      phase: "after",
      maxUnlockedDay: totalDays,
      todayDay: null,
      nextUnlockDay: null,
      countdown: null,
      chicagoClock: parts.formattedClock,
      chicagoDateLabel: parts.formattedDate,
    };
  }

  // Active window: Dec 1..24 in Chicago
  const currentDay = Math.min(Math.max(parts.day, 1), totalDays);
  const nextUnlockDay = currentDay < totalDays ? currentDay + 1 : null;
  const nextUnlockUtc = nextUnlockDay
    ? chicagoWallTimeToUtcMs(targetYear, targetMonth, nextUnlockDay, 0, 0, 0)
    : null;

  return {
    phase: "active",
    maxUnlockedDay: currentDay,
    todayDay: currentDay,
    nextUnlockDay,
    countdown: nextUnlockUtc ? diffToCountdown(nextUnlockUtc - nowMs) : null,
    chicagoClock: parts.formattedClock,
    chicagoDateLabel: parts.formattedDate,
  };
}
