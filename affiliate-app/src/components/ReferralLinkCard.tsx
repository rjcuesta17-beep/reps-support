import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, font } from "../theme";
import { Card, Muted } from "./ui";
import { referralLink } from "../data/mock";
import { affiliate } from "../data/mock";

export function ReferralLinkCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await Clipboard.setStringAsync(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Card style={styles.wrap}>
      <View style={styles.row}>
        <Ionicons name="link" size={16} color={colors.accentSoft} />
        <Text style={styles.label}>YOUR REFERRAL LINK</Text>
      </View>
      <Text style={styles.link} numberOfLines={1}>
        {referralLink}
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={copy}
          style={({ pressed }) => [
            styles.copyBtn,
            copied && { backgroundColor: colors.successMuted, borderColor: colors.success },
            pressed && { opacity: 0.85 },
          ]}
        >
          <Ionicons
            name={copied ? "checkmark" : "copy-outline"}
            size={16}
            color={copied ? colors.success : colors.onAccent}
          />
          <Text style={[styles.copyText, copied && { color: colors.success }]}>
            {copied ? "Copied" : "Copy link"}
          </Text>
        </Pressable>
        <View style={styles.codeChip}>
          <Text style={styles.codeLabel}>CODE</Text>
          <Text style={styles.code}>{affiliate.code}</Text>
        </View>
      </View>
      <Muted style={{ fontSize: font.small, marginTop: spacing.md }}>
        Anyone who subscribes within 30 days of tapping this link is credited to you.
      </Muted>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrap: { borderColor: colors.borderStrong },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  label: {
    color: colors.textFaint,
    fontSize: font.tiny,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  link: { color: colors.text, fontSize: font.h3, fontWeight: "700", marginTop: spacing.md },
  actions: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.lg },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: 11,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  copyText: { color: colors.onAccent, fontWeight: "700", fontSize: font.body },
  codeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.bgInput,
    paddingVertical: 9,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  codeLabel: { color: colors.textFaint, fontSize: font.tiny, fontWeight: "700" },
  code: { color: colors.accentSoft, fontSize: font.body, fontWeight: "800", letterSpacing: 1 },
});
