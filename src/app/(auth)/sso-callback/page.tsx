import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

// Google OAuth lands here; Clerk completes the sign-in/up and redirects onward.
export default function SSOCallbackPage() {
  return (
    <>
      <p className="text-muted-foreground text-sm">Signing you in…</p>
      <AuthenticateWithRedirectCallback />
    </>
  );
}
