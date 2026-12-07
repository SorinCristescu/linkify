import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { z } from "zod";
import { BlockList } from "@/blocks/block-list";
import { createRegistry, defineBlock } from "@/blocks/types";
import { row } from "./fixtures";

const stubs = createRegistry([
  defineBlock({
    type: "richtext",
    label: "Text",
    configSchema: z.looseObject({ text: z.string() }),
    defaultConfig: { text: "" },
    Renderer: ({ block }) => <p>{`text:${block.config.text}`}</p>,
  }),
  defineBlock({
    type: "embed",
    label: "Embed",
    configSchema: z.looseObject({}),
    defaultConfig: {},
    Renderer: ({ block }) => <i>{`embed:${block.title}`}</i>,
  }),
]);

const render = (
  rows: Parameters<typeof BlockList>[0]["blocks"],
  mode: "public" | "editor" = "public",
) => renderToString(<BlockList blocks={rows} mode={mode} registry={stubs} />);

describe("<BlockList>", () => {
  test("dispatches by type and sorts by position", () => {
    const html = render([
      row({ type: "embed", title: "E", position: 2 }),
      row({ type: "richtext", config: { text: "T" }, position: 1 }),
    ]);
    expect(html).toContain("text:T");
    expect(html).toContain("embed:E");
    expect(html.indexOf("text:T")).toBeLessThan(html.indexOf("embed:E"));
  });

  test("hides inactive blocks", () => {
    expect(
      render([row({ type: "embed", title: "off", is_active: false })]),
    ).not.toContain("off");
  });

  test("public: skips an invalid row, the rest still render", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = render([
      row({ type: "richtext", config: { text: 42 } }),
      row({ type: "embed", title: "ok" }),
    ]);
    expect(html).toContain("embed:ok");
    expect(html).not.toContain("data-invalid-block");
  });

  test("editor: shows a placeholder for an invalid row", () => {
    const html = render(
      [
        row({ type: "richtext", config: {} }),
        row({ type: "embed", title: "ok" }),
      ],
      "editor",
    );
    expect(html).toContain("embed:ok");
    expect(html).toContain("data-invalid-block");
  });
});
