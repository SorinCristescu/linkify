"use client";

import { Show } from "@clerk/nextjs";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { DASHBOARD_LINK, NAV_LINKS } from "@/components/site/nav-links";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden">
            <MenuIcon />
            <span className="sr-only">Open menu</span>
          </Button>
        }
      />
      <SheetContent side="right" className="w-72">
        <SheetTitle className="px-4 pt-4">Linkify</SheetTitle>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-2">
          {NAV_LINKS.map((link) => (
            <MobileLink key={link.href} {...link} />
          ))}
          <Show when="signed-in">
            <MobileLink {...DASHBOARD_LINK} />
          </Show>
          <Show when="signed-out">
            <MobileLink href="/sign-in" label="Login" />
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
          className="hover:bg-muted rounded-md px-2 py-2 text-base"
        />
      }
    >
      {label}
    </SheetClose>
  );
}
