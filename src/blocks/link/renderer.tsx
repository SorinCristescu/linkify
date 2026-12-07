import type { Block } from "../types";

export function LinkRenderer({ block }: { block: Block }) {
  return (
    <a
      href={block.url!}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-primary text-primary-foreground block w-full rounded-full px-6 py-3.5 text-center font-medium transition hover:opacity-90"
    >
      {block.title || block.url}
    </a>
  );
}
