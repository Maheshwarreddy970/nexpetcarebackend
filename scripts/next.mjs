import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { generate } from "./templates.mjs";

const require = createRequire(import.meta.url);
const command = process.argv[2];
const extraArgs = process.argv.slice(3);
if (command === "dev" && extraArgs[0] === "--local") {
  extraArgs.shift();
  process.env.OWNABLE_LOCAL_DEMO = "1";
  process.env.NEXT_PUBLIC_APP_DOMAIN = "localhost";
}
if (
  command === "dev" &&
  !extraArgs.some(
    (arg) =>
      arg === "-H" || arg === "--hostname" || arg.startsWith("--hostname="),
  )
) {
  extraArgs.unshift("--hostname", "127.0.0.1");
}
generate();
const watcher =
  command === "dev"
    ? setInterval(() => {
        try {
          generate();
        } catch (error) {
          console.error("[templates]", error.message);
        }
      }, 1000)
    : undefined;
const next = spawn(
  process.execPath,
  [require.resolve("next/dist/bin/next"), command, ...extraArgs],
  { stdio: "inherit" },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => next.kill(signal));
next.once("error", (error) => {
  console.error(error);
  clearInterval(watcher);
  process.exitCode = 1;
});
next.once("exit", (code, signal) => {
  clearInterval(watcher);
  process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
});
