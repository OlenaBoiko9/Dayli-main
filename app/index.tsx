import { useEffect } from "react";
import { router, type Href } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Colors } from "../src/constants/colors";
import { loadDB } from "../src/storage/appStorage";
import { useAppBootstrap } from "../src/hooks/useAppBootstrap";

export default function IndexScreen() {
  const { isReady } = useAppBootstrap();

  useEffect(() => {
    const run = async () => {
      if (!isReady) return;

      const db = await loadDB();

      setTimeout(() => {
        if (db.activeCycle) {
          router.replace("/(tabs)/home" as Href);
        } else {
          router.replace("/onboarding");
        }
      }, 700);
    };

    run();
  }, [isReady]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Dayli</Text>
      <Text style={styles.subtitle}>Твій 30-денний щоденник</Text>
      <ActivityIndicator color={Colors.primaryDark} style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
  loader: {
    marginTop: 24,
  },
});
