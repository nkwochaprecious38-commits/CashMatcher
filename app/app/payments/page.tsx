import { supabaseServer } from "@/lib/supabase/server";
export const metadata = { title: "Payments" };
const cols: string[] = ["payer","reference","amount_cents","received_on","status"];
export default async function Page() {
  const { data } = await supabaseServer().from("payments").select("*").order("created_at", { ascending: false }).limit(200);
  return (<div className="space-y-4"><h1 className="text-2xl font-bold text-navy">Payments</h1><div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr>{cols.map((c) => <th key={c} className="py-2 pr-4">{c.replace("_cents", "").replace("_", " ")}</th>)}</tr></thead>
    <tbody>{(data ?? []).map((r: any) => <tr key={r.id} className="border-t">{cols.map((c) => <td key={c} className="py-2 pr-4">{c.endsWith("_cents") ? (Number(r[c]) / 100).toLocaleString("en-US", { style: "currency", currency: "USD" }) : String(r[c] ?? "")}</td>)}</tr>)}
    {!data?.length && <tr><td colSpan={cols.length} className="py-6 text-center text-slate-500">Nothing here yet. Import data from the Matching page.</td></tr>}</tbody></table></div></div>);
}
