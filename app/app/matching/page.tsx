import { supabaseServer } from "@/lib/supabase/server";
import MatchingClient from "@/components/app/MatchingClient";
import ReviewButtons from "@/components/app/ReviewRow";
export const metadata = { title: "Matching" };
const usd = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
export default async function Matching() {
  const sb = supabaseServer();
  const { data: ms } = await sb.from("matches").select("*, payments(payer,reference,amount_cents)").order("created_at", { ascending: false }).order("id").limit(100);
  return (<div className="space-y-8"><div><h1 className="text-2xl font-bold text-navy">Matching</h1><p className="text-sm text-slate-600">Upload invoices and bank payments, run the engine, then approve results.</p></div>
    <MatchingClient />
    <div className="card overflow-x-auto"><h2 className="mb-3 font-bold text-navy">Results</h2>
      <table className="w-full min-w-[720px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr><th className="py-2">Payer</th><th>Amount</th><th>Method</th><th>Score</th><th>Notes</th><th></th></tr></thead>
        <tbody>{(ms ?? []).map((m: any) => (<tr key={m.id} className="border-t align-top"><td className="py-2.5 font-medium">{m.payments?.payer}</td><td>{usd(Number(m.payments?.amount_cents ?? 0))}</td><td className="capitalize">{m.method.replace("_", " ")}</td><td>{Math.round(m.confidence * 100)}%</td>
          <td className="max-w-sm text-slate-600">{m.note}{m.ai_suggestion && <span className="mt-1 block rounded bg-amber-50 p-1.5 text-xs text-amber-800">AI suggests {m.ai_suggestion.invoice_number ?? "no invoice"} ({Math.round(m.ai_suggestion.confidence * 100)}%): {m.ai_suggestion.reason}</span>}</td>
          <td>{m.method !== "unmatched" ? <ReviewButtons matchId={m.id} paymentId={m.payment_id} invoiceIds={m.invoice_ids} status={m.status} /> : <span className="text-xs text-slate-500">Manual review</span>}</td></tr>))}
          {!ms?.length && <tr><td colSpan={6} className="py-6 text-center text-slate-500">No results yet.</td></tr>}</tbody></table></div></div>);
}
