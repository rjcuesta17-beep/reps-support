import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { Card, SectionTitle, Muted, Pill } from "../components/ui";
import { ReferralLinkCard } from "../components/ReferralLinkCard";
import { colors, spacing, font, radius } from "../theme";
import { assets, Asset } from "../data/mock";

function AssetCard({ asset }: { asset: Asset }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(asset.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Card style={{ marginBottom: spacing.md }}>
      <View style={styles.assetHead}>
        <Text style={styles.assetTitle}>{asset.title}</Text>
        <Pill label={asset.kind} tone="neutral" />
      </View>
      <Text style={styles.assetBody}>{asset.body}</Text>
      <Pressable
        onPress={copy}
        style={({ pressed }) => [styles.copyRow, pressed && { opacity: 0.7 }]}
      >
        <Ionicons
          name={copied ? "checkmark" : "copy-outline"}
          size={16}
          color={copied ? colors.success : colors.accentSoft}
        />
        <Text style={[styles.copyLabel, copied && { color: colors.success }]}>
          {copied ? "Copied to clipboard" : "Copy"}
        </Text>
      </Pressable>
    </Card>
  );
}

export function ResourcesScreen() {
  return (
    <Screen title="Share kit" subtitle="Ready-to-post captions, hooks, and your link.">
      <ReferralLinkCard />
      <View style={{ height: spacing.xxl }} />
      <SectionTitle>Swipe copy</SectionTitle>
      <Muted style={{ marginBottom: spacing.lg, fontSize: font.small }}>
        Tap copy, paste into your post, and add your own voice. Your link is baked in.
      </Muted>
      {assets.map((a) => (
        <AssetCard key={a.id} asset={a} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  assetHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  assetTitle: { color: colors.text, fontSize: font.h3, fontWeight: "700" },
  assetBody: { color: colors.textMuted, fontSize: font.body, lineHeight: 22 },
  copyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  copyLabel: { color: colors.accentSoft, fontWeight: "700", fontSize: font.body },
});
