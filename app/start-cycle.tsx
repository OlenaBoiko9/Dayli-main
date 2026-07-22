import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { startCycle } from "../src/storage/repository";
import { getTodayLocalDate } from "../src/lib/dates";
import { Colors } from "../src/constants/colors";

export default function StartCycleScreen() {
  const handleStart = async () => {
    await startCycle();
    router.replace("/(tabs)/home");
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Створи свій цикл</Text>
        <Text style={styles.description}>
          Dayli створить 30 днів від сьогодні та буде відкривати їх поступово.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Дата старту</Text>
          <Text style={styles.cardValue}>{getTodayLocalDate()}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>• 30 днів поспіль</Text>
          <Text style={styles.cardText}>• щоденні записи</Text>
          <Text style={styles.cardText}>• задачі з дедлайнами</Text>
          <Text style={styles.cardText}>• локальні нагадування</Text>
        </View>

        <View style={styles.bottom}>
          <PrimaryButton title="Почати сьогодні" onPress={handleStart} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20, gap: 16 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: "700", color: Colors.textPrimary },
  description: { fontSize: 16, lineHeight: 24, color: Colors.textSecondary },
  card: { backgroundColor: Colors.surface, borderRadius: 20, borderWidth: 1, borderColor: Colors.border, padding: 18, gap: 6 },
  cardLabel: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.textSecondary },
  cardValue: { fontSize: 20, lineHeight: 26, fontWeight: "700", color: Colors.textPrimary },
  cardText: { fontSize: 15, lineHeight: 22, color: Colors.textPrimary },
  bottom: { marginTop: "auto" },
});
