import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { BlockList } from "@/blocks/block-list";
import { LinkEditor } from "@/blocks/link/editor";
import { parseBlock } from "@/blocks/parse";
import { registry } from "@/blocks/registry";
import { row } from "./fixtures";

describe("link Block", () => {
  test("renders through <BlockList> as an external link", () => {
    const html = renderToString(
      <BlockList blocks={[row({ title: "Hi" })]} mode="public" />,
    );
    expect(html).toMatch(/<a [^>]*href="https:\/\/example.com"/);
    expect(html).toContain('target="_blank"');
    expect(html).toContain("noopener");
    expect(html).toContain(">Hi</a>");
  });

  test.each(["http://example.com", "javascript:alert(1)", null])(
    "rejects url %s",
    (url) => expect(parseBlock(row({ url }), registry).ok).toBe(false),
  );

  test("editor emits the new fields on change", () => {
    const value = {
      title: "A",
      url: "https://a.test",
      thumbnailUrl: null,
      config: {},
    };
    let emitted: unknown;
    const tree = LinkEditor({
      value,
      onChange: (v) => (emitted = v),
    }) as ReactElement<{
      children: ReactElement<{
        name: string;
        onChange: (e: unknown) => void;
      }>[];
    }>;
    const url = tree.props.children.find((c) => c.props.name === "url")!;
    url.props.onChange({ target: { value: "https://b.test" } });
    expect(emitted).toEqual({ ...value, url: "https://b.test" });
  });
});
