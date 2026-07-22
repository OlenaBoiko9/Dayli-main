import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="start-cycle" />
      <Stack.Screen name="archive" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="day/[date]" />
      <Stack.Screen name="task/edit" />
      <Stack.Screen name="cycle-complete" />
    </Stack>
  );
}
