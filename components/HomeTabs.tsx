"use client";
import { useState } from "react";
import Link from "next/link";
import { AREAS, MODULES } from "@/lib/content";
export default function HomeTabs() {
  const [a, setA] = useState(AREAS[0].id);
  return (<div className="mt-10">
    <div className="flex flex-wrap justify-center gap-2" role="tablist">{AREAS.map((x) => <button key={x.id} role="tab" aria-selected={a === x.id} onClick={() => setA(x.id)} className={`rounded-full px-5 py-2 text-sm font-semibold ${a === x.id ? "bg-navy text-white" : "bg-white text-navy border border-slate-200"}`}>{x.name}</button>)}</div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{MODULES.filter((m) => m.area === a).map((m) => (
      <Link key={m.slug} href={`/products/${m.slug}`} className="card hover:-translate-y-1 transition"><h3 className="font-bold text-navy">{m.name}</h3><p className="mt-2 text-sm text-slate-600">{m.tag}</p><p className="mt-3 text-sm font-semibold text-brand">Learn more →</p></Link>))}</div></div>);
}
