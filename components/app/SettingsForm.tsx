"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SettingsForm({ email, fullName, company }: { email: string; fullName: string; company: string }) {
  const sb = supabaseBrowser(); const [m, setM] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("profiles").update({ full_name: f.full_name, company: f.company }).eq("id", user!.id); setM(error ? error.message : "Saved."); }
  async function pw(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (f.password.length < 8) return setM("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password: f.password }); setM(error ? error.message : "Password updated."); }
  return (<><form onSubmit={save} className="card space-y-3"><h2 className="font-bold text-navy">Profile</h2><input disabled value={email} className="input bg-slate-50" /><input name="full_name" defaultValue={fullName} placeholder="Full name" className="input" /><input name="company" defaultValue={company} placeholder="Company" className="input" /><button className="btn-navy">Save</button></form>
    <form onSubmit={pw} className="card space-y-3"><h2 className="font-bold text-navy">Change password</h2><input name="password" type="password" placeholder="New password" className="input" /><button className="btn-navy">Update password</button></form>{m && <p className="text-sm text-teal-600">{m}</p>}</>);
}
