import { expect, test } from "vitest";
import { isValidUsername, normalizeUsername } from "@/lib/username";

test.each(["abc", "lune_studio", "a-b-c", "x".repeat(30), "  MyName "])(
  "accepts %j",
  (v) => expect(isValidUsername(v)).toBe(true),
);

test.each(["", "ab", "x".repeat(31), "has space", "émile", "dot.name", "a/b"])(
  "rejects %j",
  (v) => expect(isValidUsername(v)).toBe(false),
);

test("normalizes case and whitespace", () =>
  expect(normalizeUsername("  MyName ")).toBe("myname"));
