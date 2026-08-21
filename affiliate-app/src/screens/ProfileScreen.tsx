import React from "react";
import { View, Text, StyleSheet, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { Card, SectionTitle, Muted, Pill, Button, Divider } from "../components/ui";
import { colors, spacing, font, radius } from "../theme";
import { affiliate, stats } from "../data/mock";
import { program, tiers, tierForReferrals } from "../data/program";

function Line({ label, value, icon }: { label: string; value: string; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.line}>
      <View style={styles.lineIcon}>
        <Ionicons name={icon} size={16} color={colors.accentSoft} />
      </View>
      <Text style={styles.lineLabel}>{label}</Text>
      <Text style={styles.lineValue}>{value}</Text>
    </View>
  );
}

export function ProfileScreen({ onReplayIntro }: { onReplayIntro: () => void }) {
  const myTier = tierForReferrals(stats.paidReferrals);
  return (
    <Screen title="Account">
      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{affiliate.avatarInitials}</Text>
        </View>
        <Text style={styles.name}>{affiliate.name}</Text>
        <Text style={styles.handle}>{affiliate.handle}</Text>
        <View style={{ height: spacing.md }} />
        <Pill label={`${myTier.name} · ${myTier.perk}`} />
      </Card>

      <View style={{ height: spacing.xxl }} />
      <SectionTitle>Program terms</SectionTitle>
      <Card>
        <Line label="Commission" value={`${Math.round(program.commissionRate * 100)}% ${program.commissionType}`} icon="pricetag" />
        <Divider />
        <Line label="Cookie window" value={`${program.cookieWindowDays} days`} icon="time" />
        <Divider />
        <Line label="Min. payout" value={`$${program.payoutThreshold}`} icon="wallet" />
        <Divider />
        <Line label="Payout cadence" value={program.payoutCadence} icon="calendar" />
        <Divider />
        <Line label="Methods" value={program.payoutMethods.join(", ")} icon="card" />
      </Card>

      <View style={{ height: spacing.xxl }} />
      <SectionTitle>Tiers</SectionTitle>
      {tiers.map((t) => {
        const isMine = t.key === myTier.key;
        return (
          <Card key={t.key} style={[styles.tierCard, isMine && styles.tierCardActive]}>
            <View style={styles.tierRow}>
              <Ionicons
                name={isMine ? "trophy" : "trophy-outline"}
                size={20}
                color={isMine ? colors.accentSoft : colors.textFaint}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.tierName}>{t.name}</Text>
                <Muted style={{ fontSize: font.small }}>
                  {t.minReferrals}+ paid referrals · {t.perk}
                </Muted>
              </View>
              {isMine && <Pill label="YOU" />}
            </View>
          </Card>
        );
      })}

      <View style={{ height: spacing.xxl }} />
      <Button title="Replay how it works" icon="help-circle-outline" variant="secondary" onPress={onReplayIntro} />
      <View style={{ height: spacing.md }} />
      <Button
        title="Contact affiliate support"
        icon="mail-outline"
        variant="ghost"
        onPress={() => Linking.openURL(`mailto:${program.supportEmail}?subject=Affiliate%20support`)}
      />

      <View style={{ height: spacing.xl }} />
      <Muted style={styles.footer}>
        {program.brand} Affiliates · v1.0.0{"\n"}Program terms are placeholders — edit src/data/program.ts.
      </Muted>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: { alignItems: "center" },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.accentSoft, fontWeight: "900", fontSize: font.h2 },
  name: { color: colors.text, fontSize: font.h2, fontWeight: "800", marginTop: spacing.md },
  handle: { color: colors.textMuted, fontSize: font.body, marginTop: 2 },
  line: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md },
  lineIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    backgroundColor: colors.accentMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  lineLabel: { color: colors.textMuted, fontSize: font.body, flex: 1 },
  lineValue: { color: colors.text, fontSize: font.body, fontWeight: "700" },
  tierCard: { marginBottom: spacing.md, paddingVertical: spacing.lg },
  tierCardActive: { borderColor: colors.accent, backgroundColor: colors.accentMuted },
  tierRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  tierName: { color: colors.text, fontSize: font.h3, fontWeight: "700" },
  footer: { fontSize: font.tiny, color: colors.textFaint, textAlign: "center", lineHeight: 18 },
});
