import { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import { Colors } from "../constants/colors";

export function SectionCard({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 18, gap: 12 },
});
