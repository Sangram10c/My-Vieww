"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle, Mail, Send } from "lucide-react";
import { SITE } from "@/lib/constants";
import { inquiryError } from "@/lib/inquiry";

type Phase = "idle" | "sending" | "sent" | "failed";

export function InquiryForm() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState("");
  const [delayed, setDelayed] = useState(false);
  const sending = phase === "sending";
  const sent = phase === "sent";
  const inFlight = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const name = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sent) confirmation.current?.focus({ preventScroll: true });
    if (!sending) return;
    const timer = window.setTimeout(() => setDelayed(true), 6500);
    return () => window.clearTimeout(timer);
  }, [sent, sending]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current || sent) return;
    const el = e.currentTarget;
    const data = new FormData(el);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const inquiry = {
      name: value("name"),
      email: value("email"),
      mobile: value("mobile"),
      message: value("message"),
    };
    const problem = inquiryError(inquiry);
    if (problem) {
      setInvalid(problem.field);
      setError(problem.message);
      (el.elements.namedItem(problem.field) as HTMLElement).focus();
      return;
    }
    inFlight.current = true;
    setInvalid("");
    setError("");
    setDelayed(false);
    setPhase("sending");
    try {
      const response = await fetch(el.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, website: value("website") }),
        signal: AbortSignal.timeout(128_000),
      });
      const result = await response.json();
      if (response.ok && result?.ok === true) {
        el.reset();
        setPhase("sent");
        return;
      }
      setError(
        response.status === 429
          ? "Please wait a minute before trying again."
          : "Delivery is unconfirmed. Your message is still here.",
      );
      setPhase("failed");
    } catch {
      setError("The connection was interrupted. Your message is still here.");
      setPhase("failed");
    } finally {
      inFlight.current = false;
    }
  }

  const fieldProps = (field: string) => ({
    name: field,
    "aria-invalid": invalid === field,
    "aria-describedby": invalid === field ? "inquiry-error" : undefined,
  });

  return (
    <div className="inquiry" data-phase={phase} data-motion>
      <form
        method="post"
        action="/api/contact"
        aria-label="Send an inquiry"
        onSubmit={submit}
        noValidate
        aria-busy={sending}
        inert={sent}
        onInput={() => {
          if (error) {
            setError("");
            setInvalid("");
            setPhase("idle");
          }
        }}
      >
        <div className="inquiry-title">
          <h3>Get in touch</h3>
          <Mail aria-hidden />
        </div>
        <fieldset disabled={sending}>
          <label>
            Name
            <input
              ref={name}
              {...fieldProps("name")}
              required
              autoComplete="name"
              maxLength={90}
              placeholder="Your name"
            />
          </label>
          <label>
            <span>
              Mobile <small>Optional</small>
            </span>
            <input
              {...fieldProps("mobile")}
              type="tel"
              autoComplete="tel"
              maxLength={25}
              placeholder="+91 00000 00000"
            />
          </label>
          <label className="full">
            Email
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              placeholder="you@example.com"
            />
          </label>
          <label className="full">
            Message or inquiry
            <textarea
              {...fieldProps("message")}
              required
              rows={4}
              maxLength={3000}
              placeholder="Tell me about your project or opportunity…"
              data-lenis-prevent
            />
          </label>
          <input name="website" type="text" hidden aria-hidden tabIndex={-1} autoComplete="off" />
        </fieldset>
        <button className="send-inquiry pill primary" type="submit" disabled={sending}>
          {sending ? (
            <>
              <LoaderCircle className="send-spinner" aria-hidden />
              Sending…
              <Send className="flying-plane" aria-hidden />
            </>
          ) : (
            <>
              {phase === "failed" ? "Try again" : "Send message"}
              <Send aria-hidden />
            </>
          )}
        </button>
        <div role="status" className="inquiry-notice">
          {phase === "idle" &&
            !error &&
            "FormSubmit forwards your message and contact details to Sangram."}
          {sending &&
            (delayed
              ? "Waiting for confirmation. This can take up to two minutes. Please keep this tab open."
              : "Sending your message to Sangram…")}
        </div>
        <div id="inquiry-error" role="alert" className="inquiry-notice">
          {error}
          {phase === "failed" && (
            <>
              {" "}
              <a href={"mailto:" + SITE.email}>Email me directly</a>
            </>
          )}
        </div>
      </form>
      {sent && (
        <div className="inquiry-sent">
          <div className="delivery-mark" aria-hidden>
            <Check />
          </div>
          <h3 tabIndex={-1} ref={confirmation}>
            Message sent.
          </h3>
          <p>Thanks for getting in touch. I’ll reply to the email you provided.</p>
          <button
            type="button"
            className="pill"
            onClick={() => {
              setPhase("idle");
              requestAnimationFrame(() => name.current?.focus());
            }}
          >
            Send another message <ArrowUpRight aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
