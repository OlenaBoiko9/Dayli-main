import { Pressable, StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";

type Props = { title: string; onPress: () => void };

export function SecondaryButton({ title, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: Colors.primaryLight, minHeight: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  pressed: { opacity: 0.9 },
  text: { color: Colors.primaryDark, fontSize: 15, lineHeight: 20, fontWeight: "700" },
});
