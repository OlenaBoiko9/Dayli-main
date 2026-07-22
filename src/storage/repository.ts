import { loadDB, saveDB } from "./appStorage";
import { AppSettings, DayEntry, Task } from "../types/models";
import { createNewCycle, unlockEntriesForToday } from "../lib/cycle";
import { getTodayLocalDate, isAfter } from "../lib/dates";
import { cancelDailyReminder, cancelNotificationById, scheduleDailyReminder, scheduleTaskReminder } from "../lib/notifications";

export async function getAppState() {
  const db = await loadDB();
  if (db.activeCycle) {
    db.dayEntries = unlockEntriesForToday(db.dayEntries, db.activeCycle.startDate);
    await saveDB(db);
  }
  return db;
}

export async function startCycle() {
  const db = await loadDB();
  if (db.activeCycle) {
    db.archives.unshift({ cycle: { ...db.activeCycle, isActive: false, completedAt: new Date().toISOString() }, entries: db.dayEntries, tasks: db.tasks });
    await Promise.all(db.tasks.map((task) => cancelNotificationById(task.notificationId)));
  }
  const { cycle, entries } = createNewCycle();
  db.activeCycle = cycle;
  db.dayEntries = entries;
  db.tasks = [];
  await saveDB(db);
  return db;
}

export async function archiveAndClearCurrentCycle() {
  const db = await loadDB();
  if (db.activeCycle) {
    db.archives.unshift({ cycle: { ...db.activeCycle, isActive: false, completedAt: new Date().toISOString() }, entries: db.dayEntries, tasks: db.tasks });
    await Promise.all(db.tasks.map((task) => cancelNotificationById(task.notificationId)));
  }
  db.activeCycle = null;
  db.dayEntries = [];
  db.tasks = [];
  await saveDB(db);
  return db;
}

export async function saveDayNote(date: string, note: string) {
  const db = await loadDB();
  db.dayEntries = db.dayEntries.map((entry) => entry.date === date ? { ...entry, note, isCompleted: note.trim().length > 0, updatedAt: new Date().toISOString() } : entry);
  await saveDB(db);
  return db.dayEntries.find((entry) => entry.date === date) ?? null;
}

export async function saveTask(task: Task) {
  const db = await loadDB();
  const previous = db.tasks.find((item) => item.id === task.id);
  if (previous?.notificationId) {
    await cancelNotificationById(previous.notificationId);
  }
  let notificationId: string | null = null;
  if (task.notificationEnabled) {
    notificationId = await scheduleTaskReminder({ taskId: task.id, title: task.title, deadlineDate: task.deadlineDate, deadlineTime: task.deadlineTime });
  }
  const nextTask: Task = { ...task, notificationId, updatedAt: new Date().toISOString() };
  const exists = db.tasks.some((item) => item.id === task.id);
  if (exists) {
    db.tasks = db.tasks.map((item) => (item.id === task.id ? nextTask : item));
  } else {
    db.tasks.unshift(nextTask);
  }
  await saveDB(db);
  return nextTask;
}

export async function deleteTask(taskId: string) {
  const db = await loadDB();
  const task = db.tasks.find((item) => item.id === taskId);
  if (task?.notificationId) {
    await cancelNotificationById(task.notificationId);
  }
  db.tasks = db.tasks.filter((item) => item.id !== taskId);
  await saveDB(db);
}

export async function toggleTask(taskId: string) {
  const db = await loadDB();
  db.tasks = db.tasks.map((task) => task.id === taskId ? { ...task, isCompleted: !task.isCompleted, updatedAt: new Date().toISOString() } : task);
  await saveDB(db);
}

export async function updateSettings(settings: AppSettings) {
  const db = await loadDB();
  db.settings = settings;
  await saveDB(db);
  if (settings.dailyReminderEnabled) {
    await scheduleDailyReminder(settings.dailyReminderTime);
  } else {
    await cancelDailyReminder();
  }
  return settings;
}

export async function getCycleStatus() {
  const db = await loadDB();
  if (!db.activeCycle) return { isComplete: false };
  const today = getTodayLocalDate();
  return { isComplete: isAfter(today, db.activeCycle.endDate) };
}

export async function getDayByDate(date: string): Promise<DayEntry | null> {
  const db = await getAppState();
  return db.dayEntries.find((entry) => entry.date === date) ?? null;
}

export async function getTasksForDate(date: string): Promise<Task[]> {
  const db = await getAppState();
  return db.tasks.filter((task) => task.deadlineDate === date);
}

export async function getTaskById(taskId: string): Promise<Task | null> {
  const db = await getAppState();
  return db.tasks.find((task) => task.id === taskId) ?? null;
}

export async function getArchives() {
  const db = await loadDB();
  return db.archives;
}
