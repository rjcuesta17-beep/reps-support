import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { DashboardScreen } from "../screens/DashboardScreen";
import { EarningsScreen } from "../screens/EarningsScreen";
import { ResourcesScreen } from "../screens/ResourcesScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { colors, spacing } from "../theme";

const Tab = createBottomTabNavigator();

const icons: Record<string, { on: keyof typeof Ionicons.glyphMap; off: keyof typeof Ionicons.glyphMap }> = {
  Home: { on: "home", off: "home-outline" },
  Earnings: { on: "cash", off: "cash-outline" },
  Share: { on: "megaphone", off: "megaphone-outline" },
  Account: { on: "person", off: "person-outline" },
};

export function Tabs({ onReplayIntro }: { onReplayIntro: () => void }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accentSoft,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          backgroundColor: colors.bgElevated,
          borderTopColor: colors.border,
          height: 62 + spacing.md,
          paddingTop: spacing.sm,
          paddingBottom: spacing.md,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
        tabBarIcon: ({ focused, color, size }) => {
          const set = icons[route.name];
          return <Ionicons name={focused ? set.on : set.off} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Earnings" component={EarningsScreen} />
      <Tab.Screen name="Share" component={ResourcesScreen} />
      <Tab.Screen name="Account">
        {() => <ProfileScreen onReplayIntro={onReplayIntro} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
