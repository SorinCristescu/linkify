import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">Linkify</h1>
      <p className="text-muted-foreground">One link for everything you share.</p>
      <Button>Get started</Button>
    </main>
  );
}
