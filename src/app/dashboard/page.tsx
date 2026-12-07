import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { Suspense } from "react";

// Placeholder until the dashboard shell lands in F9.
export default function DashboardHome() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <Suspense>
        <UserButton />
        <SignedInAs />
      </Suspense>
    </main>
  );
}

async function SignedInAs() {
  const user = await currentUser();
  return <p>Signed in as {user?.primaryEmailAddress?.emailAddress}</p>;
}
