"use client";

import { useRef, useState, type FormEvent } from "react";
import { manage, messageFor, useHydrated } from "./client-api";

export function SignIn({
  owner,
  demo,
  name,
}: {
  owner?: { industry: string; id: string };
  demo?: boolean;
  name?: string;
}) {
  const hydrated = useHydrated();
  const secretInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated || pending) return;
    const secret = secretInput.current?.value || "";
    setError("");
    setPending(true);
    try {
      const result = await manage(
        owner
          ? { ...owner, op: "owner-login", code: secret }
          : { op: "root-login", password: secret },
      );
      if (result.url) window.location.assign(result.url);
    } catch (e) {
      setError(messageFor(e));
      setPending(false);
    }
  }
  return (
    <form
      method="post"
      onSubmit={submit}
      className="panel mx-auto mt-12 max-w-md space-y-5"
    >
      <div>
        <p className="eyebrow">
          {owner ? "Client workspace" : "Restricted workspace"}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {owner ? name || "Sign in to edit" : "Root admin"}
        </h1>
      </div>
      <label className="block space-y-2 text-sm font-medium">
        {owner ? "Site access code" : "Admin password"}
        <input
          className="control mt-2"
          type="password"
          ref={secretInput}
          autoComplete="current-password"
          maxLength={512}
          required
        />
      </label>
      {demo && (
        <p className="notice">
          Local demo password: <code>nexpetcare-local</code>
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="button w-full"
        disabled={!hydrated || pending}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
export function SignOut({
  owner,
}: {
  owner?: { industry: string; id: string };
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  return (
    <div className="text-right">
      <button
        type="button"
        className="button-light"
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setError("");
          try {
            const result = await manage(
              owner ? { ...owner, op: "owner-logout" } : { op: "root-logout" },
            );
            window.location.assign(result.url || "/");
          } catch (e) {
            setError(messageFor(e));
            setPending(false);
          }
        }}
      >
        {pending ? "Signing out…" : "Sign out"}
      </button>
      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
