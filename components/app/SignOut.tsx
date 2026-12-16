"use client";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SignOut() { const r = useRouter(); return <button className="font-semibold text-navy hover:text-brand" onClick={async () => { await supabaseBrowser().auth.signOut(); r.push("/"); r.refresh(); }}>Log out</button>; }
