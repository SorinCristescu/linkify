import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, test, vi } from "vitest";
import { BlockList } from "@/blocks/block-list";
import { BLOCK_TYPES, type BlockRow } from "@/blocks/types";
import { DATABASE_URL, withFixtures } from "./db";

describe.skipIf(!DATABASE_URL)("Block registry vs the database", () => {
  test("BLOCK_TYPES equals the blocks_type_check constraint", () =>
    withFixtures(async (db) => {
      const [{ def }] = await db.rows<{ def: string }>(
        "select pg_get_constraintdef(oid) as def from pg_constraint where conname = 'blocks_type_check'",
      );
      const dbTypes = [...def.matchAll(/'([a-z_]+)'::text/g)].map((m) => m[1]);
      expect([...dbTypes].sort()).toEqual([...BLOCK_TYPES].sort());
    }));

  test("a corrupt row read through RLS is skipped, the valid one renders", () =>
    withFixtures(async (db) => {
      // The harness's link row for Profile A has no url → invalid.
      await db.rows(
        `insert into blocks (profile_id, type, title, url, position)
         values ($1, 'link', 'Valid', 'https://ok.test', 1)`,
        [db.ids.profileA],
      );
      await db.as("a");
      const rows = await db.rows<BlockRow>("select * from blocks");
      expect(rows).toHaveLength(2);

      vi.spyOn(console, "warn").mockImplementation(() => {});
      const html = renderToString(
        createElement(BlockList, { blocks: rows, mode: "public" }),
      );
      expect(html.match(/<a /g)).toHaveLength(1);
      expect(html).toContain("https://ok.test");
    }));
});
