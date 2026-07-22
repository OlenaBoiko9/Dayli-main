import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { title: string; subtitle?: string; onBack?: () => void; rightLabel?: string; onRightPress?: () => void };

export function AppHeader({ title, subtitle, onBack, rightLabel, onRightPress }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.iconButton}>
            <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
          </Pressable>
        ) : <View style={styles.iconSpacer} />}
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {rightLabel ? (
          <Pressable onPress={onRightPress} style={styles.rightAction}><Text style={styles.rightText}>{rightLabel}</Text></Pressable>
        ) : <View style={styles.iconSpacer} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 8 },
  row: { minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  iconButton: { width: 40, height: 40, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  iconSpacer: { width: 40, height: 40 },
  titleWrap: { flex: 1, alignItems: "center", gap: 2 },
  title: { fontSize: 20, lineHeight: 26, fontWeight: "700", color: Colors.textPrimary, textAlign: "center" },
  subtitle: { fontSize: 13, lineHeight: 18, color: Colors.textSecondary, textAlign: "center" },
  rightAction: { minWidth: 40, height: 40, borderRadius: 14, alignItems: "center", justifyContent: "center", paddingHorizontal: 8 },
  rightText: { fontSize: 13, lineHeight: 18, fontWeight: "700", color: Colors.primaryDark },
});
