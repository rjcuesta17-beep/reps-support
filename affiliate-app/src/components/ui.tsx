import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ViewStyle,
  TextStyle,
  StyleProp,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, font, shadow } from "../theme";

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export function Muted({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.muted, style]}>{children}</Text>;
}

export function Pill({
  label,
  tone = "accent",
}: {
  label: string;
  tone?: "accent" | "success" | "neutral";
}) {
  const toneStyle =
    tone === "success"
      ? { bg: colors.successMuted, fg: colors.success }
      : tone === "neutral"
      ? { bg: colors.bgInput, fg: colors.textMuted }
      : { bg: colors.accentMuted, fg: colors.accentSoft };
  return (
    <View style={[styles.pill, { backgroundColor: toneStyle.bg }]}>
      <Text style={[styles.pillText, { color: toneStyle.fg }]}>{label}</Text>
    </View>
  );
}

export function Button({
  title,
  onPress,
  icon,
  variant = "primary",
  style,
}: {
  title: string;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: "primary" | "secondary" | "ghost";
  style?: StyleProp<ViewStyle>;
}) {
  const isPrimary = variant === "primary";
  const isGhost = variant === "ghost";
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        isPrimary && styles.btnPrimary,
        variant === "secondary" && styles.btnSecondary,
        isGhost && styles.btnGhost,
        pressed && { opacity: 0.82, transform: [{ scale: 0.99 }] },
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={18}
          color={isPrimary ? colors.onAccent : colors.accentSoft}
          style={{ marginRight: spacing.sm }}
        />
      )}
      <Text
        style={[
          styles.btnText,
          { color: isPrimary ? colors.onAccent : colors.accentSoft },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export function StatTile({
  label,
  value,
  icon,
  sub,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  sub?: string;
}) {
  return (
    <Card style={styles.stat}>
      <View style={styles.statIconWrap}>
        <Ionicons name={icon} size={18} color={colors.accentSoft} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </Card>
  );
}

/** Lightweight dependency-free bar chart. */
export function BarChart({
  data,
  height = 140,
}: {
  data: { label: string; value: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <View style={[styles.chart, { height }]}>
      {data.map((d) => {
        const h = Math.max((d.value / max) * (height - 26), 4);
        return (
          <View key={d.label} style={styles.chartCol}>
            <View style={styles.chartBarTrack}>
              <View style={[styles.chartBar, { height: h }]} />
            </View>
            <Text style={styles.chartLabel}>{d.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    ...shadow.card,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: font.h3,
    fontWeight: "700",
    marginBottom: spacing.md,
  },
  muted: { color: colors.textMuted, fontSize: font.body, lineHeight: 21 },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  pillText: { fontSize: font.tiny, fontWeight: "700", letterSpacing: 0.4 },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
  },
  btnPrimary: { backgroundColor: colors.accent },
  btnSecondary: {
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  btnGhost: { backgroundColor: "transparent" },
  btnText: { fontSize: font.body, fontWeight: "700" },
  stat: { flex: 1, padding: spacing.lg },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.accentMuted,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  statValue: { color: colors.text, fontSize: font.h2, fontWeight: "800" },
  statLabel: { color: colors.textMuted, fontSize: font.small, marginTop: 2 },
  statSub: { color: colors.success, fontSize: font.tiny, marginTop: 4, fontWeight: "600" },
  chart: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  chartCol: { flex: 1, alignItems: "center" },
  chartBarTrack: { flex: 1, justifyContent: "flex-end" },
  chartBar: {
    width: 20,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
  },
  chartLabel: { color: colors.textFaint, fontSize: font.tiny, marginTop: 6 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.lg },
});
