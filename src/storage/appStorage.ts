import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { AppDatabaseShape } from "../types/models";

const defaultState: AppDatabaseShape = {
  activeCycle: null,
  dayEntries: [],
  tasks: [],
  archives: [],
  settings: {
    dailyReminderEnabled: false,
    dailyReminderTime: "09:00",
    showDailyQuote: true,
    theme: "light",
  },
};

export async function loadDB(): Promise<AppDatabaseShape> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.DB);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

export async function saveDB(db: AppDatabaseShape): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.DB, JSON.stringify(db));
}
