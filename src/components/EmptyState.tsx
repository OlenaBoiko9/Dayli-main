import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { title: string; description: string };

export function EmptyState({ title, description }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 18, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface, padding: 18, gap: 8 },
  title: { fontSize: 16, lineHeight: 20, fontWeight: "700", color: Colors.textPrimary },
  description: { fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
});
