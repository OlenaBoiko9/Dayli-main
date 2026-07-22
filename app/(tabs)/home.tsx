import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { ProgressBar } from "../../src/components/ProgressBar";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { TaskCard } from "../../src/components/TaskCard";
import { EmptyState } from "../../src/components/EmptyState";
import { SectionCard } from "../../src/components/SectionCard";
import { AppHeader } from "../../src/components/AppHeader";
import { LoadingState } from "../../src/components/LoadingState";
import { getAppState, getCycleStatus, toggleTask } from "../../src/storage/repository";
import { AppDatabaseShape } from "../../src/types/models";
import { Colors } from "../../src/constants/colors";
import { getTodayLocalDate } from "../../src/lib/dates";
import { getCurrentDayNumber } from "../../src/lib/cycle";

export default function HomeScreen() {
  const [state, setState] = useState<AppDatabaseShape | null>(null);

  const load = useCallback(async () => {
    const cycleStatus = await getCycleStatus();
    if (cycleStatus.isComplete) {
      router.replace("/cycle-complete");
      return;
    }

    const db = await getAppState();
    setState(db);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  if (!state?.activeCycle) {
    return <Screen><LoadingState /></Screen>;
  }

  const today = getTodayLocalDate();
  const currentDay = getCurrentDayNumber(state.activeCycle.startDate, today);
  const todayEntry = state.dayEntries.find((entry) => entry.date === today) ?? null;
  const todayTasks = state.tasks.filter((task) => task.deadlineDate === today).slice(0, 3);

return (
  <Screen>
    <AppHeader title="Dayli" subtitle={today} />

    <SectionCard>
      <Text style={styles.heroTitle}>День {currentDay} із 30</Text>
      <ProgressBar value={currentDay / 30} />
      <Text style={styles.heroMeta}>Цикл триває до {state.activeCycle.endDate}</Text>
    </SectionCard>

    <PrimaryButton
      title="Відкрити сьогодні"
      onPress={() => router.push(`/day/${today}`)}
    />

    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Сьогоднішні задачі</Text>

      {todayTasks.length > 0 ? (
        <View style={styles.list}>
          {todayTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id).then(load)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          title="На сьогодні задач ще немає"
          description="Додай задачу і прив’яжи її до потрібної дати."
        />
      )}
    </View>

    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Останній запис</Text>

      {todayEntry?.note ? (
        <SectionCard>
          <Text style={styles.noteText} numberOfLines={6}>
            {todayEntry.note}
          </Text>
        </SectionCard>
      ) : (
        <EmptyState
          title="Сьогоднішній запис ще чекає на тебе"
          description="Відкрий день і напиши кілька рядків."
        />
      )}
    </View>
  </Screen>
);
}

const styles = StyleSheet.create({
  heroTitle: { fontSize: 24, lineHeight: 30, fontWeight: "700", color: Colors.textPrimary },
  heroMeta: { fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
  section: { gap: 12 },
  sectionTitle: { fontSize: 20, lineHeight: 26, fontWeight: "700", color: Colors.textPrimary },
  list: { gap: 12 },
  noteText: { fontSize: 15, lineHeight: 22, color: Colors.textPrimary },
});
