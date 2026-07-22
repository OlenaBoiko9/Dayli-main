import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { Task } from "../types/models";
import { getTaskVisualStatus } from "../utils/taskStatus";
import { StatusChip } from "./StatusChip";
import { formatTimeLabel } from "../utils/format";

type Props = { task: Task; onPress?: () => void; onToggle?: () => void };

export function TaskCard({ task, onPress, onToggle }: Props) {
  const status = getTaskVisualStatus(task);
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <StatusChip type={status === "completed" ? "completed" : status === "overdue" ? "overdue" : "active"} />
      </View>
      {task.description ? <Text style={styles.description} numberOfLines={3}>{task.description}</Text> : null}
      <View style={styles.footer}>
        <Text style={styles.meta}>{task.deadlineDate} • {formatTimeLabel(task.deadlineTime)}</Text>
        {onToggle ? <Pressable onPress={onToggle} hitSlop={8} style={styles.toggleButton}><Text style={styles.toggleText}>{task.isCompleted ? "Скасувати" : "Готово"}</Text></Pressable> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 18, padding: 16, gap: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12, alignItems: "flex-start" },
  title: { flex: 1, fontSize: 16, lineHeight: 20, fontWeight: "700", color: Colors.textPrimary },
  description: { fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
  footer: { flexDirection: "row", justifyContent: "space-between", gap: 12, alignItems: "center" },
  meta: { flex: 1, fontSize: 13, lineHeight: 18, color: Colors.textSecondary },
  toggleButton: { paddingHorizontal: 10, paddingVertical: 6 },
  toggleText: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.primaryDark },
});
