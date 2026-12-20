"use client";
import { useState } from "react";
import { manage, messageFor } from "./client-api";

export function ClientAccess({
  id,
  industry,
  revision,
}: {
  id: string;
  industry: string;
  revision: number;
}) {
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="pb-4 text-xs">
      {code ? (
        <div className="notice">
          Save the new code now.{" "}
          <code className="mt-2 block break-all">{code}</code>
        </div>
      ) : (
        <button
          className="text-muted hover:underline"
          type="button"
          disabled={pending}
          onClick={async () => {
            if (
              !window.confirm(
                "Replace this client's access code and sign out their existing sessions?",
              )
            )
              return;
            setPending(true);
            setError("");
            try {
              const result = await manage({
                id,
                industry,
                revision,
                op: "new-code",
              });
              if (result.ownerCode) setCode(result.ownerCode);
            } catch (e) {
              setError(messageFor(e));
            } finally {
              setPending(false);
            }
          }}
        >
          {pending ? "Replacing…" : "Replace access code"}
        </button>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
