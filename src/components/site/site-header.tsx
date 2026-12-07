import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import { MobileNav } from "@/components/site/mobile-nav";
import { DASHBOARD_LINK, NAV_LINKS } from "@/components/site/nav-links";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="bg-background/80 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Linkify
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavLink {...link} />
              </li>
            ))}
            {/* Auth state is request data: stream it so the rest stays static. */}
            <Suspense>
              <Show when="signed-in">
                <li>
                  <NavLink {...DASHBOARD_LINK} />
                </li>
              </Show>
            </Suspense>
          </ul>
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-2">
          <Suspense fallback={<SignedOutActions />}>
            <Show when="signed-out">
              <SignedOutActions />
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </Suspense>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Button variant="ghost" nativeButton={false} render={<Link href={href} />}>
      {label}
    </Button>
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
        Login
      </Button>
      <Button nativeButton={false} render={<Link href="/sign-up" />}>
        Get Started
      </Button>
    </>
  );
}
