"use client";

import { Show } from "@clerk/nextjs";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { NAV_LINKS } from "@/components/marketing/nav-links";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Wordmark } from "@/components/ui/wordmark";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden">
            <MenuIcon strokeWidth={1.6} />
            <span className="sr-only">Open menu</span>
          </Button>
        }
      />
      <SheetContent side="right" className="w-72">
        <SheetTitle className="px-5 pt-5">
          <Wordmark />
        </SheetTitle>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-3">
          {NAV_LINKS.map((link) => (
            <MobileLink key={link.href} {...link} />
          ))}
          <Show when="signed-out">
            <MobileLink href="/sign-in" label="Log in" />
          </Show>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function MobileLink({ href, label }: { href: string; label: string }) {
  return (
    <SheetClose
      nativeButton={false}
      render={
        <Link
          href={href}
          className="hover:bg-secondary flex h-11 items-center rounded-lg px-3 text-xs tracking-[0.05em] uppercase transition-colors duration-150 ease-out"
        />
      }
    >
      {label}
    </SheetClose>
  );
}
