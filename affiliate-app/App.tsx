import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { OnboardingScreen } from "./src/screens/OnboardingScreen";
import { Tabs } from "./src/navigation/Tabs";
import { colors } from "./src/theme";

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bgElevated,
    primary: colors.accent,
    text: colors.text,
    border: colors.border,
  },
};

export default function App() {
  // First-run onboarding. In production, persist this with AsyncStorage.
  const [showIntro, setShowIntro] = useState(true);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={navTheme}>
        {showIntro ? (
          <OnboardingScreen onDone={() => setShowIntro(false)} />
        ) : (
          <Tabs onReplayIntro={() => setShowIntro(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
