import { beforeAll, expect, test } from "vitest";
import { safeRedirect } from "@/components/auth/auth-shared";

beforeAll(() => {
  globalThis.window = { location: { origin: "https://linkify.co" } } as never;
});

test.each([
  [null, "/dashboard"],
  ["/dashboard/blocks?x=1", "/dashboard/blocks?x=1"],
  ["https://linkify.co/dashboard", "/dashboard"],
  ["https://evil.com/dashboard", "/dashboard"],
  ["//evil.com", "/dashboard"],
  ["/\\evil.com", "/dashboard"],
  ["https://linkify.co//evil.com", "/evil.com"],
  ["javascript:alert(1)", "/dashboard"],
])("safeRedirect(%j) -> %s", (raw, expected) => {
  expect(safeRedirect(raw)).toBe(expected);
});
