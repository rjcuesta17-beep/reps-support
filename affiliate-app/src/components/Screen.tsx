import React from "react";
import { View, Text, StyleSheet, ScrollView, StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, font } from "../theme";

export function Screen({
  title,
  subtitle,
  children,
  scroll = true,
  headerRight,
  contentStyle,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  scroll?: boolean;
  headerRight?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  const Header = title ? (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {headerRight}
    </View>
  ) : null;

  const body = (
    <>
      {Header}
      {children}
    </>
  );

  if (!scroll) {
    return (
      <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>{body}</View>
    );
  }
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        {
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.xxxl,
          paddingHorizontal: spacing.xl,
        },
        contentStyle,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {body}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  title: { color: colors.text, fontSize: font.h1, fontWeight: "800", letterSpacing: -0.5 },
  subtitle: { color: colors.textMuted, fontSize: font.body, marginTop: 4 },
});
