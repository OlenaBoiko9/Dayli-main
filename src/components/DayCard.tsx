import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { DayEntry } from "../types/models";
import { formatHumanDate } from "../lib/dates";
import { StatusChip } from "./StatusChip";

type Props = {
  entry: DayEntry;
  onPress: () => void;
};

export function DayCard({ entry, onPress }: Props) {
  const chipType = entry.isCompleted ? "completed" : "active";
  const helper = entry.isCompleted
    ? "День уже збережено"
    : "Доступно для запису та задач";

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.dayNumber}>День {entry.dayNumber}</Text>
        <Text style={styles.date}>{formatHumanDate(entry.date)}</Text>
        <Text style={styles.helper}>{helper}</Text>
      </View>

      <StatusChip type={chipType} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
  },
  left: {
    flex: 1,
    gap: 4,
  },
  dayNumber: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  date: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  helper: {
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textTertiary,
  },
});