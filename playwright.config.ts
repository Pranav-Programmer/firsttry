import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 2,
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3147",
    url: "http://127.0.0.1:3147",
  },
  use: { baseURL: "http://127.0.0.1:3147", channel: process.env.PLAYWRIGHT_CHANNEL },
  projects: [
    { name: "phone", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "desktop", use: { viewport: { width: 1280, height: 900 } } },
  ],
});
