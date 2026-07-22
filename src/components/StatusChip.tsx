import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type StatusType = "completed" | "active" | "missed" | "locked" | "overdue";
type Props = { type: StatusType; label?: string };

export function StatusChip({ type, label }: Props) {
  const config = type === "completed"
    ? { bg: Colors.successSoft, text: Colors.success, fallback: "Заповнено" }
    : type === "active"
    ? { bg: Colors.primaryLight, text: Colors.primaryDark, fallback: "Активно" }
    : type === "missed"
    ? { bg: Colors.warningSoft, text: Colors.warning, fallback: "Пропущено" }
    : type === "locked"
    ? { bg: Colors.surfaceSoft, text: Colors.textSecondary, fallback: "Закрито" }
    : { bg: Colors.dangerSoft, text: Colors.danger, fallback: "Прострочено" };

  return <View style={[styles.chip, { backgroundColor: config.bg }]}><Text style={[styles.text, { color: config.text }]}>{label ?? config.fallback}</Text></View>;
}

const styles = StyleSheet.create({ chip: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, alignSelf: "flex-start" }, text: { fontSize: 12, lineHeight: 16, fontWeight: "700" } });
