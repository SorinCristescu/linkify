import { beforeAll, expect, test } from "vitest";
import { safeRedirect } from "@/components/auth/auth-shared";

beforeAll(() => {
  globalThis.window = { location: { origin: "https://linkify.co" } } as never;
});

test.each([
  [null, "/admin"],
  ["/admin/blocks?x=1", "/admin/blocks?x=1"],
  ["https://linkify.co/admin", "/admin"],
  ["https://evil.com/admin", "/admin"],
  ["//evil.com", "/admin"],
  ["/\\evil.com", "/admin"],
  ["https://linkify.co//evil.com", "/evil.com"],
  ["javascript:alert(1)", "/admin"],
])("safeRedirect(%j) -> %s", (raw, expected) => {
  expect(safeRedirect(raw)).toBe(expected);
});
