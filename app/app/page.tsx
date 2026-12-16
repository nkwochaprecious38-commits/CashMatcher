import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { limitFor } from "@/lib/plans";
import { BarChart } from "@/components/app/Charts";
export const metadata = { title: "Dashboard" };
const usd = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
export default async function Dashboard() {
  const sb = supabaseServer();
  const monthStart = new Date(); monthStart.setUTCDate(1); monthStart.setUTCHours(0, 0, 0, 0);
  const [prof, inv, pay, mat, use, notes] = await Promise.all([
    sb.from("profiles").select("plan,full_name").single(), sb.from("invoices").select("open_cents,status"), sb.from("payments").select("amount_cents,status"),
    sb.from("matches").select("method,status"), sb.from("usage_events").select("quantity").eq("kind", "payment_matched").gte("created_at", monthStart.toISOString()),
    sb.from("notifications").select("id,title,body,created_at").order("created_at", { ascending: false }).limit(5)]);
  const plan = prof.data?.plan ?? "free"; const used = (use.data ?? []).reduce((s, r) => s + r.quantity, 0); const limit = limitFor(plan);
  const openC = (inv.data ?? []).reduce((s, r) => s + Number(r.open_cents), 0); const unappliedC = (pay.data ?? []).filter((p) => p.status !== "applied").reduce((s, r) => s + Number(r.amount_cents), 0);
  const ms = mat.data ?? []; const auto = ms.filter((m) => m.method !== "unmatched").length; const rate = ms.length ? Math.round((auto / ms.length) * 100) : 0;
  const byMethod = Object.entries(ms.reduce<Record<string, number>>((a, m) => ((a[m.method] = (a[m.method] ?? 0) + 1), a), {})).map(([name, value]) => ({ name: name.replace("_", " "), value }));
  const stats = [["Open receivables", usd(openC)], ["Unapplied cash", usd(unappliedC)], ["Auto-match rate", `${rate}%`], ["Payments this month", `${used} / ${limit.toLocaleString()}`]];
  return (<div className="space-y-8"><div><h1 className="text-2xl font-bold text-navy">Hello{prof.data?.full_name ? `, ${prof.data.full_name.split(" ")[0]}` : ""}</h1><p className="text-sm text-slate-600">Here is where your receivables stand.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([l, v]) => <div key={l} className="card"><p className="text-xs font-semibold uppercase text-slate-500">{l}</p><p className="mt-2 text-2xl font-bold text-navy">{v}</p></div>)}</div>
    {used >= limit && <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">You have reached your monthly limit. <Link className="font-semibold underline" href="/app/billing">Upgrade your plan</Link>.</div>}
    <div className="grid gap-6 lg:grid-cols-3"><div className="card lg:col-span-2"><h2 className="font-bold text-navy">Matches by method</h2>{byMethod.length ? <BarChart data={byMethod} /> : <p className="mt-4 text-sm text-slate-500">No matches yet. <Link className="font-semibold text-brand" href="/app/matching">Run your first match</Link>.</p>}</div>
      <div className="card"><h2 className="font-bold text-navy">Notifications</h2><ul className="mt-3 space-y-3">{(notes.data ?? []).map((n) => <li key={n.id} className="text-sm"><p className="font-semibold text-navy">{n.title}</p><p className="text-slate-600">{n.body}</p></li>)}</ul></div></div></div>);
}
