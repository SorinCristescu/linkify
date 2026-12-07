import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense>
      <RequireSignIn>{children}</RequireSignIn>
    </Suspense>
  );
}

// Redirects signed-out users to /sign-in before anything under /admin renders.
async function RequireSignIn({ children }: { children: React.ReactNode }) {
  await auth.protect();
  return children;
}
