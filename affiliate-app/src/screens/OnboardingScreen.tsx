import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button, Muted } from "../components/ui";
import { colors, spacing, font, radius } from "../theme";
import { howItWorks, program } from "../data/program";

export function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + spacing.xxxl,
          paddingBottom: spacing.xxl,
          paddingHorizontal: spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand mark */}
        <View style={styles.logoRow}>
          <View style={styles.logoBadge}>
            <Ionicons name="basketball" size={22} color={colors.onAccent} />
          </View>
          <Text style={styles.logoText}>{program.brand}</Text>
        </View>

        <Text style={styles.kicker}>AFFILIATE PROGRAM</Text>
        <Text style={styles.h1}>
          Get paid to grow{"\n"}the game.
        </Text>
        <Muted style={styles.lede}>
          Share {program.productName}, bring in players, and earn {Math.round(program.commissionRate * 100)}%
          recurring commission every month they train.
        </Muted>

        <View style={{ height: spacing.xxl }} />

        {howItWorks.map((step, i) => (
          <View key={step.n} style={styles.step}>
            <View style={styles.stepLeft}>
              <View style={styles.stepIcon}>
                <Ionicons name={step.icon} size={20} color={colors.accentSoft} />
              </View>
              {i < howItWorks.length - 1 && <View style={styles.connector} />}
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepN}>STEP {step.n}</Text>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Muted style={{ fontSize: font.body }}>{step.body}</Muted>
            </View>
          </View>
        ))}

        <View style={styles.highlight}>
          <Ionicons name="sparkles" size={18} color={colors.accentSoft} />
          <Text style={styles.highlightText}>
            {Math.round(program.commissionRate * 100)}% recurring · ${program.payoutThreshold} min payout ·{" "}
            {program.cookieWindowDays}-day tracking
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Button title="Start earning" icon="arrow-forward" onPress={onDone} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  logoRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.xxl },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { color: colors.text, fontSize: font.h3, fontWeight: "800", letterSpacing: -0.3 },
  kicker: { color: colors.accentSoft, fontSize: font.tiny, fontWeight: "800", letterSpacing: 2 },
  h1: { color: colors.text, fontSize: font.display, fontWeight: "900", letterSpacing: -1.2, marginTop: spacing.sm, lineHeight: 46 },
  lede: { fontSize: font.h3, lineHeight: 26, marginTop: spacing.lg },
  step: { flexDirection: "row", gap: spacing.lg },
  stepLeft: { alignItems: "center" },
  stepIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  connector: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 6, minHeight: 26 },
  stepBody: { flex: 1, paddingBottom: spacing.xl },
  stepN: { color: colors.textFaint, fontSize: font.tiny, fontWeight: "800", letterSpacing: 1.2 },
  stepTitle: { color: colors.text, fontSize: font.h3, fontWeight: "700", marginVertical: 3 },
  highlight: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.accentMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  highlightText: { color: colors.text, fontSize: font.small, fontWeight: "600", flex: 1 },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bg,
  },
});
