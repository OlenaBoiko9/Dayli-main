import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = TextInputProps & { label?: string; helperText?: string };

export function TextField({ label, helperText, style, ...props }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput placeholderTextColor={Colors.textTertiary} style={[styles.input, style]} {...props} />
      {helperText ? <Text style={styles.helper}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.textSecondary },
  input: { minHeight: 52, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, lineHeight: 22, color: Colors.textPrimary },
  helper: { fontSize: 12, lineHeight: 16, color: Colors.textTertiary },
});
