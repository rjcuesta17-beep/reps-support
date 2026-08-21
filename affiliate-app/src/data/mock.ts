/**
 * Mock affiliate account + activity.
 *
 * This stands in for a backend. Every field maps cleanly to what a real
 * `affiliates` / `referrals` / `payouts` schema (e.g. Supabase) would return,
 * so wiring a live API later is a drop-in replacement for this module.
 */

export type ReferralStatus = "click" | "trial" | "active" | "canceled";

export type Referral = {
  id: string;
  handle: string; // masked display handle
  status: ReferralStatus;
  date: string; // ISO
  monthlyValue: number; // commission earned per month while active
};

export type Payout = {
  id: string;
  amount: number;
  date: string; // ISO
  method: string;
  status: "paid" | "pending" | "processing";
};

export type EarningsPoint = { label: string; value: number };

export type Affiliate = {
  name: string;
  handle: string;
  email: string;
  code: string;
  joinedAt: string;
  avatarInitials: string;
};

export const affiliate: Affiliate = {
  name: "Your Name",
  handle: "@yourhandle",
  email: "you@example.com",
  code: "HOOPER25",
  joinedAt: "2026-06-01",
  avatarInitials: "YN",
};

export const referralLink = "https://projectxbasketball.com/r/HOOPER25";

// Lifetime + current metrics
export const stats = {
  clicks: 1284,
  trials: 96,
  paidReferrals: 34, // active + canceled that ever paid
  activeReferrals: 28,
  availableBalance: 182.4,
  lifetimeEarnings: 1146.75,
  pendingEarnings: 63.2,
};

// Last 7 months of commission (for the dashboard chart)
export const earningsSeries: EarningsPoint[] = [
  { label: "Feb", value: 42 },
  { label: "Mar", value: 88 },
  { label: "Apr", value: 130 },
  { label: "May", value: 156 },
  { label: "Jun", value: 172 },
  { label: "Jul", value: 205 },
  { label: "Aug", value: 245 },
];

export const referrals: Referral[] = [
  { id: "r1", handle: "guard_mode_23", status: "active", date: "2026-08-19", monthlyValue: 4.5 },
  { id: "r2", handle: "kj.hoops", status: "active", date: "2026-08-17", monthlyValue: 4.5 },
  { id: "r3", handle: "trainwithmalik", status: "trial", date: "2026-08-16", monthlyValue: 0 },
  { id: "r4", handle: "ballislife_07", status: "active", date: "2026-08-12", monthlyValue: 4.5 },
  { id: "r5", handle: "d.rose_fan", status: "canceled", date: "2026-08-05", monthlyValue: 0 },
  { id: "r6", handle: "hooper.szn", status: "active", date: "2026-08-02", monthlyValue: 4.5 },
  { id: "r7", handle: "elite.handles", status: "click", date: "2026-08-01", monthlyValue: 0 },
];

export const payouts: Payout[] = [
  { id: "p1", amount: 205.0, date: "2026-08-01", method: "PayPal", status: "paid" },
  { id: "p2", amount: 172.5, date: "2026-07-01", method: "PayPal", status: "paid" },
  { id: "p3", amount: 156.25, date: "2026-06-01", method: "PayPal", status: "paid" },
];

// Marketing assets affiliates can grab and share.
export type Asset = {
  id: string;
  title: string;
  kind: "Caption" | "Story" | "Reel hook" | "Link";
  body: string;
};

export const assets: Asset[] = [
  {
    id: "a1",
    title: "Bio link",
    kind: "Link",
    body: referralLink,
  },
  {
    id: "a2",
    title: "Short caption",
    kind: "Caption",
    body:
      "The guard development app I actually use 🏀 Ball handling, finishing, and mental reps in one place. Start free 👉 " +
      referralLink,
  },
  {
    id: "a3",
    title: "Reel hook",
    kind: "Reel hook",
    body: "\"POV: you finally stopped guessing how to train and let Project X build your reps for you.\"",
  },
  {
    id: "a4",
    title: "Story CTA",
    kind: "Story",
    body: "Swipe up / link in bio — first week's on me. Train like a pro guard with Project X.",
  },
];
