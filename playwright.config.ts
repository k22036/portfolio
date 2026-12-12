import { defineConfig, devices } from "@playwright/test";

const origin = "http://127.0.0.1:4321";

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: `${origin}/portfolio/`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "bun run preview --host 127.0.0.1 --port 4321 --ignore-lock",
    url: `${origin}/portfolio/`,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 17"] } },
  ],
});
