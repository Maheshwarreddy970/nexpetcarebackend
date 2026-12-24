import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { createRequire } from "node:module";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { once } from "node:events";

const require = createRequire(import.meta.url);
const folder = await mkdtemp(path.join(tmpdir(), "nexpetcare-smoke-"));
const env = {
  ...process.env,
  FIREBASE_PROJECT_ID: "",
  FIREBASE_CLIENT_EMAIL: "",
  FIREBASE_PRIVATE_KEY: "",
  GOOGLE_APPLICATION_CREDENTIALS: "",
  FIRESTORE_EMULATOR_HOST: "",
  CLOUDINARY_CLOUD_NAME: "",
  CLOUDINARY_API_KEY: "",
  CLOUDINARY_API_SECRET: "",
  ROOT_ADMIN_PASSWORD: randomBytes(24).toString("hex"),
  AUTH_COOKIE_SECRET: randomBytes(32).toString("hex"),
  NEXT_PUBLIC_APP_DOMAIN: "localhost",
  NEXPETCARE_LOCAL_DEMO: "1",
  nexpetcare_LOCAL_FILE: path.join(folder, "sites.json"),
  VERCEL: "",
  NODE_ENV: "production",
};
const port = "35481";
env.BASE_URL = `http://127.0.0.1:${port}`;
const server = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "start",
    "-H",
    "127.0.0.1",
    "-p",
    port,
  ],
  { env, stdio: "inherit" },
);
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw Error("Smoke server exited.");
    await new Promise((resolve) => setTimeout(resolve, 250));
    if ((await fetch(env.BASE_URL).catch(() => null))?.ok) {
      ready = true;
      break;
    }
  }
  if (!ready) throw Error("Smoke server failed to start.");
  const test = process.argv.includes("--browser")
    ? "tests/browser.mjs"
    : "tests/smoke.mjs";
  const checks = spawn(process.execPath, [test], {
    env,
    stdio: "inherit",
  });
  const [code] = await once(checks, "exit");
  process.exitCode = code ?? 1;
} finally {
  if (server.exitCode === null) {
    const closed = once(server, "exit");
    server.kill();
    await closed;
  }
  await rm(folder, { recursive: true, force: true });
}
