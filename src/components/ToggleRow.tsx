import { StyleSheet, Switch, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { label: string; description?: string; value: boolean; onValueChange: (value: boolean) => void };

export function ToggleRow({ label, description, value, onValueChange }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.textWrap}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 18, padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  textWrap: { flex: 1, gap: 4 },
  label: { fontSize: 15, lineHeight: 22, fontWeight: "600", color: Colors.textPrimary },
  description: { fontSize: 13, lineHeight: 18, color: Colors.textSecondary },
});
