import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import {sharedOpenGraph} from "@/app/shared-metadata";
// docs/design: Inter for headings, Geist Mono for everything else.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {

      metadataBase: new URL(
          process.env.VERCEL_PROJECT_PRODUCTION_URL
           ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
           : "http://localhost:3000"
      ),
  title: {
    default: "Linkify",
    template: "%s · Linkify"
  },
  description: "Links, folders, tabs, forms, embeds and files on one page at linkify.com/you. Edit it live, see who visits, and collect emails without another tool.",
  openGraph: sharedOpenGraph,
  twitter: { card: "summary_large_image"}
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
