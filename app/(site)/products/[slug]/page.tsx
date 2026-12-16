import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { MODULES, AREAS } from "@/lib/content";
export const generateStaticParams = () => MODULES.map((m) => ({ slug: m.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { const m = MODULES.find((x) => x.slug === params.slug); return { title: m?.name ?? "Product" }; }
export default function Product({ params }: { params: { slug: string } }) {
  const m = MODULES.find((x) => x.slug === params.slug); if (!m) notFound();
  const area = AREAS.find((a) => a.id === m.area)!; const related = MODULES.filter((x) => x.area === m.area && x.slug !== m.slug);
  const live = m.slug === "cash-application";
  return (<>
    <section className="bg-gradient-to-br from-navy-900 to-navy text-white"><div className="container-x py-16 md:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-50">{area.name}</p>
      <h1 className="mt-2 text-4xl font-extrabold md:text-5xl">{m.name}</h1><p className="mt-4 max-w-2xl text-xl text-slate-200">{m.tag}</p>
      <div className="mt-8 flex gap-3"><Link href="/signup" className="btn-primary">Start free</Link><Link href="/contact" className="btn border-2 border-white/40 text-white hover:bg-white/10">Talk to us</Link></div></div></section>
    <section className="container-x grid gap-10 py-16 lg:grid-cols-2"><div><h2 className="h-section">What it does</h2><p className="mt-4 text-slate-700">{m.desc}</p>
      {!live && <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Status: this module is on the product roadmap. Cash Application is the live workflow today.</p>}</div>
      <ul className="grid gap-3 sm:grid-cols-2">{m.features.map((f) => <li key={f} className="card flex gap-2 text-sm"><Check className="mt-0.5 shrink-0 text-teal" size={16} />{f}</li>)}</ul></section>
    <section className="bg-slate-50 py-16"><div className="container-x"><h2 className="h-section text-center">How it works</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-4">{m.steps.map(([t, d], i) => <div key={t} className="card"><span className="grid h-9 w-9 place-items-center rounded-full bg-navy font-bold text-white">{i + 1}</span><h3 className="mt-3 font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}</div></div></section>
    <section className="container-x py-16"><h2 className="h-section text-center">KPIs you can track</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{m.kpis.map(([t, d]) => <div key={t} className="card text-center"><p className="text-xl font-bold text-brand">{t}</p><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}</div></section>
    {related.length > 0 && <section className="bg-slate-50 py-14"><div className="container-x"><h2 className="text-2xl font-bold text-navy">More in {area.name}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{related.map((r) => <Link key={r.slug} href={`/products/${r.slug}`} className="card hover:-translate-y-1 transition"><h3 className="font-bold text-navy">{r.name}</h3><p className="mt-1 text-sm text-slate-600">{r.tag}</p></Link>)}</div></div></section>}
  </>);
}
