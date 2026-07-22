import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { EmptyState } from "../src/components/EmptyState";
import { getArchives } from "../src/storage/repository";
import { ArchiveCycle } from "../src/types/models";
import { Colors } from "../src/constants/colors";
import { AppHeader } from "../src/components/AppHeader";
import { SectionCard } from "../src/components/SectionCard";

export default function ArchiveScreen() {
  const [archives, setArchives] = useState<ArchiveCycle[]>([]);

  const load = useCallback(async () => {
    const result = await getArchives();
    setArchives(result);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <Screen>
      <AppHeader title="Архів" onBack={() => router.back()} />

      {archives.length > 0 ? (
        <View style={styles.list}>
          {archives.map((item) => {
            const completedDays = item.entries.filter((entry) => entry.isCompleted).length;
            const completedTasks = item.tasks.filter((task) => task.isCompleted).length;
            return (
              <SectionCard key={item.cycle.id}>
                <Text style={styles.cardTitle}>{item.cycle.startDate} — {item.cycle.endDate}</Text>
                <Text style={styles.meta}>Заповнених днів: {completedDays} / 30</Text>
                <Text style={styles.meta}>Виконаних задач: {completedTasks}</Text>
              </SectionCard>
            );
          })}
        </View>
      ) : (
        <EmptyState title="Архів ще порожній" description="Коли ти завершиш або перезапустиш цикл, він з’явиться тут." />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  cardTitle: { fontSize: 16, lineHeight: 20, fontWeight: "700", color: Colors.textPrimary },
  meta: { fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
});
