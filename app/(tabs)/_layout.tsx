import { withLayoutContext } from "expo-router";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import type {
  MaterialTopTabNavigationOptions,
  MaterialTopTabNavigationEventMap,
} from "@react-navigation/material-top-tabs";
import type { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../src/constants/colors";

const TopTabsNavigator = createMaterialTopTabNavigator();

const TopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof TopTabsNavigator.Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(TopTabsNavigator.Navigator);

export default function TabsLayout() {
  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: Colors.surface }}>
      <TopTabs
        screenOptions={{
          tabBarActiveTintColor: Colors.primaryDark,
          tabBarInactiveTintColor: Colors.textTertiary,
          tabBarIndicatorStyle: {
            backgroundColor: Colors.primaryDark,
            height: 3,
            borderRadius: 999,
          },
          tabBarStyle: {
            backgroundColor: Colors.surface,
            borderBottomColor: Colors.border,
            borderBottomWidth: 1,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
            textTransform: "none",
          },
          swipeEnabled: true,
        }}
      >
        <TopTabs.Screen name="home" options={{ title: "Головна" }} />
        <TopTabs.Screen name="days" options={{ title: "Дні" }} />
        <TopTabs.Screen name="tasks" options={{ title: "Задачі" }} />
        <TopTabs.Screen name="settings" options={{ title: "Налаштування" }} />
      </TopTabs>
    </SafeAreaView>
  );
}