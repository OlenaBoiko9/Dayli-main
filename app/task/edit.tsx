import { useLocalSearchParams, router } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SecondaryButton } from "../../src/components/SecondaryButton";
import { Colors } from "../../src/constants/colors";
import { getAppState, saveTask, deleteTask } from "../../src/storage/repository";
import { Task } from "../../src/types/models";
import { AppHeader } from "../../src/components/AppHeader";
import { TextField } from "../../src/components/TextField";
import { TextAreaField } from "../../src/components/TextAreaField";
import { DateInput } from "../../src/components/DateInput";
import { TimeInput } from "../../src/components/TimeInput";
import { ToggleRow } from "../../src/components/ToggleRow";
import { trimMultilineText } from "../../src/utils/format";
import { useFocusEffect } from "@react-navigation/native";

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function EditTaskScreen() {
  const params = useLocalSearchParams<{ id?: string; date?: string }>();
  const taskId = params.id;
  const prefilledDate = params.date;

  const [existingTask, setExistingTask] = useState<Task | null>(null);
  const [cycleId, setCycleId] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadlineDate, setDeadlineDate] = useState(prefilledDate ?? "");
  const [deadlineTime, setDeadlineTime] = useState("");
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  const isEdit = useMemo(() => Boolean(taskId), [taskId]);

  const load = useCallback(async () => {
    const db = await getAppState();
    if (!db.activeCycle) return;
    setCycleId(db.activeCycle.id);
    if (taskId) {
      const found = db.tasks.find((task) => task.id === taskId) ?? null;
      setExistingTask(found);
      if (found) {
        setTitle(found.title);
        setDescription(found.description);
        setDeadlineDate(found.deadlineDate);
        setDeadlineTime(found.deadlineTime ?? "");
        setNotificationEnabled(found.notificationEnabled);
      }
    }
  }, [taskId]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleSave = async () => {
    if (!title.trim() || !deadlineDate.trim() || !cycleId) return;
    const task: Task = {
      id: existingTask?.id ?? makeId("task"),
      cycleId,
      title: trimMultilineText(title),
      description: description.trim(),
      deadlineDate: deadlineDate.trim(),
      deadlineTime: deadlineTime.trim() || null,
      isCompleted: existingTask?.isCompleted ?? false,
      notificationEnabled,
      notificationId: existingTask?.notificationId ?? null,
      createdAt: existingTask?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveTask(task);
    router.back();
  };

  const handleDelete = async () => {
    if (!existingTask) return;
    await deleteTask(existingTask.id);
    router.back();
  };

  return (
    <Screen>
      <AppHeader title={isEdit ? "Редагування задачі" : "Нова задача"} onBack={() => router.back()} />
      <TextField label="Назва" value={title} onChangeText={setTitle} placeholder="Напиши назву задачі" />
      <TextAreaField label="Опис" value={description} onChangeText={setDescription} placeholder="Короткий опис" />
      <DateInput value={deadlineDate} onChangeText={setDeadlineDate} />
      <TimeInput value={deadlineTime} onChangeText={setDeadlineTime} />
      <ToggleRow label="Увімкнути нагадування" description="Dayli нагадає про задачу локально на пристрої." value={notificationEnabled} onValueChange={setNotificationEnabled} />
      <View style={styles.actions}>
        <PrimaryButton title="Зберегти" onPress={handleSave} />
        <SecondaryButton title="Скасувати" onPress={() => router.back()} />
      </View>
      {isEdit ? <Pressable onPress={handleDelete}><Text style={styles.deleteText}>Видалити задачу</Text></Pressable> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 12 },
  deleteText: { textAlign: "center", fontSize: 14, lineHeight: 20, fontWeight: "700", color: Colors.danger },
});
