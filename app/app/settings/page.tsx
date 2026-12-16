import { supabaseServer } from "@/lib/supabase/server";
import SettingsForm from "@/components/app/SettingsForm";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const { data: p } = await sb.from("profiles").select("full_name,company").single();
  return (<div className="max-w-xl space-y-6"><h1 className="text-2xl font-bold text-navy">Settings</h1><SettingsForm email={user?.email ?? ""} fullName={p?.full_name ?? ""} company={p?.company ?? ""} /></div>);
}
