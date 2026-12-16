import { supabaseServer } from "@/lib/supabase/server";
import { PLANS, limitFor } from "@/lib/plans";
export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: { paid?: string } }) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: prof } = await sb.from("profiles").select("plan,plan_activated_at").single();
  const { data: subs } = await sb.from("subscriptions").select("*").order("created_at", { ascending: false });
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { data: use } = await sb.from("usage_events").select("quantity").eq("kind", "payment_matched").gte("created_at", start.toISOString());
  const used = (use ?? []).reduce((s, r) => s + r.quantity, 0); const plan = prof?.plan ?? "free"; const limit = limitFor(plan);
  return (<div className="space-y-8"><h1 className="text-2xl font-bold text-navy">Billing</h1>
    {searchParams.paid && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Thanks. Your plan will activate as soon as Stripe confirms the payment (usually within a minute). Refresh to check.</p>}
    <div className="card"><p className="text-sm text-slate-500">Current plan</p><p className="text-2xl font-bold capitalize text-navy">{plan}</p>
      <div className="mt-4"><div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div><p className="mt-1 text-xs text-slate-500">{used} of {limit.toLocaleString()} payments used this month</p></div></div>
    <div className="grid gap-5 md:grid-cols-3">{PLANS.map((p) => (<div key={p.id} className="card"><h2 className="font-bold text-navy">{p.name}</h2><p className="text-3xl font-extrabold text-navy">${p.price}<span className="text-sm font-medium text-slate-500">/mo</span></p><p className="mt-1 text-sm text-slate-600">{p.payments.toLocaleString()} payments / month</p>
      {plan === p.id ? <p className="mt-4 text-sm font-semibold text-teal-600">Current plan</p> : <a className="btn-primary mt-4 w-full" href={`${p.link}?client_reference_id=${user?.id}&prefilled_email=${encodeURIComponent(user?.email ?? "")}`}>Upgrade to {p.name}</a>}</div>))}</div>
    <div className="card"><h2 className="font-bold text-navy">Payment history</h2><ul className="mt-3 divide-y text-sm">{(subs ?? []).map((s) => <li key={s.id} className="flex justify-between py-2"><span className="capitalize">{s.plan}</span><span>{(Number(s.amount_total) / 100).toFixed(2)} · {new Date(s.created_at).toLocaleDateString()}</span></li>)}{!subs?.length && <li className="py-2 text-slate-500">No payments recorded.</li>}</ul></div></div>);
}
