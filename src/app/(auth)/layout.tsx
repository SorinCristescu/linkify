import { Suspense } from "react";

// Clerk's <SignIn>/<SignUp> read the URL client-side, which Cache Components requires inside Suspense.
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <Suspense>{children}</Suspense>
    </main>
  );
}
