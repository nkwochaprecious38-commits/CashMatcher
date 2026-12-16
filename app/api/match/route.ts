import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { matchPayments, type Invoice, type Payment } from "@/lib/matching";
import { limitFor, aiAllowed } from "@/lib/plans";

const cents = z.number().int().nonnegative().max(1e12);
const body = z.object({
  invoices: z.array(z.object({ number: z.string().min(1).max(60), customer: z.string().min(1).max(160), amount_cents: cents, due_date: z.string().optional() })).max(5000),
  payments: z.array(z.object({ reference: z.string().max(300), payer: z.string().max(160), amount_cents: cents.refine((n) => n > 0), received_on: z.string().optional() })).min(1).max(5000),
});
const aiSchema = z.object({ invoice_number: z.string().nullable(), confidence: z.number().min(0).max(1), reason: z.string().max(300) });

async function aiSuggest(pay: Payment, open: Invoice[]) {
  const key = process.env.GEMINI_API_KEY; if (!key) return null;
  const list = open.slice(0, 40).map((i) => ({ number: i.number, customer: i.customer, open: i.open_cents / 100 }));
  const prompt = `You help a receivables clerk. Choose which open invoice this payment most likely settles, or null if none is plausible. Payment: ${JSON.stringify({ payer: pay.payer, reference: pay.reference, amount: pay.amount_cents / 100 })}. Open invoices: ${JSON.stringify(list)}. Only use an invoice number from the list.`;
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL ?? "gemini-2.0-flash"}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: { invoice_number: { type: "STRING", nullable: true }, confidence: { type: "NUMBER" }, reason: { type: "STRING" } }, required: ["invoice_number", "confidence", "reason"] } } }) });
    if (!r.ok) return null;
    const j = await r.json(); const parsed = aiSchema.safeParse(JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text ?? "null"));
    if (!parsed.success) return null;
    if (parsed.data.invoice_number && !open.some((i) => i.number === parsed.data.invoice_number)) return null; // reject hallucinated numbers
    return parsed.data;
  } catch { return null; }
}

export async function POST(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid data: check columns and amounts." }, { status: 400 });
  const { data: prof } = await sb.from("profiles").select("plan").eq("id", user.id).single(); const plan = prof?.plan ?? "free";
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { data: used } = await sb.from("usage_events").select("quantity").eq("kind", "payment_matched").gte("created_at", start.toISOString());
  const usedN = (used ?? []).reduce((s, r) => s + r.quantity, 0); const limit = limitFor(plan);
  if (usedN + parsed.data.payments.length > limit) return NextResponse.json({ error: `This batch exceeds your monthly limit (${usedN}/${limit} used). Upgrade on the Billing page.` }, { status: 402 });

  const invRows = parsed.data.invoices.map((i) => ({ user_id: user.id, number: i.number, customer: i.customer, amount_cents: i.amount_cents, open_cents: i.amount_cents, due_date: i.due_date || null }));
  let invoices: Invoice[] = [];
  if (invRows.length) { const { data, error } = await sb.from("invoices").insert(invRows).select(); if (error) return NextResponse.json({ error: error.message }, { status: 500 }); invoices = data.map((d) => ({ id: d.id, number: d.number, customer: d.customer, amount_cents: Number(d.amount_cents), open_cents: Number(d.open_cents) })); }
  const { data: existing } = await sb.from("invoices").select("*").gt("open_cents", 0).eq("status", "open"); // include previously imported open invoices
  const pool: Invoice[] = [...new Map([...(existing ?? []).map((d) => [d.id, { id: d.id, number: d.number, customer: d.customer, amount_cents: Number(d.amount_cents), open_cents: Number(d.open_cents) } as Invoice] as const), ...invoices.map((i) => [i.id, i] as const)]).values()];
  const payRows = parsed.data.payments.map((p) => ({ user_id: user.id, reference: p.reference, payer: p.payer, amount_cents: p.amount_cents, received_on: p.received_on || null }));
  const { data: payData, error: pe } = await sb.from("payments").insert(payRows).select(); if (pe) return NextResponse.json({ error: pe.message }, { status: 500 });
  const payments: Payment[] = payData.map((d) => ({ id: d.id, reference: d.reference ?? "", payer: d.payer ?? "", amount_cents: Number(d.amount_cents) }));
  const results = matchPayments(payments, pool);

  const useAI = aiAllowed(plan) && !!process.env.GEMINI_API_KEY; let aiUsed = 0;
  const matchRows = [] as any[];
  for (const r of results) {
    let ai: any = null;
    if (r.method === "unmatched" && useAI && aiUsed < 25) { const taken = new Set(results.flatMap((x) => x.invoice_ids)); ai = await aiSuggest(payments.find((p) => p.id === r.payment_id)!, pool.filter((i) => !taken.has(i.id))); aiUsed++; }
    matchRows.push({ user_id: user.id, payment_id: r.payment_id, invoice_ids: r.invoice_ids, method: r.method, confidence: r.confidence, difference_cents: r.difference_cents, note: r.note, ai_suggestion: ai });
  }
  const { error: me } = await sb.from("matches").insert(matchRows); if (me) return NextResponse.json({ error: me.message }, { status: 500 });
  await sb.from("payments").update({ status: "review" }).in("id", payments.map((p) => p.id));
  await sb.from("usage_events").insert({ user_id: user.id, kind: "payment_matched", quantity: payments.length });
  const matched = results.filter((r) => r.method !== "unmatched").length;
  await sb.from("notifications").insert({ user_id: user.id, title: "Matching run complete", body: `${matched} of ${payments.length} payments matched. ${payments.length - matched} need review.` });
  return NextResponse.json({ ok: true, total: payments.length, matched, ai: useAI });
}
