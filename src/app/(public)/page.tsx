import type { Metadata } from "next";
import { Hero } from "./_sections/hero";

export const metadata: Metadata = {
    title: {
             absolute: "Linkify — One link for everything you make",
           }
};
export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
