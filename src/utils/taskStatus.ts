import { isBefore, getTodayLocalDate } from "../lib/dates";
import { Task } from "../types/models";

export type TaskVisualStatus = "completed" | "overdue" | "active";

export function getTaskVisualStatus(task: Task): TaskVisualStatus {
  if (task.isCompleted) return "completed";
  if (isBefore(task.deadlineDate, getTodayLocalDate())) return "overdue";
  return "active";
}
