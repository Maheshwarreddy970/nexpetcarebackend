"use client";
import { useState } from "react";
import { messageFor, useHydrated } from "./client-api";

export function InquiryForm({ id }: { id?: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const ready = useHydrated();
  if (sent)
    return (
      <output className="notice">Thank you. Your message has been sent.</output>
    );
  return (
    <form
      className="space-y-4 rounded-2xl bg-white p-6 text-sm text-zinc-950 shadow-lg"
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!id || pending) return;
        const fields = Object.fromEntries(new FormData(e.currentTarget));
        setPending(true);
        setError("");
        try {
          const res = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, id }),
          });
          if (!res.ok) throw new Error((await res.json()).error);
          setSent(true);
        } catch (err) {
          setError(messageFor(err));
        } finally {
          setPending(false);
        }
      }}
    >
      <label className="block font-medium">
        Your name
        <input
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          className="control mt-2"
        />
      </label>
      <label className="block font-medium">
        Email
        <input
          name="email"
          autoComplete="email"
          type="email"
          required
          maxLength={254}
          className="control mt-2"
        />
      </label>
      <input hidden name="website" autoComplete="off" />
      <label className="block font-medium">
        Message
        <textarea
          name="message"
          required
          maxLength={3000}
          rows={5}
          className="control mt-2"
        />
      </label>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="w-full rounded-lg bg-zinc-950 py-3 font-medium text-white"
        disabled={!ready || !id || pending}
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
