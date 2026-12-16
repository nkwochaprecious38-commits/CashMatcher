import Link from "next/link";
import Logo from "./Logo";
import { AREAS, MODULES } from "@/lib/content";
export default function Footer() {
  const col = (t: string, links: [string, string][]) => (<div><p className="mb-3 text-sm font-bold text-white">{t}</p><ul className="space-y-2">{links.map(([l, h]) => <li key={h + l}><Link className="text-sm text-slate-300 hover:text-white" href={h}>{l}</Link></li>)}</ul></div>);
  return (<footer className="bg-navy-900 text-slate-300">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-6">
      <div className="md:col-span-2"><div className="inline-block rounded-xl bg-white p-3"><Logo h={40} /></div>
        <p className="mt-4 max-w-xs text-sm">Cash application and receivables automation that matches payments to invoices and leaves your team the exceptions.</p></div>
      {AREAS.slice(0, 2).map((a) => col(a.name, MODULES.filter((m) => m.area === a.id).map((m) => [m.name, `/products/${m.slug}`])))}
      {col("Solutions", [["Enterprise", "/solutions/enterprise"], ["Mid-Market", "/solutions/mid-market"], ["SAP", "/solutions/erp/sap"], ["NetSuite", "/solutions/erp/netsuite"], ["Pricing", "/pricing"]])}
      {col("Company", [["About", "/about"], ["Resources", "/resources"], ["Contact", "/contact"], ["Log in", "/login"], ["Sign up", "/signup"]])}
    </div>
    <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} CashMatcher. All rights reserved.</div>
  </footer>);
}
