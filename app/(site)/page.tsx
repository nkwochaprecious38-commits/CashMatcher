import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HeroIllustration, Flow } from "@/components/Illustrations";
import { AREAS, MODULES, INDUSTRIES, ERPS, RESOURCES, FAQ } from "@/lib/content";
import { PLANS } from "@/lib/plans";
import HomeTabs from "@/components/HomeTabs";

export default function Home() {
  return (<>
    {/* 1 Hero */}
    <section className="bg-gradient-to-br from-navy-900 via-navy to-navy-700 text-white">
      <div className="container-x grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-semibold text-teal-50">Cash application, automated</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Every payment matched to the right invoice.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">CashMatcher reads your bank lines and open invoices, proposes the match, and leaves your team only the exceptions worth a human look.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/signup" className="btn-primary">Start free <ArrowRight className="ml-2" size={18} /></Link><Link href="/pricing" className="btn border-2 border-white/40 text-white hover:bg-white/10">See pricing</Link></div>
          <p className="mt-4 text-sm text-slate-300">Free trial includes 50 payments. No card required.</p>
        </div>
        <div className="rounded-3xl bg-white/5 p-3"><HeroIllustration /></div>
      </div>
    </section>

    {/* 2 Platform areas */}
    <section className="container-x py-16">
      <h2 className="h-section text-center">One platform for the office of the CFO</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Start where cash hurts most and expand across receivables, payables, close and treasury.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((a, i) => (<Link key={a.id} href={`/products/${MODULES.find((m) => m.area === a.id)!.slug}`} className="card group transition hover:-translate-y-1">
          <div className={`mb-4 h-1.5 w-12 rounded ${["bg-teal", "bg-amber-brand", "bg-brand", "bg-navy", "bg-teal", "bg-amber-brand"][i]}`} />
          <h3 className="text-xl font-bold text-navy">{a.name}</h3><p className="mt-2 text-sm text-slate-600">{a.blurb}</p>
          <p className="mt-4 text-sm font-semibold text-brand">{MODULES.filter((m) => m.area === a.id).length} modules <ArrowRight className="inline" size={14} /></p></Link>))}
      </div>
    </section>

    {/* 3 Who it is for */}
    <section className="bg-slate-50 py-12"><div className="container-x text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Built for finance teams that live in spreadsheets today</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{["AR teams", "Controllers", "Credit managers", "Treasury", "Shared services", "Finance ops"].map((t) => <span key={t} className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-navy">{t}</span>)}</div></div></section>

    {/* 4 Capabilities */}
    <section className="container-x py-16">
      <h2 className="h-section text-center">Automation you can inspect, not a black box</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-4">{[["6", "matching signals", "reference, amount, payer, bundles, shorts, overs"], ["4", "plan tiers", "free trial to high-volume"], ["16", "product modules", "across six finance areas"], ["100%", "human approval", "nothing posts without review"]].map(([n, l, d]) => (
        <div key={l} className="card text-center"><p className="text-5xl font-extrabold text-brand">{n}</p><p className="mt-2 font-bold text-navy">{l}</p><p className="mt-1 text-sm text-slate-600">{d}</p></div>))}</div>
    </section>

    {/* 5 Agentic orchestration + module tabs */}
    <section id="how" className="bg-navy-50 bg-navy/5 py-16"><div className="container-x">
      <h2 className="h-section text-center">Intelligent automation, end to end</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Deterministic rules do the exact work. AI helps with the ambiguous cases. You approve the result.</p>
      <div className="mx-auto mt-8 max-w-4xl"><Flow /></div>
      <HomeTabs />
    </div></section>

    {/* 6 Pricing banner */}
    <section className="container-x py-16"><div className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal to-brand p-10 text-white md:p-14">
      <h2 className="text-3xl font-bold md:text-4xl">Pay for the volume you process</h2>
      <p className="mt-3 max-w-2xl text-white/90">Simple monthly plans from $47. Upgrade when your payment volume grows; the free trial covers your first 50 payments.</p>
      <Link href="/pricing" className="btn mt-6 bg-white text-navy hover:bg-slate-100">Compare plans</Link></div></section>

    {/* 7 Outcomes */}
    <section className="bg-slate-50 py-16"><div className="container-x">
      <h2 className="h-section text-center">Measure what matters</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">CashMatcher tracks these KPIs from your own data so improvements are visible, not promised.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{MODULES.filter((m) => m.area === "order-to-cash").flatMap((m) => m.kpis.slice(0, 1).map((k) => ({ m, k }))).map(({ m, k }) => (
        <div key={m.slug} className="card"><p className="text-xs font-bold uppercase tracking-wider text-teal">{m.name}</p><p className="mt-2 text-xl font-bold text-navy">{k[0]}</p><p className="mt-1 text-sm text-slate-600">{k[1]}</p></div>))}</div></div></section>

    {/* 8 Industries */}
    <section className="container-x py-16">
      <h2 className="h-section text-center">Designed for how your industry gets paid</h2>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{INDUSTRIES.map((i) => <div key={i} className="rounded-xl border border-slate-200 bg-white px-5 py-6 text-center font-semibold text-navy shadow-card">{i}</div>)}</div></section>

    {/* 9 ERP */}
    <section className="bg-navy-900 py-16 text-white"><div className="container-x">
      <h2 className="text-center text-3xl font-bold md:text-4xl">Works with the systems you already run</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-300">Import CSV exports from your ERP and bank, and export results back. Native connectors are planned, not yet released.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ERPS.map((e) => <Link key={e.slug} href={`/solutions/erp/${e.slug}`} className="rounded-2xl border border-white/15 bg-white/5 p-6 hover:bg-white/10"><p className="text-xl font-bold">{e.name}</p><p className="mt-2 text-sm text-slate-300">{e.d}</p></Link>)}</div></div></section>

    {/* 10 AI in action */}
    <section className="container-x py-16">
      <h2 className="h-section text-center">AI where it helps, rules where it must be exact</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="card"><h3 className="text-xl font-bold text-navy">Deterministic engine</h3><ul className="mt-4 space-y-2 text-sm text-slate-700">{["Invoice numbers in remittance text", "Exact amount plus payer similarity", "Bundles that sum to the payment", "Short-pay and over-pay flags", "Integer-cent arithmetic, no rounding drift"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-teal" size={16} />{t}</li>)}</ul></div>
        <div className="card"><h3 className="text-xl font-bold text-navy">AI assistant (Growth &amp; Scale)</h3><ul className="mt-4 space-y-2 text-sm text-slate-700">{["Reads messy payer names and memos", "Suggests the most likely open invoice", "Explains its reasoning in one sentence", "Returns validated, structured output", "Never posts without your approval"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-amber-brand" size={16} />{t}</li>)}</ul></div></div></section>

    {/* 11 Implementation */}
    <section className="bg-slate-50 py-16"><div className="container-x">
      <h2 className="h-section text-center">From signup to first match in an afternoon</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-4">{[["1", "Create account", "Sign up with email in under a minute."], ["2", "Import data", "Upload invoice and bank CSVs using our templates."], ["3", "Run matching", "Review scores and approve in bulk."], ["4", "Export & repeat", "Send applied cash to your ERP."]].map(([n, t, d]) => (
        <div key={n} className="card"><span className="grid h-10 w-10 place-items-center rounded-full bg-navy font-bold text-white">{n}</span><h3 className="mt-4 font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>))}</div></div></section>

    {/* 12 Plans */}
    <section className="container-x py-16"><h2 className="h-section text-center">Plans</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">{PLANS.map((p) => (<div key={p.id} className={`card ${"popular" in p && p.popular ? "ring-2 ring-amber-brand" : ""}`}><h3 className="text-xl font-bold text-navy">{p.name}</h3><p className="mt-2 text-4xl font-extrabold text-navy">${p.price}<span className="text-base font-medium text-slate-500">/mo</span></p><p className="mt-2 text-sm text-slate-600">{p.blurb}</p><Link href="/pricing" className="btn-outline mt-5 w-full">View plan</Link></div>))}</div></section>

    {/* 13 Resources */}
    <section className="bg-slate-50 py-16"><div className="container-x">
      <div className="flex items-end justify-between"><h2 className="h-section">Learn the playbook</h2><Link href="/resources" className="text-sm font-semibold text-brand">All resources →</Link></div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{RESOURCES.slice(0, 3).map((r) => <div key={r.title} className="card"><p className="text-xs font-bold uppercase text-teal">{r.type}</p><h3 className="mt-2 font-bold text-navy">{r.title}</h3><p className="mt-1 text-sm text-slate-600">{r.d}</p></div>)}</div></div></section>

    {/* 14 FAQ */}
    <section className="container-x max-w-3xl py-16"><h2 className="h-section text-center">Questions, answered</h2>
      <div className="mt-8 space-y-3">{FAQ.map(([q, a]) => <details key={q} className="card group"><summary className="cursor-pointer font-semibold text-navy">{q}</summary><p className="mt-3 text-sm text-slate-600">{a}</p></details>)}</div></section>

    {/* 15 CTA */}
    <section className="bg-gradient-to-r from-navy to-navy-700 py-16 text-center text-white"><div className="container-x">
      <h2 className="text-3xl font-bold md:text-4xl">Stop matching payments by hand</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-200">Create a free account and run your first batch today.</p>
      <Link href="/signup" className="btn-primary mt-6">Start free</Link></div></section>
  </>);
}
