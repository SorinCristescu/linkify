import "server-only";
import { clerkClient } from "@clerk/nextjs/server";
import { cache } from "react";
import { serviceClient } from "@/lib/supabase/service";

/**
 * Returns the Account id for a Clerk user, creating the row on first sight.
 * Self-healing provisioning (no webhook needed locally); the Clerk webhook
 * added at deploy (F11) becomes the primary path, this stays the safety net.
 * Idempotent: concurrent first requests both upsert on the unique clerk_id.
 */
export const ensureAccount = cache(async (clerkId: string) => {
  const db = serviceClient();
  const existing = await db
    .from("accounts")
    .select("id")
    .eq("clerk_id", clerkId)
    .maybeSingle();
  if (existing.error) throw existing.error;
  if (existing.data) return existing.data.id;

  const user = await (await clerkClient()).users.getUser(clerkId);
  const email = user.primaryEmailAddress?.emailAddress;
  if (!email) throw new Error(`Clerk user ${clerkId} has no primary email`);

  const created = await db
    .from("accounts")
    .upsert({ clerk_id: clerkId, email }, { onConflict: "clerk_id" })
    .select("id")
    .single();
  if (created.error) throw created.error;
  return created.data.id;
});
