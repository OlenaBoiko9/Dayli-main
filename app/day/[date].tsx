import { useLocalSearchParams, router } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, View, Alert } from "react-native";
import { Screen } from "../../src/components/Screen";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SecondaryButton } from "../../src/components/SecondaryButton";
import { AppHeader } from "../../src/components/AppHeader";
import { TextAreaField } from "../../src/components/TextAreaField";
import { EmptyState } from "../../src/components/EmptyState";
import { LoadingState } from "../../src/components/LoadingState";
import { SectionCard } from "../../src/components/SectionCard";
import { TaskCard } from "../../src/components/TaskCard";
import { getAppState, getDayByDate, saveDayNote, toggleTask } from "../../src/storage/repository";
import { DayEntry, Task } from "../../src/types/models";
import { Colors } from "../../src/constants/colors";
import { formatHumanDate } from "../../src/lib/dates";
import { useFocusEffect } from "@react-navigation/native";

export default function DayDetailsScreen() {
  const params = useLocalSearchParams<{ date: string }>();
  const date = params.date;

  const [entry, setEntry] = useState<DayEntry | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    if (!date) return;

    const day = await getDayByDate(date);
    const db = await getAppState();

    setEntry(day);
    setNote(day?.note ?? "");
    setTasks(db.tasks.filter((task) => task.deadlineDate === date));
  }, [date]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const locked = false;

  if (!entry) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  const handleSave = async () => {
    if (!entry || locked || isSaving) return;

    try {
      setIsSaving(true);
      await saveDayNote(entry.date, note);
      await load();
      Alert.alert("Готово", "Запис збережено.");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти запис.");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Screen keyboard>
      <AppHeader
        title={`День ${entry.dayNumber}`}
        subtitle={formatHumanDate(entry.date)}
        onBack={() => router.back()}
      />

      {locked ? (
        <SectionCard>
          <Text style={styles.lockedTitle}>Цей день ще недоступний</Text>
          <Text style={styles.lockedText}>Він відкриється у свою дату.</Text>
        </SectionCard>
      ) : (
        <>
          <TextAreaField
            label="Твій запис"
            value={note}
            onChangeText={setNote}
            placeholder="Що сьогодні було важливим?"
            helperText="Пиши вільно — коротко або детально."
          />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Задачі на цей день</Text>

            {tasks.length > 0 ? (
              <View style={styles.list}>
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={() => toggleTask(task.id).then(load)}
                  />
                ))}
              </View>
            ) : (
              <EmptyState
                title="На цей день задач ще немає"
                description="Можеш додати задачу з дедлайном на цю дату."
              />
            )}

            <SecondaryButton
              title="Додати задачу"
              onPress={() => router.push(`/task/edit?date=${entry.date}`)}
            />
          </View>

          <PrimaryButton
            title={isSaving ? "Збереження..." : "Зберегти запис"}
            onPress={handleSave}
            disabled={isSaving}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  list: {
    gap: 12,
  },
  lockedTitle: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  lockedText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
});