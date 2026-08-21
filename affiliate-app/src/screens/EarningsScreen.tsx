import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { Card, SectionTitle, Muted, Pill, Button, Divider } from "../components/ui";
import { colors, spacing, font, radius } from "../theme";
import { stats, referrals, payouts, Referral, ReferralStatus } from "../data/mock";
import { program } from "../data/program";

const statusMeta: Record<ReferralStatus, { label: string; color: string; bg: string; icon: keyof typeof Ionicons.glyphMap }> = {
  active: { label: "Active", color: colors.success, bg: colors.successMuted, icon: "checkmark-circle" },
  trial: { label: "Trial", color: colors.accentSoft, bg: colors.accentMuted, icon: "time" },
  click: { label: "Clicked", color: colors.textMuted, bg: colors.bgInput, icon: "hand-left" },
  canceled: { label: "Canceled", color: colors.textFaint, bg: colors.bgInput, icon: "close-circle" },
};

function maskHandle(h: string) {
  if (h.length <= 3) return h[0] + "**";
  return h.slice(0, 3) + "•••" + h.slice(-2);
}

function ReferralRow({ item }: { item: Referral }) {
  const m = statusMeta[item.status];
  return (
    <View style={styles.refRow}>
      <View style={[styles.refAvatar, { backgroundColor: m.bg }]}>
        <Ionicons name={m.icon} size={18} color={m.color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.refHandle}>{maskHandle(item.handle)}</Text>
        <Text style={styles.refDate}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={[styles.refValue, item.monthlyValue === 0 && { color: colors.textFaint }]}>
          {item.monthlyValue > 0 ? `+$${item.monthlyValue.toFixed(2)}/mo` : "—"}
        </Text>
        <Text style={[styles.refStatus, { color: m.color }]}>{m.label}</Text>
      </View>
    </View>
  );
}

export function EarningsScreen() {
  const [tab, setTab] = useState<"referrals" | "payouts">("referrals");
  const canCashOut = stats.availableBalance >= program.payoutThreshold;

  const cashOut = () => {
    if (!canCashOut) {
      Alert.alert(
        "Almost there",
        `You need $${program.payoutThreshold.toFixed(2)} to withdraw. Current balance: $${stats.availableBalance.toFixed(
          2
        )}.`
      );
      return;
    }
    Alert.alert("Payout requested", `$${stats.availableBalance.toFixed(2)} is on its way via ${program.payoutMethods[0]}.`);
  };

  return (
    <Screen title="Earnings" subtitle="Track referrals and cash out your commission.">
      <Card style={styles.balanceCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.balLabel}>AVAILABLE</Text>
          <Text style={styles.balValue}>${stats.availableBalance.toFixed(2)}</Text>
          <Muted style={{ fontSize: font.small }}>
            Min. payout ${program.payoutThreshold} · {program.payoutCadence}
          </Muted>
        </View>
        <Button
          title={canCashOut ? "Cash out" : "Locked"}
          icon={canCashOut ? "cash" : "lock-closed"}
          variant={canCashOut ? "primary" : "secondary"}
          onPress={cashOut}
        />
      </Card>

      <View style={{ height: spacing.xl }} />

      {/* Tabs */}
      <View style={styles.tabs}>
        {(["referrals", "payouts"] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === "referrals" ? "Referrals" : "Payout history"}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={{ height: spacing.lg }} />

      {tab === "referrals" ? (
        <Card style={{ paddingVertical: spacing.sm }}>
          {referrals.map((r, i) => (
            <View key={r.id}>
              <ReferralRow item={r} />
              {i < referrals.length - 1 && <Divider />}
            </View>
          ))}
        </Card>
      ) : (
        <Card style={{ paddingVertical: spacing.sm }}>
          {payouts.map((p, i) => (
            <View key={p.id}>
              <View style={styles.refRow}>
                <View style={[styles.refAvatar, { backgroundColor: colors.successMuted }]}>
                  <Ionicons name="cash" size={18} color={colors.success} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.refHandle}>${p.amount.toFixed(2)}</Text>
                  <Text style={styles.refDate}>
                    {new Date(p.date).toLocaleDateString()} · {p.method}
                  </Text>
                </View>
                <Pill label={p.status.toUpperCase()} tone={p.status === "paid" ? "success" : "neutral"} />
              </View>
              {i < payouts.length - 1 && <Divider />}
            </View>
          ))}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  balanceCard: { flexDirection: "row", alignItems: "center", gap: spacing.lg },
  balLabel: { color: colors.textFaint, fontSize: font.tiny, fontWeight: "700", letterSpacing: 1.2 },
  balValue: { color: colors.text, fontSize: font.h1, fontWeight: "900", marginVertical: 2 },
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: radius.sm, alignItems: "center" },
  tabActive: { backgroundColor: colors.accentMuted },
  tabText: { color: colors.textMuted, fontWeight: "700", fontSize: font.body },
  tabTextActive: { color: colors.accentSoft },
  refRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md, paddingHorizontal: spacing.md },
  refAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  refHandle: { color: colors.text, fontSize: font.body, fontWeight: "700" },
  refDate: { color: colors.textFaint, fontSize: font.small, marginTop: 2 },
  refValue: { color: colors.success, fontSize: font.body, fontWeight: "800" },
  refStatus: { fontSize: font.small, fontWeight: "600", marginTop: 2 },
});
