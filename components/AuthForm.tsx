"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" | "reset" }) {
  const sb = supabaseBrowser(); const router = useRouter(); const q = useSearchParams();
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password }); if (error) throw error;
        router.push(q.get("next") || "/app"); router.refresh();
      } else if (mode === "signup") {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email: f.email, password: f.password, options: { data: { full_name: f.full_name, company: f.company }, emailRedirectTo: `${origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.push(q.get("plan") ? `/app/billing?plan=${q.get("plan")}` : "/app"); router.refresh(); }
        else setMsg("Check your email to confirm your account, then log in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(f.email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg("If that email exists, a reset link is on its way.");
      } else {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password: f.password }); if (error) throw error;
        router.push("/app");
      }
    } catch (x: any) { setErr(x.message ?? "Something went wrong."); } finally { setBusy(false); }
  }
  const title = { login: "Welcome back", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" }[mode];
  return (<form onSubmit={submit} className="space-y-4"><h1 className="text-2xl font-bold text-navy">{title}</h1>
    {mode === "signup" && <><input required name="full_name" placeholder="Full name" className="input" /><input name="company" placeholder="Company" className="input" /></>}
    {mode !== "reset" && <input required type="email" name="email" placeholder="Email" className="input" autoComplete="email" />}
    {mode !== "forgot" && <input required type="password" name="password" placeholder={mode === "reset" ? "New password" : "Password"} className="input" autoComplete={mode === "login" ? "current-password" : "new-password"} />}
    {err && <p role="alert" className="rounded-lg bg-red-50 p-2.5 text-sm text-red-700">{err}</p>}{msg && <p className="rounded-lg bg-teal-50 p-2.5 text-sm text-teal-600">{msg}</p>}
    <button disabled={busy} className="btn-primary w-full">{busy ? "Please wait…" : { login: "Log in", signup: "Sign up", forgot: "Send reset link", reset: "Update password" }[mode]}</button>
    <div className="text-center text-sm text-slate-600">
      {mode === "login" && <><Link className="text-brand" href="/forgot-password">Forgot password?</Link><p className="mt-2">New here? <Link className="font-semibold text-brand" href="/signup">Create an account</Link></p></>}
      {mode === "signup" && <p>Already have an account? <Link className="font-semibold text-brand" href="/login">Log in</Link></p>}
      {mode === "forgot" && <Link className="text-brand" href="/login">Back to log in</Link>}
    </div></form>);
}
