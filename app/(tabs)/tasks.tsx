import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { TaskCard } from "../../src/components/TaskCard";
import { EmptyState } from "../../src/components/EmptyState";
import { AppHeader } from "../../src/components/AppHeader";
import { LoadingState } from "../../src/components/LoadingState";
import { getAppState, toggleTask } from "../../src/storage/repository";
import { Task } from "../../src/types/models";
import { Colors } from "../../src/constants/colors";
import { getTaskVisualStatus } from "../../src/utils/taskStatus";

type Filter = "all" | "active" | "completed" | "overdue";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const load = useCallback(async () => {
    const db = await getAppState();
    setTasks(db.tasks);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const filteredTasks = useMemo(() => {
    if (!tasks) return [];
    if (filter === "all") return tasks;
    return tasks.filter((task) => getTaskVisualStatus(task) === filter);
  }, [tasks, filter]);

  if (!tasks) {
    return <Screen><LoadingState /></Screen>;
  }

  return (
    <Screen>
      <AppHeader title="Задачі" rightLabel="Додати" onRightPress={() => router.push("/task/edit")} />
      <View style={styles.filters}>
        {(["all", "active", "completed", "overdue"] as Filter[]).map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterChipActive]}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>
              {item === "all" ? "Усі" : item === "active" ? "Активні" : item === "completed" ? "Виконані" : "Прострочені"}
            </Text>
          </Pressable>
        ))}
      </View>
      {filteredTasks.length > 0 ? (
        <View style={styles.list}>
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/edit?id=${task.id}`)} onToggle={() => toggleTask(task.id).then(load)} />
          ))}
        </View>
      ) : (
        <EmptyState title="Тут з’являться твої задачі" description="Додай першу задачу, щоб бачити дедлайни й прогрес." />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filterChip: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  filterChipActive: { backgroundColor: Colors.primaryLight, borderColor: Colors.primaryLight },
  filterText: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.textSecondary },
  filterTextActive: { color: Colors.primaryDark },
  list: { gap: 12 },
});









