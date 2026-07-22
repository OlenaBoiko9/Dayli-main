import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { label?: string };

export function LoadingState({ label = "Завантаження..." }: Props) {
  return (
    <View style={styles.wrap}>
      <ActivityIndicator color={Colors.primaryDark} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, minHeight: 240, alignItems: "center", justifyContent: "center", gap: 12 },
  text: { fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
});
