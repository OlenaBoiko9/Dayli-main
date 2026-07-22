import { StyleSheet, View } from "react-native";
import { Colors } from "../constants/colors";

type Props = { value: number };

export function ProgressBar({ value }: Props) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.max(0, Math.min(100, value * 100))}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: 999, backgroundColor: Colors.surfaceSoft, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: Colors.primary, borderRadius: 999 },
});
