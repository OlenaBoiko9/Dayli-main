import { TextStyle } from "react-native";
import { Colors } from "../constants/colors";

export const typography: Record<string, TextStyle> = {
  h1: { fontSize: 28, lineHeight: 34, fontWeight: "700", color: Colors.textPrimary },
  h2: { fontSize: 24, lineHeight: 30, fontWeight: "700", color: Colors.textPrimary },
  h3: { fontSize: 20, lineHeight: 26, fontWeight: "700", color: Colors.textPrimary },
  bodyLg: { fontSize: 16, lineHeight: 24, fontWeight: "400", color: Colors.textPrimary },
  bodyMd: { fontSize: 15, lineHeight: 22, fontWeight: "400", color: Colors.textPrimary },
  bodySm: { fontSize: 14, lineHeight: 20, fontWeight: "400", color: Colors.textSecondary },
  label: { fontSize: 13, lineHeight: 18, fontWeight: "600", color: Colors.textSecondary },
  button: { fontSize: 16, lineHeight: 20, fontWeight: "700", color: Colors.surface },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "500", color: Colors.textTertiary },
};
