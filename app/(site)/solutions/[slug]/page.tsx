import Link from "next/link";
import { notFound } from "next/navigation";
import { SEGMENTS, INDUSTRIES } from "@/lib/content";
export const generateStaticParams = () => SEGMENTS.map((s) => ({ slug: s.slug }));
export default function Segment({ params }: { params: { slug: string } }) {
  const s = SEGMENTS.find((x) => x.slug === params.slug); if (!s) notFound();
  return (<><section className="bg-gradient-to-br from-navy-900 to-navy py-20 text-white"><div className="container-x"><p className="text-sm font-semibold uppercase text-teal-50">Solutions</p><h1 className="mt-2 text-4xl font-extrabold md:text-5xl">{s.name}</h1><p className="mt-4 max-w-2xl text-xl text-slate-200">{s.d}</p><Link href="/signup" className="btn-primary mt-8">Start free</Link></div></section>
    <section className="container-x py-16"><h2 className="h-section">What teams like yours need</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{[["Fewer manual touches", "Automate the exact matches and focus on exceptions."], ["Control and audit", "Every match has a score, an approver and a timestamp."], ["Room to grow", "Move up plans as payment volume increases."]].map(([t, d]) => <div key={t} className="card"><h3 className="font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p></div>)}</div>
      <h2 className="h-section mt-16">Industries</h2><div className="mt-6 flex flex-wrap gap-3">{INDUSTRIES.map((i) => <span key={i} className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-navy">{i}</span>)}</div></section></>);
}
