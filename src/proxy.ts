import { clerkMiddleware } from "@clerk/nextjs/server";

// Only makes the Clerk session available; route protection lives in layouts (see app/dashboard/layout.tsx).
export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next internals and static files unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
