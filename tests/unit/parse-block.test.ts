import { describe, expect, test } from "vitest";
import { z } from "zod";
import { parseBlock } from "@/blocks/parse";
import { registry } from "@/blocks/registry";
import { createRegistry, defineBlock } from "@/blocks/types";
import { row } from "./fixtures";

const stub = createRegistry([
  defineBlock({
    type: "embed",
    label: "Embed",
    configSchema: z.looseObject({ height: z.number() }),
    defaultConfig: { height: 1 },
    Renderer: () => null,
  }),
]);

describe("parseBlock", () => {
  test("valid row → normalised Block", () => {
    const res = parseBlock(row({ id: "x", position: 3 }), registry);
    expect(res).toEqual({
      ok: true,
      block: {
        id: "x",
        type: "link",
        title: "Site",
        url: "https://example.com",
        thumbnailUrl: null,
        position: 3,
        isActive: true,
        config: {},
      },
    });
  });

  test("unknown or unregistered type → not ok", () => {
    expect(parseBlock(row({ type: "nope" }), registry).ok).toBe(false);
    expect(parseBlock(row({ type: "folder" }), registry).ok).toBe(false);
  });

  test("invalid config → not ok, never throws", () => {
    const res = parseBlock(
      row({ type: "embed", config: { height: "x" } }),
      stub,
    );
    expect(res.ok).toBe(false);
    expect(() =>
      parseBlock(row({ type: "embed", config: [] }), stub),
    ).not.toThrow();
  });

  test("unknown config keys survive the round-trip", () => {
    const res = parseBlock(
      row({ type: "embed", config: { height: 2, future: 1 } }),
      stub,
    );
    expect(res.ok && res.block.config).toEqual({ height: 2, future: 1 });
  });

  test("shared fields come from the columns, not config", () => {
    const res = parseBlock(
      row({
        url: "https://column.test",
        config: { url: "https://config.test" },
      }),
      registry,
    );
    expect(res.ok && res.block.url).toBe("https://column.test");
  });
});
