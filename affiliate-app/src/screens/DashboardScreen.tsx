import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { Card, StatTile, BarChart, SectionTitle, Muted, Pill, Divider } from "../components/ui";
import { ReferralLinkCard } from "../components/ReferralLinkCard";
import { colors, spacing, font, radius } from "../theme";
import { stats, earningsSeries, affiliate } from "../data/mock";
import { program, tierForReferrals, nextTier } from "../data/program";

export function DashboardScreen() {
  const tier = tierForReferrals(stats.paidReferrals);
  const next = nextTier(stats.paidReferrals);
  const toNext = next ? next.minReferrals - stats.paidReferrals : 0;
  const convRate = stats.clicks ? (stats.paidReferrals / stats.clicks) * 100 : 0;

  return (
    <Screen
      title={`Hey, ${affiliate.name.split(" ")[0]}`}
      subtitle="Here's how your Project X referrals are doing."
      headerRight={
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{affiliate.avatarInitials}</Text>
        </View>
      }
    >
      {/* Balance hero */}
      <Card style={styles.hero}>
        <Text style={styles.heroLabel}>AVAILABLE TO WITHDRAW</Text>
        <Text style={styles.heroValue}>${stats.availableBalance.toFixed(2)}</Text>
        <View style={styles.heroRow}>
          <Pill label={tier.name.toUpperCase()} />
          <Muted style={{ fontSize: font.small }}>
            ${stats.pendingEarnings.toFixed(2)} pending · ${stats.lifetimeEarnings.toFixed(2)} lifetime
          </Muted>
        </View>
      </Card>

      <View style={{ height: spacing.lg }} />
      <ReferralLinkCard />

      <View style={{ height: spacing.xxl }} />
      <SectionTitle>This month</SectionTitle>
      <View style={styles.statRow}>
        <StatTile label="Link clicks" value={stats.clicks.toLocaleString()} icon="trending-up" />
        <View style={{ width: spacing.md }} />
        <StatTile label="Free trials" value={String(stats.trials)} icon="play-circle" />
      </View>
      <View style={{ height: spacing.md }} />
      <View style={styles.statRow}>
        <StatTile
          label="Paid referrals"
          value={String(stats.paidReferrals)}
          icon="people"
          sub={`${stats.activeReferrals} active`}
        />
        <View style={{ width: spacing.md }} />
        <StatTile label="Click → paid" value={`${convRate.toFixed(1)}%`} icon="stats-chart" />
      </View>

      <View style={{ height: spacing.xxl }} />
      <SectionTitle>Earnings trend</SectionTitle>
      <Card>
        <View style={styles.trendHead}>
          <View>
            <Text style={styles.trendValue}>${earningsSeries[earningsSeries.length - 1].value}</Text>
            <Muted style={{ fontSize: font.small }}>Commission, last 7 months</Muted>
          </View>
          <Pill label="+19% MoM" tone="success" />
        </View>
        <View style={{ height: spacing.lg }} />
        <BarChart data={earningsSeries} />
      </Card>

      {/* Tier progress */}
      {next && (
        <>
          <View style={{ height: spacing.xxl }} />
          <SectionTitle>Next tier</SectionTitle>
          <Card>
            <View style={styles.tierHead}>
              <View style={styles.tierIcon}>
                <Ionicons name="trophy" size={18} color={colors.accentSoft} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.tierName}>{next.name}</Text>
                <Muted style={{ fontSize: font.small }}>{next.perk}</Muted>
              </View>
              <Text style={styles.tierCount}>{toNext} to go</Text>
            </View>
            <Divider />
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(100, (stats.paidReferrals / next.minReferrals) * 100)}%` },
                ]}
              />
            </View>
            <Muted style={{ fontSize: font.small, marginTop: spacing.sm }}>
              {stats.paidReferrals} / {next.minReferrals} paid referrals · unlock {Math.round(next.commissionRate * 100)}% commission
            </Muted>
          </Card>
        </>
      )}

      <View style={{ height: spacing.lg }} />
      <Muted style={styles.disclaimer}>
        Program terms shown are placeholders ({Math.round(program.commissionRate * 100)}% recurring,
        ${program.payoutThreshold} minimum payout). Update them in data/program.ts.
      </Muted>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.accentSoft, fontWeight: "800", fontSize: font.body },
  hero: {
    backgroundColor: colors.gradientB,
    borderColor: colors.accent,
  },
  heroLabel: { color: "rgba(255,255,255,0.7)", fontSize: font.tiny, fontWeight: "700", letterSpacing: 1.2 },
  heroValue: { color: "#fff", fontSize: font.display, fontWeight: "900", marginTop: spacing.sm, letterSpacing: -1 },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.md,
    gap: spacing.md,
  },
  statRow: { flexDirection: "row" },
  trendHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  trendValue: { color: colors.text, fontSize: font.h1, fontWeight: "800" },
  tierHead: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  tierIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.accentMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  tierName: { color: colors.text, fontSize: font.h3, fontWeight: "700" },
  tierCount: { color: colors.accentSoft, fontSize: font.body, fontWeight: "800" },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.bgInput,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: radius.pill, backgroundColor: colors.accent },
  disclaimer: { fontSize: font.tiny, color: colors.textFaint, textAlign: "center" },
});
