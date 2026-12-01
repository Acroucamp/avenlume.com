"use client";

import Link from "next/link";
import { useState } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "err"; msg?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      form.reset();
      setStatus({
        kind: "ok",
        msg: "Thanks! We've received your request and will be in touch within one business day.",
      });
    } catch (err) {
      setStatus({
        kind: "err",
        msg:
          err instanceof Error
            ? `${err.message} You can also email us directly.`
            : "Something went wrong. Please email us directly.",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form className="form" onSubmit={onSubmit} aria-label="Book a free security check-up" noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" type="text" autoComplete="name" required maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="f-company">Business name</label>
          <input id="f-company" name="company" type="text" autoComplete="organization" maxLength={120} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" required maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-size">How many PCs, laptops and servers do you have?</label>
        <select id="f-size" name="size" defaultValue="11–50">
          <option>1–10</option>
          <option>11–50</option>
          <option>51–200</option>
          <option>More than 200</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-msg">What concerns you most about your security? (optional)</label>
        <textarea id="f-msg" name="message" rows={4} maxLength={3000} />
      </div>

      {/* Honeypot field: hidden from people, catches bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="consent">
        <input id="f-consent" name="consent" type="checkbox" value="yes" required />
        <label htmlFor="f-consent">
          I agree that Avenlume may contact me about my enquiry, as set out in the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </label>
      </div>

      {status.kind === "ok" && (
        <p className="form-msg ok" role="status">
          {status.msg}
        </p>
      )}
      {status.kind === "err" && (
        <p className="form-msg err" role="alert">
          {status.msg}
        </p>
      )}

      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? "Sending…" : "Request my free check"}
      </button>
    </form>
  );
}
