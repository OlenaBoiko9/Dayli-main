import { DayEntry, Cycle } from "../types/models";
import { addDays, getTodayLocalDate } from "./dates";
import { getQuoteForDate } from "./quotes";

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createNewCycle(startDate = getTodayLocalDate()): {
  cycle: Cycle;
  entries: DayEntry[];
} {
  const cycleId = makeId("cycle");

  const cycle: Cycle = {
    id: cycleId,
    startDate,
    endDate: addDays(startDate, 30),
    isActive: true,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };

  const entries: DayEntry[] = Array.from({ length: 30 }, (_, index) => {
    const date = addDays(startDate, index);
    const dayNumber = index + 1;

    return {
      id: makeId("entry"),
      cycleId,
      dayNumber,
      date,
      note: "",
      quote: getQuoteForDate(date),
      isUnlocked: true,
      isCompleted: false,
      updatedAt: new Date().toISOString(),
    };
  });

  return { cycle, entries };
}

export function getCurrentDayNumber(startDate: string, today = getTodayLocalDate()): number {
  const start = new Date(`${startDate}T00:00:00`).getTime();
  const current = new Date(`${today}T00:00:00`).getTime();
  const diff = Math.floor((current - start) / (1000 * 60 * 60 * 24)) + 1;

  if (diff < 1) return 1;
  if (diff > 30) return 30;
  return diff;
}

export function unlockEntriesForToday(entries: DayEntry[]): DayEntry[] {
  return entries.map((entry) => ({
    ...entry,
    isUnlocked: true,
  }));
}