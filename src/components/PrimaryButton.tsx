import { Pressable, StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";

type Props = { title: string; onPress: () => void; disabled?: boolean };

export function PrimaryButton({ title, onPress, disabled }: Props) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.button, pressed && !disabled && styles.pressed, disabled && styles.disabled]}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: Colors.primary, minHeight: 56, borderRadius: 18, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  pressed: { opacity: 0.9 },
  disabled: { opacity: 0.45 },
  text: { color: "#fff", fontSize: 16, lineHeight: 20, fontWeight: "700" },
});
