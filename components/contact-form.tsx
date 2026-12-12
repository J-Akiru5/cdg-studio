"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "@/components/icons";
import { useLenisInstance } from "@/components/smooth-scroll";

const interests = [
  "Architectural design",
  "Technical documentation",
  "Large-format printing",
  "Document services",
  "Not sure yet",
] as const;

type Interest = (typeof interests)[number];
type Status = "idle" | "submitting" | "success";
type Values = {
  name: string;
  email: string;
  phone: string;
  message: string;
};
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emptyValues: Values = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [interest, setInterest] = useState<Interest>("Architectural design");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const timer = useRef<number | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const lenis = useLenisInstance();

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (status !== "success") return;

    const panel = successRef.current;
    if (!panel) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (lenis) {
      lenis.scrollTo(panel, { offset: -110, duration: 1.1 });
    } else {
      panel.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }

    panel.focus({ preventScroll: true });
  }, [status, lenis]);

  const update = (field: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    if (field === "name" || field === "email" || field === "message") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors: Errors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please add your name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Please add an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please check the email format.";
    }

    if (!values.message.trim()) {
      nextErrors.message = "A short description helps the studio prepare.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("submitting");

    timer.current = window.setTimeout(() => {
      const name = values.name.trim().split(/\s+/)[0] || "there";
      setFirstName(name);
      setStatus("success");
    }, 900);
  };

  const reset = () => {
    setValues(emptyValues);
    setInterest("Architectural design");
    setErrors({});
    setFirstName("");
    setStatus("idle");
    window.setTimeout(() => document.getElementById("name")?.focus(), 60);
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="glass-panel scroll-mt-28 p-6 focus:outline-none sm:p-10 lg:p-12"
      >
        <div className="flex items-start justify-between gap-4">
          <Check className="form-check h-14 w-14 text-accent" />
          <span className="micro text-muted">Preview / 01</span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow-row micro text-accent">
              Preview complete
            </p>
            <h3 className="h2 mt-4 text-[clamp(2rem,3.2vw,2.9rem)]">
              Thank you, {firstName}.
            </h3>
            <p className="body-copy mt-4 max-w-md">
              Your inquiry preview is ready — but nothing has been sent. This
              concept form is not connected to an email or inquiry system.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button type="button" className="text-link" onClick={reset}>
                Start another inquiry
                <ArrowRight className="arrow h-3 w-3" />
              </button>
              <Link href="/" className="text-link">
                Back to home
                <ArrowUpRight className="arrow h-3 w-3" />
              </Link>
            </div>
          </div>

          <dl className="border-t border-line lg:col-span-5 lg:col-start-8">
            {[
              ["Interest", interest],
              ["Email", values.email],
              ["Phone", values.phone || "Not provided"],
              ["Message", values.message],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-1 gap-1 border-b border-line py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
              >
                <dt className="micro text-muted">{label}</dt>
                <dd className="text-sm break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="glass-panel p-6 sm:p-10 lg:p-12"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
        <span className="micro text-muted">Inquiry form</span>
        <span className="micro text-accent">Prototype / 01</span>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-3">
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            required
            aria-required="true"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? (
            <p id="name-error" className="text-[11px] text-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-required="true"
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? (
            <p id="email-error" className="text-[11px] text-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="phone">Contact number (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+63"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </div>
      </div>

      <fieldset className="mt-8 min-w-0">
        <legend className="micro text-muted">I&rsquo;m interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((value) => (
            <label key={value} className="chip-option">
              <input
                type="radio"
                name="interest"
                value={value}
                className="sr-only"
                checked={interest === value}
                onChange={() => setInterest(value)}
              />
              <span className="chip" data-active={interest === value}>
                {value}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field mt-8">
        <label htmlFor="message">Tell us about your project *</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          aria-required="true"
          placeholder="A short description, size, quantity, deadline, or anything helpful..."
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <p id="message-error" className="text-[11px] text-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono-note max-w-[220px]">
          Prototype only: this form does not transmit or store information.
        </p>

        <button
          type="submit"
          className="btn w-full justify-between sm:w-auto"
          disabled={status === "submitting"}
        >
          <span>
            {status === "submitting" ? "Preparing preview" : "Preview inquiry"}
          </span>
          {status === "submitting" ? (
            <span
              className="h-3 w-3 animate-spin border border-cream/40 border-t-cream"
              aria-hidden="true"
            />
          ) : (
            <ArrowUpRight className="arrow h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </form>
  );
}
