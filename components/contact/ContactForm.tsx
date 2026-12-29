"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIntroTimeline } from "@/components/fx/hooks";
import { Magnetic, RollText } from "@/components/fx/primitives";
import { ArrowUpRight } from "@/components/icons";
import { sendContactMessage } from "@/lib/contact";
import { EASE_OUT, gsap, prefersReducedMotion } from "@/lib/fx";
import { SITE } from "@/lib/site";

export type ContactStatus = "idle" | "sending" | "sent" | "error";

const TOPICS = ["Job or internship", "Project", "Open source", "Something else"];
const MESSAGE_MAX = 2000;

type Values = { name: string; email: string; topic: string; message: string };
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: "", email: "", topic: "", message: "" };
const FIELDS: Field[] = ["name", "email", "topic", "message"];

const CHECKS: Record<Field, (value: string) => string | undefined> = {
  name: (v) => (v ? undefined : "Please tell me your name."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : "Enter an email address like you@example.com."),
  topic: (v) => (v ? undefined : "Pick the closest topic."),
  message: (v) => (v ? undefined : "Write a short message."),
};
const check = (field: Field, values: Values) => CHECKS[field](values[field].trim());

const inputClass =
  "w-full bg-transparent outline-none font-display text-xl md:text-[26px] font-semibold tracking-tight text-foreground placeholder:text-muted/50 py-3";

/** One numbered row of the form; the number becomes a tick once the field is valid. */
function Row({ index, done, error, errorId, children }: { index: number; done: boolean; error?: string; errorId: string; children: React.ReactNode }) {
  return (
    <div className="cf-row relative grid grid-cols-[2rem_minmax(0,1fr)] md:grid-cols-[2.5rem_minmax(0,1fr)] gap-4 md:gap-6 pb-9">
      <span
        aria-hidden="true"
        className={`relative z-[1] grid place-items-center w-8 h-8 md:w-10 md:h-10 rounded-full border font-mono text-xs transition-colors duration-500 ${
          done ? "bg-[#048379] border-[#048379] text-white" : "bg-page border-edge/50 text-accent"
        }`}
      >
        {done ? (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="cf-draw" pathLength={1} d="M5 13l4.5 4.5L19 7.5" />
          </svg>
        ) : (
          index
        )}
      </span>
      <div className="min-w-0 pt-1 md:pt-2">
        {children}
        <p id={errorId} aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs font-medium text-rose-500">
          {error}
        </p>
      </div>
    </div>
  );
}

