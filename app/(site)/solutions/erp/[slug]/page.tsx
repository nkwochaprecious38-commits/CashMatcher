import Link from "next/link";
import { notFound } from "next/navigation";
import { ERPS } from "@/lib/content";
export const generateStaticParams = () => ERPS.map((e) => ({ slug: e.slug }));
export default function Erp({ params }: { params: { slug: string } }) {
  const e = ERPS.find((x) => x.slug === params.slug); if (!e) notFound();
  return (<><section className="bg-gradient-to-br from-navy-900 to-navy py-20 text-white"><div className="container-x"><p className="text-sm font-semibold uppercase text-teal-50">ERP integrations</p><h1 className="mt-2 text-4xl font-extrabold md:text-5xl">CashMatcher for {e.name}</h1><p className="mt-4 max-w-2xl text-xl text-slate-200">{e.d}</p><Link href="/signup" className="btn-primary mt-8">Start free</Link></div></section>
    <section className="container-x py-16"><h2 className="h-section">How the workflow runs</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-4">{[["Export", `Export open invoices from ${e.name} as CSV.`], ["Import", "Upload them with your bank file to CashMatcher."], ["Match", "Review and approve proposed matches."], ["Return", `Export applied cash and load it back into ${e.name}.`]].map(([t, d], i) => <li key={t} className="card"><span className="grid h-9 w-9 place-items-center rounded-full bg-navy font-bold text-white">{i + 1}</span><h3 className="mt-3 font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></li>)}</ol>
      <p className="mt-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">Direct API connectors for {e.name} are not available yet. The file-based workflow above works today.</p></section></>);
}
