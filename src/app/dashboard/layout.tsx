import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { ensureAccount } from "@/lib/accounts";

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <Suspense>
      <RequireAccount>{children}</RequireAccount>
    </Suspense>
  );
}

// Redirects signed-out users to /sign-in, and makes sure the signed-in user
// has an `accounts` row, before anything under /dashboard renders.
async function RequireAccount({ children }: { children: React.ReactNode }) {
  const { userId } = await auth.protect();
  await ensureAccount(userId);
  return children;
}
