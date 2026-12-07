import "server-only";
import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

// Per-request client that sends the caller's Clerk session token, so RLS
// sees `auth.jwt()->>'sub'` = their Clerk user id (ADR-0001).
// The token is fetched up front and sent as a plain header: supabase-js's
// `accessToken` option eagerly calls it for Realtime, which breaks under
// Cache Components prerendering, and server code never uses Realtime.
export async function supabaseServer() {
  const token = await (await auth()).getToken();
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      global: { headers: token ? { Authorization: `Bearer ${token}` } : {} },
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
}
