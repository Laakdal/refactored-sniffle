import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["app/**/*.test.{ts,tsx}", "tools/**/*.test.{js,ts}"],
    passWithNoTests: true,
  },
});
