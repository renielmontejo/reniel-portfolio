import fs from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const isCI = Boolean(process.env.CI);

// Everything that affects the build. Folders are included so that deleting or
// renaming a file also counts as a change.
const buildInputs = [
  "src",
  "public",
  "next.config.mjs",
  "jsconfig.json",
  "package.json",
  "package-lock.json",
];

function newestChange(file) {
  const stats = fs.statSync(file, { throwIfNoEntry: false });
  if (!stats) return 0;
  if (!stats.isDirectory()) return stats.mtimeMs;
  return Math.max(
    stats.mtimeMs,
    ...fs.readdirSync(file).map((name) => newestChange(path.join(file, name))),
  );
}

// The tests run against the production build, so stop if it is missing or old.
function requireFreshBuild() {
  const build = fs.statSync(path.join(__dirname, ".next", "BUILD_ID"), {
    throwIfNoEntry: false,
  });
  const newest = Math.max(
    ...buildInputs.map((name) => newestChange(path.join(__dirname, name))),
  );
  if (!build || build.mtimeMs < newest) {
    throw new Error(
      `The production build is ${build ? "older than the code" : "missing"}. ` +
        "Run `npm run build` first, or use `npm run check`.",
    );
  }
}

requireFreshBuild();

export default defineConfig({
  testDir: "./tests/e2e",
  // Parallel browsers run out of memory on small computers and time out. One
  // worker is faster there and gives steady results.
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Never reuse a server that may be serving an older build.
    reuseExistingServer: false,
  },
});
