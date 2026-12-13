import { defineConfig, devices } from "@playwright/test";

const previewHost = "127.0.0.1";
const previewPort = 4321;
const baseURL = `http://${previewHost}:${previewPort}/portfolio/`;

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `bun run preview --host ${previewHost} --port ${previewPort} --ignore-lock`,
    url: baseURL,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 17"] } },
  ],
});
