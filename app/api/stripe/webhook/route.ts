import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
export const runtime = "nodejs";
// Verifies Stripe's signature, then activates the plan matching the amount paid. A browser redirect never upgrades an account.
const BY_AMOUNT: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "scale" };
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false; const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t, v1 = parts.v1; if (!t || !v1) return false; if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const exp = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return exp.length === v1.length && crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(v1));
}
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, url = process.env.NEXT_PUBLIC_SUPABASE_URL, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !svc) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text(); if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const evt = JSON.parse(raw);
  if (evt.type === "checkout.session.completed") {
    const s = evt.data.object; const uid = s.client_reference_id; const plan = BY_AMOUNT[s.amount_total];
    if (s.payment_status === "paid" && uid && plan) {
      const admin = createClient(url, svc, { auth: { persistSession: false } });
      const { error: e1 } = await admin.from("subscriptions").insert({ user_id: uid, plan, stripe_session_id: s.id, amount_total: s.amount_total });
      if (!e1 || e1.code === "23505") {
        await admin.from("profiles").update({ plan, plan_activated_at: new Date().toISOString(), stripe_customer_id: s.customer ?? null }).eq("id", uid);
        await admin.from("notifications").insert({ user_id: uid, title: "Plan activated", body: `Your ${plan} plan is now active.` });
      }
    }
  }
  return NextResponse.json({ received: true });
}
