import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    include: ["tests/unit/**/*.test.ts?(x)", "tests/rls/**/*.test.ts"],
    passWithNoTests: true,
    // RLS tests make network round-trips to the linkify-dev database.
    testTimeout: 30_000,
  },
});
