import type { ComponentType } from "react";
import type { z } from "zod";
import type { Tables } from "@/lib/supabase/types";

/** Must equal the DB `blocks_type_check` list (guarded by tests/rls/block-registry.test.ts). */
export const BLOCK_TYPES = [
  "link",
  "folder",
  "embed",
  "richtext",
  "mailing_list",
  "file_download",
  "form",
  "social_row",
] as const;
export type BlockType = (typeof BLOCK_TYPES)[number];

export type BlockRow = Tables<"blocks">;

/**
 * A validated Block. Shared fields (title, url, thumbnail) come from the
 * columns, never from `config`: columns stay queryable for search/analytics.
 */
export type Block<C = Record<string, unknown>> = {
  id: string;
  type: BlockType;
  title: string | null;
  url: string | null;
  thumbnailUrl: string | null;
  position: number;
  isActive: boolean;
  config: C;
};

/** What an editor reads and writes: the shared columns plus `config`. */
export type BlockFields<C> = Pick<
  Block<C>,
  "title" | "url" | "thumbnailUrl" | "config"
>;
export type EditorProps<C> = {
  value: BlockFields<C>;
  onChange: (next: BlockFields<C>) => void;
};

/** Server-safe: no editor here, so the public page never ships editor code. */
export type BlockDefinition<S extends z.ZodType = z.ZodType> = {
  type: BlockType;
  label: string;
  /** Build with `z.looseObject` so keys written by newer clients survive a parse-and-save. */
  configSchema: S;
  defaultConfig: z.output<S>;
  /** Optional rules for the shared columns (e.g. link: https-only `url`). */
  columnsSchema?: z.ZodType;
  Renderer: ComponentType<{ block: Block<z.output<S>> }>;
};

export const defineBlock = <S extends z.ZodType>(def: BlockDefinition<S>) =>
  def;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Registry = ReadonlyMap<string, BlockDefinition<any>>;

export const createRegistry = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  defs: BlockDefinition<any>[],
): Registry => new Map(defs.map((d) => [d.type, d]));
