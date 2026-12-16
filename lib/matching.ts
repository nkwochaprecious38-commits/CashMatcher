// Deterministic cash-application engine. All money maths is done in integer cents.
export type Invoice = { id: string; number: string; customer: string; amount_cents: number; open_cents: number };
export type Payment = { id: string; reference: string; payer: string; amount_cents: number };
export type MatchResult = {
  payment_id: string; invoice_ids: string[]; method: "exact_reference" | "reference_partial" | "amount_payer" | "bundle" | "unmatched";
  confidence: number; note: string; difference_cents: number;
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const tokens = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2 && !["inc", "llc", "ltd", "corp", "the", "and", "co"].includes(t));
function payerSim(a: string, b: string) {
  const A = new Set(tokens(a)), B = new Set(tokens(b)); if (!A.size || !B.size) return 0;
  let n = 0; A.forEach((t) => B.has(t) && n++); return n / Math.max(A.size, B.size);
}
function subsets(items: Invoice[], target: number, maxSize = 4): Invoice[] | null {
  const pool = items.slice(0, 18); let found: Invoice[] | null = null;
  const go = (start: number, chosen: Invoice[], sum: number) => {
    if (found) return;
    if (sum === target && chosen.length > 1) { found = [...chosen]; return; }
    if (chosen.length >= maxSize || sum > target) return;
    for (let i = start; i < pool.length; i++) go(i + 1, [...chosen, pool[i]], sum + pool[i].open_cents);
  };
  go(0, [], 0); return found;
}
export function matchPayments(payments: Payment[], invoices: Invoice[]): MatchResult[] {
  const used = new Set<string>(); const out: MatchResult[] = [];
  const free = () => invoices.filter((i) => !used.has(i.id) && i.open_cents > 0);
  for (const p of payments) {
    const ref = norm(p.reference), avail = free();
    // 1. Invoice number found in the remittance reference
    const refHits = avail.filter((i) => norm(i.number).length >= 3 && ref.includes(norm(i.number)));
    const refSum = refHits.reduce((s, i) => s + i.open_cents, 0);
    if (refHits.length && refSum === p.amount_cents) {
      refHits.forEach((i) => used.add(i.id));
      out.push({ payment_id: p.id, invoice_ids: refHits.map((i) => i.id), method: refHits.length > 1 ? "bundle" : "exact_reference", confidence: 0.99, difference_cents: 0, note: `Reference cites ${refHits.map((i) => i.number).join(", ")}; amount equals open balance.` });
      continue;
    }
    if (refHits.length) {
      const diff = p.amount_cents - refSum; refHits.forEach((i) => used.add(i.id));
      out.push({ payment_id: p.id, invoice_ids: refHits.map((i) => i.id), method: "reference_partial", confidence: 0.8, difference_cents: diff, note: `Reference cites ${refHits.map((i) => i.number).join(", ")} but amount differs by ${(diff / 100).toFixed(2)} (short-pay / over-pay). Review.` });
      continue;
    }
    // 2. Same amount + similar payer
    const cand = avail.filter((i) => i.open_cents === p.amount_cents).map((i) => ({ i, s: payerSim(i.customer, p.payer) })).sort((a, b) => b.s - a.s);
    if (cand.length && cand[0].s >= 0.5) {
      used.add(cand[0].i.id);
      out.push({ payment_id: p.id, invoice_ids: [cand[0].i.id], method: "amount_payer", confidence: cand.length > 1 && cand[1].s === cand[0].s ? 0.7 : 0.9, difference_cents: 0, note: `Amount matches ${cand[0].i.number} and payer name is similar.` });
      continue;
    }
    // 3. Bundle: several open invoices of the same payer sum to the payment
    const mine = avail.filter((i) => payerSim(i.customer, p.payer) >= 0.5);
    const set = mine.length > 1 ? subsets(mine, p.amount_cents) : null;
    if (set) {
      set.forEach((i) => used.add(i.id));
      out.push({ payment_id: p.id, invoice_ids: set.map((i) => i.id), method: "bundle", confidence: 0.85, difference_cents: 0, note: `Payment equals the sum of ${set.map((i) => i.number).join(" + ")}.` });
      continue;
    }
    out.push({ payment_id: p.id, invoice_ids: [], method: "unmatched", confidence: 0, difference_cents: p.amount_cents, note: "No deterministic match found." });
  }
  return out;
}
