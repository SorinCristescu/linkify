import { UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { supabaseServer } from "@/lib/supabase/server";

// Placeholder until the dashboard shell lands in F9a.
export default function DashboardHome() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <Suspense>
        <UserButton />
        <AccountSummary />
      </Suspense>
    </main>
  );
}

// Read through RLS with the caller's Clerk token — only their own row is visible.
async function AccountSummary() {
  const db = await supabaseServer();
  const { data, error } = await db
    .from("accounts")
    .select("email, plan_tier")
    .maybeSingle();
  if (error) return <p className="text-destructive">{error.message}</p>;
  if (!data) return <p>No account visible.</p>;
  return (
    <p>
      Signed in as {data.email} · plan: {data.plan_tier}
    </p>
  );
}
