import type { Metadata } from "next";
import { Hero } from "./_sections/hero";
import {sharedOpenGraph} from "@/app/shared-metadata";

export const metadata: Metadata = {
    title: {
             absolute: "Linkify — One link for everything you make",
           },
  openGraph: {
      ...sharedOpenGraph,
      title: "Linkify — One link for everything you make",
    url: "/",
  }
};
export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
