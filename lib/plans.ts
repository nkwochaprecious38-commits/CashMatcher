export type PlanId = "free" | "starter" | "growth" | "scale";
export const PLANS = [
  { id: "starter", name: "Starter", price: 47, payments: 500, seats: 2, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
    blurb: "For small finance teams automating their first remittances.",
    features: ["500 payments matched / month", "CSV bank & invoice import", "Rule-based matching engine", "2 team seats", "Email support"] },
  { id: "growth", name: "Growth", price: 57, payments: 2500, seats: 5, popular: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
    blurb: "For growing teams that need AI help on the hard exceptions.",
    features: ["2,500 payments matched / month", "Everything in Starter", "AI suggestions for unmatched payments", "Multi-invoice (bundled) matching", "5 team seats", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, payments: 10000, seats: 15, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
    blurb: "For high-volume receivables with audit and reporting needs.",
    features: ["10,000 payments matched / month", "Everything in Growth", "Exports & audit trail", "15 team seats", "Onboarding session"] },
] as const;
export const FREE = { id: "free", name: "Free trial", payments: 50, ai: false };
export const limitFor = (plan: string) => (PLANS.find((p) => p.id === plan)?.payments ?? FREE.payments);
export const aiAllowed = (plan: string) => plan === "growth" || plan === "scale";
