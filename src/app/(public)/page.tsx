import { Show } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">Linkify</h1>
      <p className="text-muted-foreground">
        One link for everything you share.
      </p>
      {/* Auth state is request data: stream it so the rest stays static. */}
      <Suspense fallback={<Button disabled>Get started</Button>}>
        <Show when="signed-out">
          <Button nativeButton={false} render={<Link href="/sign-up" />}>
            Get started
          </Button>
        </Show>
        <Show when="signed-in">
          <Button nativeButton={false} render={<Link href="/dashboard" />}>
            Go to dashboard
          </Button>
        </Show>
      </Suspense>
    </main>
  );
}
