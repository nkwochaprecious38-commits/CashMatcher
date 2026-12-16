import { createBrowserClient } from "@supabase/ssr";
// Placeholders keep `next build` from crashing when env vars are absent; real values are required at runtime.
export const supabaseBrowser = () =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key");
