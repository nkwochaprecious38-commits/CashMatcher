import Link from "next/link";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import Logo from "@/components/Logo";
import { LayoutDashboard, Upload, FileText, Banknote, CreditCard, Settings, Bell } from "lucide-react";
import SignOut from "@/components/app/SignOut";
export const dynamic = "force-dynamic";
const nav = [["/app", "Dashboard", LayoutDashboard], ["/app/matching", "Matching", Upload], ["/app/invoices", "Invoices", FileText], ["/app/payments", "Payments", Banknote], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings]] as const;
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); if (!user) redirect("/login");
  const { data: prof } = await sb.from("profiles").select("plan,full_name").eq("id", user.id).single();
  const { count } = await sb.from("notifications").select("id", { count: "exact", head: true }).eq("read", false);
  return (<div className="min-h-screen bg-slate-50 lg:flex">
    <aside className="border-b bg-white lg:min-h-screen lg:w-60 lg:border-b-0 lg:border-r"><div className="flex items-center justify-between p-4 lg:block"><Logo h={38} /><span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase text-teal-600 lg:mt-3 lg:inline-block">{prof?.plan ?? "free"}</span></div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">{nav.map(([h, l, I]) => <Link key={h} href={h} className="flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-navy/5 hover:text-navy"><I size={16} />{l}</Link>)}</nav></aside>
    <div className="flex-1"><div className="flex items-center justify-end gap-4 border-b bg-white px-5 py-3 text-sm"><span className="relative inline-flex items-center gap-1 text-slate-600"><Bell size={16} />{count ? <b className="rounded-full bg-amber-brand px-1.5 text-xs text-white">{count}</b> : null}</span><span className="hidden text-slate-600 sm:inline">{user.email}</span><SignOut /></div>
      <div className="p-5 md:p-8">{children}</div></div></div>);
}
