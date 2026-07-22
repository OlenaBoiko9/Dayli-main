export type Cycle = {
  id: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
  completedAt?: string | null;
};

export type DayEntry = {
  id: string;
  cycleId: string;
  dayNumber: number;
  date: string;
  note: string;
  quote: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  updatedAt: string;
};

export type Task = {
  id: string;
  cycleId: string;
  title: string;
  description: string;
  deadlineDate: string;
  deadlineTime?: string | null;
  isCompleted: boolean;
  notificationEnabled: boolean;
  notificationId?: string | null;
  createdAt: string;
  updatedAt?: string | null;
};

export type AppSettings = {
  dailyReminderEnabled: boolean;
  dailyReminderTime: string;
  showDailyQuote: boolean;
  theme?: "light" | "dark";
};

export type ArchiveCycle = {
  cycle: Cycle;
  entries: DayEntry[];
  tasks: Task[];
};

export type AppDatabaseShape = {
  activeCycle: Cycle | null;
  dayEntries: DayEntry[];
  tasks: Task[];
  archives: ArchiveCycle[];
  settings: AppSettings;
};
