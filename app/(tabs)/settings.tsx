import { useCallback, useState } from "react";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { Alert, StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SecondaryButton } from "../../src/components/SecondaryButton";
import { Colors } from "../../src/constants/colors";
import { getAppState, startCycle, updateSettings } from "../../src/storage/repository";
import { AppSettings } from "../../src/types/models";
import { AppHeader } from "../../src/components/AppHeader";
import { ToggleRow } from "../../src/components/ToggleRow";
import { TextField } from "../../src/components/TextField";
import { SectionCard } from "../../src/components/SectionCard";
import { LoadingState } from "../../src/components/LoadingState";

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [cycleStart, setCycleStart] = useState<string>("");
  const [cycleEnd, setCycleEnd] = useState<string>("");

  const load = useCallback(async () => {
    const db = await getAppState();
    setSettings(db.settings);
    setCycleStart(db.activeCycle?.startDate ?? "—");
    setCycleEnd(db.activeCycle?.endDate ?? "—");
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  if (!settings) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  const save = async (next: AppSettings) => {
    setSettings(next);
    await updateSettings(next);
  };

  const handleResetCycle = () => {
    Alert.alert(
      "Скинути цикл",
      "Поточний цикл буде перенесений в архів, а новий почнеться сьогодні.",
      [
        { text: "Скасувати", style: "cancel" },
        {
          text: "Скинути",
          style: "destructive",
          onPress: async () => {
            await startCycle();
            await load();
          },
        },
      ]
    );
  };

  return (
    <Screen>
      <AppHeader title="Налаштування" />

      <ToggleRow
        label="Щоденні нагадування"
        description="Одне м’яке нагадування, щоб не забути про день."
        value={settings.dailyReminderEnabled}
        onValueChange={(value) => save({ ...settings, dailyReminderEnabled: value })}
      />

      <TextField
        label="Час нагадування"
        value={settings.dailyReminderTime}
        onChangeText={(value) => save({ ...settings, dailyReminderTime: value })}
        placeholder="09:00"
        helperText="Формат: HH:mm"
      />

      <ToggleRow
        label="Показувати фразу дня"
        description="На головному екрані та всередині дня."
        value={settings.showDailyQuote}
        onValueChange={(value) => save({ ...settings, showDailyQuote: value })}
      />

      <SectionCard>
        <Text style={styles.sectionTitle}>Поточний цикл</Text>
        <Text style={styles.meta}>Старт: {cycleStart}</Text>
        <Text style={styles.meta}>Завершення: {cycleEnd}</Text>
      </SectionCard>

      <View style={styles.actions}>
        <PrimaryButton title="Скинути цикл" onPress={handleResetCycle} />
        <SecondaryButton title="Архів циклів" onPress={() => router.push("/archive")} />
      </View>

      <Text style={styles.infoText}>Усі дані зберігаються локально на пристрої</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  meta: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  actions: {
    gap: 12,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
    color: Colors.textTertiary,
  },
});





