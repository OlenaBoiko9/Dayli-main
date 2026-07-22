import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { SecondaryButton } from "../src/components/SecondaryButton";
import { Colors } from "../src/constants/colors";
import { startCycle } from "../src/storage/repository";

export default function CycleCompleteScreen() {
  const handleStartNew = async () => {
    await startCycle();
    router.replace("/(tabs)/home");
  };

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.hero} />
        <Text style={styles.title}>Ти завершила 30 днів</Text>
        <Text style={styles.description}>
          Це вже не просто список днів — це твій власний пройдений цикл.
        </Text>

        <View style={styles.actions}>
          <PrimaryButton title="Почати новий цикл" onPress={handleStartNew} />
          <SecondaryButton title="Переглянути архів" onPress={() => router.push("/archive")} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", gap: 18 },
  hero: { height: 140, borderRadius: 28, backgroundColor: Colors.primaryLight },
  title: { fontSize: 28, lineHeight: 34, fontWeight: "700", color: Colors.textPrimary, textAlign: "center" },
  description: { fontSize: 16, lineHeight: 24, color: Colors.textSecondary, textAlign: "center" },
  actions: { gap: 12 },
});
