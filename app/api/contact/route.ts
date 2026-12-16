import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
const schema = z.object({ name: z.string().min(1).max(120), email: z.string().email(), company: z.string().max(160).optional(), message: z.string().min(1).max(4000) });
export async function POST(req: Request) {
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  const { error } = await supabaseServer().from("contact_messages").insert(p.data);
  if (error) return NextResponse.json({ error: "Could not save" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
