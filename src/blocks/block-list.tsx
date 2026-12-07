import { parseBlock } from "./parse";
import { registry as defaultRegistry } from "./registry";
import type { Block, BlockRow, Registry } from "./types";

export function BlockRenderer({
  block,
  registry = defaultRegistry,
}: {
  block: Block;
  registry?: Registry;
}) {
  const def = registry.get(block.type);
  return def ? <def.Renderer block={block} /> : null;
}

/**
 * Renders a Profile's top-level Blocks. Invalid rows are skipped on the public
 * page and shown as a placeholder in the editor preview. Server-component safe.
 */
export function BlockList({
  blocks,
  mode,
  registry = defaultRegistry,
}: {
  blocks: BlockRow[];
  mode: "public" | "editor";
  registry?: Registry;
}) {
  const rows = blocks
    .filter((b) => b.is_active)
    .sort((a, b) => a.position - b.position);

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => {
        const res = parseBlock(row, registry);
        if (res.ok)
          return (
            <BlockRenderer key={row.id} block={res.block} registry={registry} />
          );
        if (mode === "editor")
          return (
            <div
              key={row.id}
              data-invalid-block
              className="border-destructive text-destructive rounded-xl border border-dashed p-3 text-sm"
            >
              This block can’t be shown: {res.reason}
            </div>
          );
        if (process.env.NODE_ENV !== "production")
          console.warn(`[BlockList] skipped block ${row.id}: ${res.reason}`);
        return null;
      })}
    </div>
  );
}
