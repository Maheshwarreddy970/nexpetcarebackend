"use client";

import { useRef, useState } from "react";
import { messageFor } from "./client-api";

export function ImageField({
  label,
  value,
  industry,
  id,
  change,
  disabled,
  urlOnly,
}: {
  label: string;
  value: string;
  industry: string;
  id: string;
  change: (url: string) => void;
  disabled?: boolean;
  urlOnly?: boolean;
}) {
  const picker = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file?: File) {
    if (!file || busy || disabled) return;
    if (file.size > 4 * 1024 * 1024) {
      setError("Choose an image under 4 MB.");
      return;
    }
    setBusy(true);
    setStatus("");
    setError("");
    try {
      const data = new FormData();
      data.append("image", file);
      const response = await fetch(
        `/api/upload?${new URLSearchParams({ industry, id })}`,
        { method: "POST", body: data },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      change(result.url);
      setStatus("Image ready. Publish to apply it.");
    } catch (e) {
      setError(messageFor(e));
    } finally {
      setBusy(false);
      if (picker.current) picker.current.value = "";
    }
  }
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {label}
        <input
          className="control mt-2"
          type="url"
          value={value}
          disabled={disabled || busy}
          placeholder="https://…"
          maxLength={2048}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      {value.startsWith("https://") && (
        <img
          src={value}
          alt=""
          className="h-28 w-full rounded-lg object-cover"
        />
      )}
      {!urlOnly && (
        <>
          {/* biome-ignore lint/a11y/noStaticElementInteractions: The file picker below is the keyboard alternative to dropping a file. */}
          <div
            className="rounded-xl border border-dashed border-line p-3 text-sm text-muted"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              void upload(e.dataTransfer.files[0]);
            }}
          >
            <input
              type="file"
              ref={picker}
              hidden
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              onChange={(e) => void upload(e.target.files?.[0])}
            />
            <button
              type="button"
              className="button-light py-1.5"
              disabled={disabled || busy}
              onClick={() => picker.current?.click()}
            >
              {busy ? "Uploading…" : "Choose image"}
            </button>
            <span className="ml-3">or drop one here</span>
          </div>
        </>
      )}
      {status && <output className="block text-xs text-muted">{status}</output>}
      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
