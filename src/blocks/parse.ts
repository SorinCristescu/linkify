import { z } from "zod";
import type { Block, BlockRow, Registry } from "./types";

export type ParseResult =
  { ok: true; block: Block } | { ok: false; reason: string };

/** Validates a stored row. Never throws: one bad row must not take a page down. */
export function parseBlock(row: BlockRow, registry: Registry): ParseResult {
  const def = registry.get(row.type);
  if (!def) return { ok: false, reason: `unknown block type "${row.type}"` };

  const columns = {
    title: row.title,
    url: row.url,
    thumbnailUrl: row.thumbnail_url,
  };
  const cols = def.columnsSchema?.safeParse(columns);
  if (cols && !cols.success)
    return { ok: false, reason: z.prettifyError(cols.error) };

  const config = def.configSchema.safeParse(row.config);
  if (!config.success)
    return { ok: false, reason: z.prettifyError(config.error) };

  return {
    ok: true,
    block: {
      id: row.id,
      type: def.type,
      ...columns,
      position: row.position,
      isActive: row.is_active,
      config: config.data as Record<string, unknown>,
    },
  };
}
