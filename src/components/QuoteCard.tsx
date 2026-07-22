import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { quote: string };

export function QuoteCard({ quote }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Фраза дня</Text>
      <Text style={styles.quote}>{quote}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.peachSoft, borderRadius: 20, padding: 18, gap: 8 },
  label: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.textSecondary },
  quote: { fontSize: 16, lineHeight: 24, color: Colors.textPrimary },
});
