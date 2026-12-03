"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "done" | "error";

export default function FreeComboForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company") }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (res.ok && json.ok) {
        setStatus("done");
        setMessage("You’re in! Check your inbox for the free combo.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Couldn’t connect. Check your internet and try again.");
    }
  }

  if (status === "done") {
    return (
      <p className="form-msg ok" role="status">
        {message}
      </p>
    );
  }

  return (
    <form className="free-form" onSubmit={onSubmit}>
      <label htmlFor="em" className="sr-only-label">
        Your email
      </label>
      <input
        id="em"
        name="email"
        className="input"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@email.com"
        required
        aria-describedby="em-msg"
        aria-invalid={status === "error" || undefined}
      />
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hp"
      />
      <button type="submit" className="btn g block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send me the free combo"}
      </button>
      <p id="em-msg" className="form-msg err" role="alert" aria-live="polite">
        {status === "error" ? message : ""}
      </p>
    </form>
  );
}
