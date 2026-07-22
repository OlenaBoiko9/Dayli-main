import { useState } from "react";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { SecondaryButton } from "../src/components/SecondaryButton";
import { Colors } from "../src/constants/colors";

const slides = [
  {
    title: "Почни свій 30-денний шлях",
    description: "Dayli відкриватиме новий день поступово, щоб ти рухалась крок за кроком.",
  },
  {
    title: "Плануй задачі та дедлайни",
    description: "Додавай задачі на конкретні дати й отримуй локальні нагадування.",
  },
  {
    title: "Пиши щоденні записи",
    description: "Фіксуй думки, підсумки й маленький прогрес кожного дня.",
  },
];

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.progress}>{index + 1} / {slides.length}</Text>
        <View style={styles.illustration} />
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
        <View style={styles.actions}>
          {isLast ? (
            <PrimaryButton title="Почати" onPress={() => router.replace("/start-cycle")} />
          ) : (
            <PrimaryButton title="Далі" onPress={() => setIndex((prev) => prev + 1)} />
          )}
          <SecondaryButton title="Пропустити" onPress={() => router.replace("/start-cycle")} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20, gap: 20 },
  progress: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.textTertiary },
  illustration: { height: 240, borderRadius: 24, backgroundColor: Colors.primaryLight },
  title: { fontSize: 28, lineHeight: 34, fontWeight: "700", color: Colors.textPrimary },
  description: { fontSize: 16, lineHeight: 24, color: Colors.textSecondary },
  actions: { marginTop: "auto", gap: 12 },
});
