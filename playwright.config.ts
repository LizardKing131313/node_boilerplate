import { defineConfig } from "@playwright/test";

// noinspection JSUnusedGlobalSymbols
export default defineConfig({
  testDir: "e2e",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3000",
  },
  webServer: {
    command: "pnpm tsx src/index.ts",
    url: "http://127.0.0.1:3000/health",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
