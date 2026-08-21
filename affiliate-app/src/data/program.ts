/**
 * Affiliate PROGRAM terms.
 *
 * ⚠️ PLACEHOLDER VALUES — I could not reach projectxbasketball.com/affiliates
 * to read the real terms, so these are reasonable defaults for an app-subscription
 * affiliate program. Update them to match your actual program, then the whole app
 * (How-it-works, Earnings math, tiers) stays in sync.
 */

export const program = {
  brand: "Project X",
  productName: "Project X Basketball",
  supportEmail: "rjcuesta17@gmail.com",

  // Commission
  commissionRate: 0.3, // 30% of each referred subscription
  commissionType: "recurring" as "recurring" | "one_time",
  cookieWindowDays: 30,

  // Payouts
  payoutThreshold: 50, // USD — minimum balance before a payout is released
  payoutCadence: "Monthly (net-30)",
  payoutMethods: ["PayPal", "Stripe", "Bank transfer"],
  currency: "USD",

  // Reference monthly price of the product being referred (for projections).
  productMonthlyPrice: 14.99,
} as const;

export type Tier = {
  key: string;
  name: string;
  minReferrals: number;
  commissionRate: number;
  perk: string;
};

// Performance tiers — the more paying referrals, the higher the rate.
export const tiers: Tier[] = [
  { key: "rookie", name: "Rookie", minReferrals: 0, commissionRate: 0.3, perk: "30% recurring" },
  { key: "starter", name: "Starter", minReferrals: 10, commissionRate: 0.35, perk: "35% + bonus assets" },
  { key: "allstar", name: "All-Star", minReferrals: 25, commissionRate: 0.4, perk: "40% + priority payouts" },
  { key: "hof", name: "Hall of Fame", minReferrals: 50, commissionRate: 0.45, perk: "45% + custom code" },
];

export function tierForReferrals(paidReferrals: number): Tier {
  return [...tiers].reverse().find((t) => paidReferrals >= t.minReferrals) ?? tiers[0];
}

export function nextTier(paidReferrals: number): Tier | null {
  return tiers.find((t) => t.minReferrals > paidReferrals) ?? null;
}

// The 3-step "How it works" flow shown on onboarding (mirrors the site section).
export const howItWorks = [
  {
    n: 1,
    title: "Share your link",
    body: "Drop your unique referral link anywhere you talk hoops — bio, stories, group chats, DMs.",
    icon: "share-social" as const,
  },
  {
    n: 2,
    title: "They train with Project X",
    body: "Anyone who taps your link and starts a subscription is tracked to you for 30 days.",
    icon: "basketball" as const,
  },
  {
    n: 3,
    title: "You get paid",
    body: "Earn recurring commission every month they stay subscribed. Cash out once you hit $50.",
    icon: "cash" as const,
  },
];
