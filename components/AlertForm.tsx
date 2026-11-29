"use client";

import { useState } from "react";

export function AlertForm({
  slug,
  settlementName,
  className = "",
}: {
  slug?: string;
  settlementName?: string;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slug: slug || null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not subscribe");
      setStatus("ok");
      setMessage(data.message);
      setEmail("");
    } catch (err) {
      setStatus("err");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className={`rounded-2xl border border-rule bg-paper-2 p-5 ${className}`}>
      <h3 className="display text-lg font-semibold">Free email deadline alerts</h3>
      <p className="mt-1 text-sm text-ink-soft">
        {settlementName
          ? `Get a reminder before the ${settlementName} claim deadline.`
          : "Get a reminder before claim deadlines on settlements we list."}{" "}
        Free. Unsubscribe anytime. We never file a claim for you.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={`alert-email-${slug || "all"}`}>
          Email
        </label>
        <input
          id={`alert-email-${slug || "all"}`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="w-full flex-1 rounded-full border border-rule bg-card px-4 py-2.5 text-sm"
        />
        <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Saving…" : "Remind me"}
        </button>
      </div>
      {message ? (
        <p className={`mt-3 text-sm ${status === "err" ? "text-danger" : "text-forest"}`}>{message}</p>
      ) : null}
    </form>
  );
}