function SentPanel({ name, onReset }: { name: string; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    headingRef.current?.focus({ preventScroll: true });
    // The send button sat lower down the page than this panel does.
    ref.current?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(".sent-item", { opacity: 0, y: 28, duration: 1, ease: EASE_OUT, stagger: 0.1, delay: 0.35 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-start justify-center min-h-[420px]">
      <svg viewBox="0 0 80 80" className="w-20 h-20 text-accent mb-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle className="cf-draw" pathLength={1} cx="40" cy="40" r="36" transform="rotate(-90 40 40)" />
        <path className="cf-draw cf-draw--late" pathLength={1} d="M25 41.5l10.5 10.5L56 30" />
      </svg>
      <h2 ref={headingRef} tabIndex={-1} className="sent-item outline-none font-display text-4xl md:text-6xl font-extrabold tracking-tight leading-[1] text-foreground break-words max-w-full">
        Thanks, <span className="text-accent">{name}</span>.
      </h2>
      <p className="sent-item mt-5 text-secondary leading-relaxed max-w-md">
        Your message was sent. I&apos;ll reply to the email address you gave.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="sent-item mt-8 rounded-full border border-edge/50 px-6 py-3 text-sm font-bold text-foreground hover:border-accent hover:text-accent transition-colors duration-300 cursor-pointer"
      >
        Send another message
      </button>
    </div>
  );
}

export default function ContactForm({ status, onStatus }: { status: ContactStatus; onStatus: (status: ContactStatus) => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sendError, setSendError] = useState("");

  useIntroTimeline(formRef, (tl) => {
    tl.from(".cf-row", { opacity: 0, y: 44, filter: "blur(6px)", duration: 1.1, stagger: 0.1, clearProps: "transform,filter,opacity" }, 0.5);
  });

  // Grow the message box with its text.
  useEffect(() => {
    const el = messageRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [values.message]);

  const set = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) setErrors({ ...errors, [field]: check(field, next) });
    if (status === "error") onStatus("idle");
  };
  const blur = (field: Field) => {
    // Only flag what was typed; empty fields are checked on submit.
    if (values[field].trim()) setErrors({ ...errors, [field]: check(field, values) });
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const found: Errors = {};
    FIELDS.forEach((field) => {
      const error = check(field, values);
      if (error) found[field] = error;
    });
    setErrors(found);
    const first = FIELDS.find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const honeypot = new FormData(e.currentTarget).get("_honey");
    onStatus("sending");
    const result = await sendContactMessage(
      {
        name: values.name.trim(),
        email: values.email.trim(),
        topic: values.topic,
        message: values.message.trim(),
        _honey: String(honeypot ?? ""),
      },
      `Portfolio: ${values.topic} from ${values.name.trim()}`
    );
    if (result.ok) {
      onStatus("sent");
    } else {
      setSendError(result.error);
      onStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    onStatus("idle");
  };

  if (status === "sent") return <SentPanel name={values.name.trim()} onReset={reset} />;

  const done = (field: Field) => !check(field, values);
  const progress = FIELDS.filter(done).length / FIELDS.length;
  const aria = (field: Field) => ({ "aria-invalid": Boolean(errors[field]), "aria-describedby": `cf-${field}-error` });
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(values.topic)}&body=${encodeURIComponent(values.message)}`;

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative">
      <div className="absolute left-4 md:left-5 top-4 bottom-24 w-px bg-edge/25" aria-hidden="true">
        <div className="cf-rail w-full h-full bg-accent" style={{ "--progress": progress } as React.CSSProperties} />
      </div>

      <Row index={1} done={done("name")} error={errors.name} errorId="cf-name-error">
        <label htmlFor="cf-name" className="text-sm font-semibold text-secondary">What&apos;s your name?</label>
        <div className="cf-field relative border-b border-edge/40" data-invalid={Boolean(errors.name)}>
          <input id="cf-name" name="name" autoComplete="name" maxLength={80} placeholder="Your name" value={values.name} onChange={(e) => set("name", e.target.value)} className={inputClass} {...aria("name")} />
          <span className="cf-line" aria-hidden="true" />
        </div>
      </Row>

      <Row index={2} done={done("email")} error={errors.email} errorId="cf-email-error">
        <label htmlFor="cf-email" className="text-sm font-semibold text-secondary">Where can I reply?</label>
        <div className="cf-field relative border-b border-edge/40" data-invalid={Boolean(errors.email)}>
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} className={inputClass} {...aria("email")} />
          <span className="cf-line" aria-hidden="true" />
        </div>
      </Row>

      <Row index={3} done={done("topic")} error={errors.topic} errorId="cf-topic-error">
        <fieldset aria-describedby="cf-topic-error">
          <legend className="text-sm font-semibold text-secondary">What&apos;s it about?</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {TOPICS.map((topic) => (
              <label key={topic} className="cursor-pointer">
                <input type="radio" name="topic" value={topic} checked={values.topic === topic} onChange={() => set("topic", topic)} className="peer sr-only" />
                <span className="block rounded-full border border-edge/40 px-4 py-2 text-sm font-semibold text-secondary transition-[background-color,border-color,color,scale] duration-300 hover:border-accent hover:text-accent active:scale-95 peer-checked:bg-[#048379] peer-checked:border-[#048379] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                  {topic}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </Row>

      <Row index={4} done={done("message")} error={errors.message} errorId="cf-message-error">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="cf-message" className="text-sm font-semibold text-secondary">Tell me more</label>
          <span className="font-mono text-[11px] text-muted tabular-nums">{values.message.length}/{MESSAGE_MAX}</span>
        </div>
        <div className="cf-field relative border-b border-edge/40" data-invalid={Boolean(errors.message)}>
          <textarea ref={messageRef} id="cf-message" name="message" rows={3} maxLength={MESSAGE_MAX} placeholder="What are you working on?" value={values.message} onChange={(e) => set("message", e.target.value)} className={`${inputClass} block resize-none overflow-hidden leading-snug`} {...aria("message")} />
          <span className="cf-line" aria-hidden="true" />
        </div>
      </Row>

      {/* Bots fill this in; sendContactMessage drops those messages. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="cf-row pl-12 md:pl-16">
        <Magnetic strength={0.25}>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group/send inline-flex items-center gap-3 rounded-full bg-[#048379] hover:bg-[#03665e] text-white px-8 py-4 text-sm font-bold transition-colors duration-300 cursor-pointer disabled:cursor-progress"
          >
            <RollText text={status === "sending" ? "Sending" : "Send message"} />
            <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 group-hover/send:rotate-45 ${status === "sending" ? "animate-pulse" : ""}`} />
          </button>
        </Magnetic>
        <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-sm">
          {status === "sending" && <span className="text-muted">Sending. This can take a few seconds.</span>}
          {status === "error" && (
            <span className="text-rose-500">
              {sendError}{" "}
              <a href={mailto} className="font-bold underline underline-offset-2">
                Email me instead
              </a>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
