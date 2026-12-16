"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { AREAS, MODULES, ERPS, SEGMENTS } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const Item = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="group relative">
      <button className="flex items-center gap-1 px-3 py-6 text-[15px] font-medium text-navy hover:text-brand">{label}<ChevronDown size={14} /></button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-0 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="rounded-b-2xl border border-slate-200 bg-white p-6 shadow-card">{children}</div></div></div>);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <Logo h={44} />
        <nav className="hidden items-center lg:flex">
          <Item label="Products">
            <div className="grid w-[860px] grid-cols-3 gap-8">
              {AREAS.map((a) => (<div key={a.id}>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal">{a.name}</p>
                <ul className="space-y-1.5">{MODULES.filter((m) => m.area === a.id).map((m) => (
                  <li key={m.slug}><Link className="text-sm text-slate-700 hover:text-brand" href={`/products/${m.slug}`}>{m.name}</Link></li>))}</ul></div>))}
            </div></Item>
          <Item label="Solutions">
            <div className="grid w-[520px] grid-cols-2 gap-8">
              <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal">By ERP</p>
                <ul className="space-y-1.5">{ERPS.map((e) => <li key={e.slug}><Link className="text-sm text-slate-700 hover:text-brand" href={`/solutions/erp/${e.slug}`}>{e.name}</Link></li>)}</ul></div>
              <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal">By Company Size</p>
                <ul className="space-y-1.5">{SEGMENTS.map((s) => <li key={s.slug}><Link className="text-sm text-slate-700 hover:text-brand" href={`/solutions/${s.slug}`}>{s.name}</Link></li>)}</ul></div>
            </div></Item>
          <Link href="/pricing" className="px-3 py-6 text-[15px] font-medium text-navy hover:text-brand">Pricing</Link>
          <Item label="Resources"><ul className="w-48 space-y-1.5">{[["Resource Library", "/resources"], ["Case Studies", "/resources#cases"], ["FAQ", "/resources#faq"], ["Support", "/contact"]].map(([l, h]) => <li key={h}><Link className="text-sm text-slate-700 hover:text-brand" href={h}>{l}</Link></li>)}</ul></Item>
          <Item label="About"><ul className="w-48 space-y-1.5">{[["Company", "/about"], ["How it works", "/#how"], ["Security", "/about#security"], ["Contact", "/contact"]].map(([l, h]) => <li key={h}><Link className="text-sm text-slate-700 hover:text-brand" href={h}>{l}</Link></li>)}</ul></Item>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="text-[15px] font-medium text-navy hover:text-brand">Log in</Link>
          <Link href="/signup" className="rounded-full bg-amber-brand px-5 py-2.5 text-sm font-semibold text-white shadow hover:brightness-95">Start free</Link>
        </div>
        <button className="p-2 lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (<div className="max-h-[80vh] overflow-y-auto border-t bg-white px-5 pb-6 lg:hidden">
        {[["Products", AREAS.map((a) => [a.name, `/products/${MODULES.find((m) => m.area === a.id)!.slug}`])],
          ["Solutions", [...ERPS.map((e) => [e.name, `/solutions/erp/${e.slug}`]), ...SEGMENTS.map((s) => [s.name, `/solutions/${s.slug}`])]]].map(([t, items]) => (
          <div key={t as string} className="border-b">
            <button className="flex w-full items-center justify-between py-4 font-medium text-navy" onClick={() => setAcc(acc === t ? null : (t as string))}>{t as string}<ChevronDown size={16} /></button>
            {acc === t && <ul className="pb-3 pl-3">{(items as string[][]).map(([l, h]) => <li key={h}><Link onClick={() => setOpen(false)} className="block py-2 text-sm text-slate-700" href={h}>{l}</Link></li>)}</ul>}
          </div>))}
        {[["Pricing", "/pricing"], ["Resources", "/resources"], ["About", "/about"], ["Contact", "/contact"]].map(([l, h]) => <Link key={h} onClick={() => setOpen(false)} className="block border-b py-4 font-medium text-navy" href={h}>{l}</Link>)}
        <div className="mt-5 flex gap-3"><Link href="/login" className="flex-1 rounded-full border border-navy py-2.5 text-center font-semibold text-navy">Log in</Link><Link href="/signup" className="flex-1 rounded-full bg-amber-brand py-2.5 text-center font-semibold text-white">Start free</Link></div>
      </div>)}
    </header>);
}
