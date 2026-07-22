import { useCallback, useState } from "react";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { DayCard } from "../../src/components/DayCard";
import { AppHeader } from "../../src/components/AppHeader";
import { LoadingState } from "../../src/components/LoadingState";
import { getAppState } from "../../src/storage/repository";
import { AppDatabaseShape } from "../../src/types/models";

export default function DaysScreen() {
  const [state, setState] = useState<AppDatabaseShape | null>(null);

  const load = useCallback(async () => {
    const db = await getAppState();
    setState(db);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  if (!state?.activeCycle) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader
        title="30 днів"
        subtitle={`${state.activeCycle.startDate} — ${state.activeCycle.endDate}`}
      />

      <View style={styles.list}>
        {state.dayEntries.map((entry) => (
          <DayCard
            key={entry.id}
            entry={entry}
            onPress={() => router.push(`/day/${entry.date}`)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
});



