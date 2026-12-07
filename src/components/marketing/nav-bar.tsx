import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import { MobileNav } from "@/components/marketing/mobile-nav";
import { NAV_LINKS } from "@/components/marketing/nav-links";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";

/** Floating pill nav (docs/design/components.md › Marketing pieces › Nav bar). */
export function NavBar() {
  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-[1280px] px-4 pt-3 md:px-10">
      <div className="bg-background flex items-center justify-between gap-3 rounded-full border p-2 pl-5 shadow-xs">
        <Link href="/" aria-label="Linkify home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:bg-secondary rounded-full px-3 py-2 text-xs tracking-[0.05em] text-[#3d3b3b] uppercase transition-colors duration-150 ease-out"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          {/* Auth state is request data: stream it so the rest stays static. */}
          <Suspense fallback={<SignedOutActions />}>
            <Show when="signed-out">
              <SignedOutActions />
            </Show>
            <Show when="signed-in">
              <Button nativeButton={false} render={<Link href="/dashboard" />}>
                Dashboard
              </Button>
              <UserButton />
            </Show>
          </Suspense>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function SignedOutActions() {
  return (
    <>
      <Button
        variant="ghost"
        className="hidden md:inline-flex"
        nativeButton={false}
        render={<Link href="/sign-in" />}
      >
        Log in
      </Button>
      <Button nativeButton={false} render={<Link href="/sign-up" />}>
        Get started
      </Button>
    </>
  );
}
