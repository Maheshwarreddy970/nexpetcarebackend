import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

// Do not allow a native form submission while the app is still hydrating.
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, clientSnapshot, serverSnapshot);
}

export async function manage(data: Record<string, unknown>) {
  const response = await fetch("/api/manage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Something went wrong.");
  return result as { url?: string; ownerCode?: string; revision?: number };
}
export function messageFor(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Try again.";
}
