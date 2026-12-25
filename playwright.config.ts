import { defineConfig, devices } from "@playwright/test";
import { env } from "./config/env";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true, // tests are independent, so they can run in any order
  workers: 4, // keep the load on the public site low
  retries: 0, // a flaky test must be seen, not hidden by a retry
  forbidOnly: !!process.env.CI,
  outputDir: "test-results",
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/html", open: "never" }],
    ["junit", { outputFile: "reports/junit.xml" }],
  ],
  use: {
    baseURL: env.baseUrl,
    testIdAttribute: "data-test", // Sauce Demo marks its elements with data-test
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
