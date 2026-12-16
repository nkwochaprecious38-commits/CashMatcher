import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS, FREE } from "@/lib/plans";
import { FAQ } from "@/lib/content";
export const metadata = { title: "Pricing" };
export default function Pricing() {
  return (<>
    <section className="bg-gradient-to-br from-navy-900 to-navy py-16 text-center text-white"><div className="container-x"><h1 className="text-4xl font-extrabold md:text-5xl">Simple, volume-based pricing</h1><p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">Pick the plan that fits the payments you process each month.</p></div></section>
    <section className="container-x -mt-8 pb-16"><div className="grid gap-6 md:grid-cols-4">
      <div className="card flex flex-col"><h2 className="text-xl font-bold text-navy">{FREE.name}</h2><p className="mt-2 text-4xl font-extrabold text-navy">$0</p><p className="mt-2 text-sm text-slate-600">Try the full matching workflow.</p>
        <ul className="my-5 flex-1 space-y-2 text-sm">{["50 payments in total / month", "Rule-based matching", "1 seat"].map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 text-teal" size={16} />{f}</li>)}</ul><Link href="/signup" className="btn-outline">Start free</Link></div>
      {PLANS.map((p) => (<div key={p.id} className={`card flex flex-col ${"popular" in p && p.popular ? "ring-2 ring-amber-brand" : ""}`}>
        {"popular" in p && p.popular && <span className="mb-2 w-fit rounded-full bg-amber-brand px-3 py-0.5 text-xs font-bold text-white">Most popular</span>}
        <h2 className="text-xl font-bold text-navy">{p.name}</h2><p className="mt-2 text-4xl font-extrabold text-navy">${p.price}<span className="text-base font-medium text-slate-500">/mo</span></p><p className="mt-2 text-sm text-slate-600">{p.blurb}</p>
        <ul className="my-5 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-teal" size={16} />{f}</li>)}</ul>
        <Link href={`/signup?plan=${p.id}`} className="btn-primary">Choose {p.name}</Link></div>))}</div>
      <p className="mt-6 text-center text-sm text-slate-500">Checkout is handled by Stripe. Plans activate after payment is verified by our webhook.</p></section>
    <section className="bg-slate-50 py-14"><div className="container-x max-w-3xl"><h2 className="h-section text-center">Pricing FAQ</h2><div className="mt-6 space-y-3">{FAQ.map(([q, a]) => <details key={q} className="card"><summary className="cursor-pointer font-semibold text-navy">{q}</summary><p className="mt-2 text-sm text-slate-600">{a}</p></details>)}</div></div></section></>);
}
