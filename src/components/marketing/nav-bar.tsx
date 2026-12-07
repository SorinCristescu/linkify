import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import { MobileNav } from "@/components/marketing/mobile-nav";
import { NAV_LINKS } from "@/components/marketing/nav-links";
import { buttonVariants } from "@/components/ui/button";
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
                  className="hover:bg-secondary text-ink-soft rounded-full px-3 py-2 text-xs tracking-[0.05em] uppercase transition-colors duration-150 ease-out"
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
              <Link href="/dashboard" className={buttonVariants()}>
                Dashboard
              </Link>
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
      <Link
        href="/sign-in"
        className={buttonVariants({
          variant: "ghost",
          className: "max-md:hidden",
        })}
      >
        Log in
      </Link>
      <Link href="/sign-up" className={buttonVariants()}>
        Get started
      </Link>
    </>
  );
}
