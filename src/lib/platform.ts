// Host routing must use the runtime environment, even for a prebuilt bundle.
export function platformHost(env: NodeJS.ProcessEnv = process.env) {
  return (env.NEXT_PUBLIC_APP_DOMAIN || "localhost")
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
}
