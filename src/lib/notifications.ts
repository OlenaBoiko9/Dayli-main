// import * as Notifications from "expo-notifications";
// import * as Device from "expo-device";
// import { Platform } from "react-native";

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowBanner: true,
//     shouldShowList: true,
//     shouldPlaySound: false,
//     shouldSetBadge: false,
//   }),
// });

// function parseTime(time: string): { hour: number; minute: number } {
//   const [hourRaw, minuteRaw] = time.split(":");
//   const hour = Number(hourRaw);
//   const minute = Number(minuteRaw);
//   if (Number.isNaN(hour) || Number.isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
//     return { hour: 9, minute: 0 };
//   }
//   return { hour, minute };
// }

// export async function requestNotificationPermissions(): Promise<boolean> {
//   if (!Device.isDevice) return false;
//   const current = await Notifications.getPermissionsAsync();
//   let status = current.status;
//   if (status !== "granted") {
//     const requested = await Notifications.requestPermissionsAsync();
//     status = requested.status;
//   }
//   if (Platform.OS === "android") {
//     await Notifications.setNotificationChannelAsync("default", { name: "default", importance: Notifications.AndroidImportance.DEFAULT });
//   }
//   return status === "granted";
// }

// export async function scheduleDailyReminder(time: string): Promise<string | null> {
//   const granted = await requestNotificationPermissions();
//   if (!granted) return null;
//   const { hour, minute } = parseTime(time);
//   await cancelDailyReminder();
//   const id = await Notifications.scheduleNotificationAsync({
//     content: { title: "Dayli", body: "Час відкрити свій день і зробити короткий запис." },
//     trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },
//   });
//   return id;
// }

// export async function cancelDailyReminder(): Promise<void> {
//   const all = await Notifications.getAllScheduledNotificationsAsync();
//   const daily = all.filter((item) => item.content.title === "Dayli" && item.content.body === "Час відкрити свій день і зробити короткий запис.");
//   await Promise.all(daily.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
// }

// export async function scheduleTaskReminder(params: { taskId: string; title: string; deadlineDate: string; deadlineTime?: string | null; }): Promise<string | null> {
//   const granted = await requestNotificationPermissions();
//   if (!granted) return null;
//   const time = params.deadlineTime?.trim() ? params.deadlineTime : "09:00";
//   const { hour, minute } = parseTime(time);
//   const triggerDate = new Date(`${params.deadlineDate}T00:00:00`);
//   triggerDate.setHours(hour, minute, 0, 0);
//   if (Number.isNaN(triggerDate.getTime())) return null;
//   if (triggerDate.getTime() <= Date.now()) return null;
//   const id = await Notifications.scheduleNotificationAsync({
//     content: { title: "Dayli • Нагадування про задачу", body: params.title, data: { taskId: params.taskId } },
//     trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: triggerDate },
//   });
//   return id;
// }

// export async function cancelNotificationById(id?: string | null): Promise<void> {
//   if (!id) return;
//   try { await Notifications.cancelScheduledNotificationAsync(id); } catch {}
// }


export async function requestNotificationPermissions(): Promise<boolean> {
  return false;
}

export async function scheduleDailyReminder(_time: string): Promise<string | null> {
  return null;
}

export async function cancelDailyReminder(): Promise<void> {
  return;
}

export async function scheduleTaskReminder(_params: {
  taskId: string;
  title: string;
  deadlineDate: string;
  deadlineTime?: string | null;
}): Promise<string | null> {
  return null;
}

export async function cancelNotificationById(_id?: string | null): Promise<void> {
  return;
}