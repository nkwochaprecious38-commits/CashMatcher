"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { parseCSV, num } from "@/lib/csv";
const toC = (s: string) => Math.round(num(s) * 100);
export default function MatchingClient() {
  const r = useRouter(); const [inv, setInv] = useState<any[]>([]); const [pay, setPay] = useState<any[]>([]); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [res, setRes] = useState<string>("");
  const read = (kind: "inv" | "pay") => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return; setErr(""); const rows = parseCSV(await f.text());
    if (kind === "inv") { const out = rows.map((x) => ({ number: x.invoice_number || x.number || x.invoice, customer: x.customer || x.customer_name, amount_cents: toC(x.amount || x.total), due_date: x.due_date })); if (out.some((o) => !o.number || !o.customer)) return setErr("Invoice CSV needs columns: invoice_number, customer, amount."); setInv(out); }
    else { const out = rows.map((x) => ({ reference: x.reference || x.memo || x.description || "", payer: x.payer || x.customer || x.name || "", amount_cents: toC(x.amount), received_on: x.date || x.received_on })); if (out.some((o) => o.amount_cents <= 0)) return setErr("Payment CSV needs a positive amount on every row: reference, payer, amount, date."); setPay(out); }
  };
  async function run() {
    setBusy(true); setErr(""); setRes("");
    const resp = await fetch("/api/match", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ invoices: inv, payments: pay }) });
    const j = await resp.json(); setBusy(false);
    if (!resp.ok) return setErr(j.error ?? "Matching failed."); setRes(`Done: ${j.matched} of ${j.total} payments matched${j.ai ? " (AI assisted on exceptions)" : ""}.`); r.refresh();
  }
  const tpl = (name: string, text: string) => `data:text/csv;charset=utf-8,${encodeURIComponent(text)}`;
  return (<div className="space-y-6"><div className="grid gap-5 md:grid-cols-2">
    <div className="card"><h2 className="font-bold text-navy">1. Open invoices (CSV)</h2><p className="mt-1 text-xs text-slate-500">Columns: invoice_number, customer, amount, due_date</p><input type="file" accept=".csv" onChange={read("inv")} className="mt-3 text-sm" /><p className="mt-2 text-sm text-slate-600">{inv.length} rows loaded</p><a className="text-xs font-semibold text-brand" download="invoices-template.csv" href={tpl("i", "invoice_number,customer,amount,due_date\nINV-2031,Northwind Traders,12400.00,2026-01-15\nINV-2044,Contoso Ltd,1180.50,2026-01-20\nINV-2047,Contoso Ltd,2000.00,2026-01-22\n")}>Download template</a></div>
    <div className="card"><h2 className="font-bold text-navy">2. Bank payments (CSV)</h2><p className="mt-1 text-xs text-slate-500">Columns: reference, payer, amount, date</p><input type="file" accept=".csv" onChange={read("pay")} className="mt-3 text-sm" /><p className="mt-2 text-sm text-slate-600">{pay.length} rows loaded</p><a className="text-xs font-semibold text-brand" download="payments-template.csv" href={tpl("p", "reference,payer,amount,date\nPayment for INV-2031,Northwind Traders,12400.00,2026-01-16\nWIRE 8842,Contoso,3180.50,2026-01-18\n")}>Download template</a></div></div>
    {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}{res && <p className="rounded-lg bg-teal-50 p-3 text-sm text-teal-600">{res}</p>}
    <button disabled={busy || !pay.length} onClick={run} className="btn-primary disabled:opacity-50">{busy ? "Matching…" : "Run matching"}</button></div>);
}
