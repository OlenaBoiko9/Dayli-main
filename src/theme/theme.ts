import { Colors } from "../constants/colors";
import { radius } from "./radius";
import { spacing } from "./spacing";
import { typography } from "./typography";

export const theme = {
  colors: Colors,
  radius,
  spacing,
  typography,
  shadows: { card: { shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 20, shadowOffset: { width: 0, height: 6 }, elevation: 2 } },
};
