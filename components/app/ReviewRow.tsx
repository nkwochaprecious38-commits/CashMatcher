"use client";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function ReviewButtons({ matchId, paymentId, invoiceIds, status }: { matchId: string; paymentId: string; invoiceIds: string[]; status: string }) {
  const r = useRouter(); const sb = supabaseBrowser();
  async function decide(ok: boolean) {
    await sb.from("matches").update({ status: ok ? "approved" : "rejected" }).eq("id", matchId);
    if (ok) {
      await sb.from("payments").update({ status: "applied" }).eq("id", paymentId);
      if (invoiceIds.length) await sb.from("invoices").update({ open_cents: 0, status: "paid" }).in("id", invoiceIds);
    } else await sb.from("payments").update({ status: "unapplied" }).eq("id", paymentId);
    r.refresh();
  }
  if (status !== "pending") return <span className="text-xs font-semibold uppercase text-slate-500">{status}</span>;
  return <div className="flex gap-2"><button onClick={() => decide(true)} className="rounded-md bg-teal px-3 py-1 text-xs font-semibold text-white">Approve</button><button onClick={() => decide(false)} className="rounded-md border px-3 py-1 text-xs font-semibold text-slate-700">Reject</button></div>;
}
