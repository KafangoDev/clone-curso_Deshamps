import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["testes/**/*.test.js"],
    globalSetup: ["./testes/servidor.js"],
    expect: {
      requireAssertions: true,
    },
  },
});
