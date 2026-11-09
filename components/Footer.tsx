"use client";

import Link from "next/link";
import { useState } from "react";
import GiantWordmark from "./fx/GiantWordmark";
import LocalTime from "./fx/LocalTime";
import { Magnetic, RollText } from "./fx/primitives";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Work", href: "/work" },
  { name: "Other", href: "/other" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-chauhan-a96413323/" },
  { name: "GitHub", href: "https://github.com/Saurabh-1785" },
  { name: "LeetCode", href: "https://leetcode.com/Saurabh_chauhan786/" },
  { name: "X / Twitter", href: "https://x.com/master_Saurabh_" },
];

const ArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const FORM_ENDPOINT = "https://formsubmit.co/ajax/saurabhchauhan1785@gmail.com";
const FORM_TIMEOUT_MS = 25_000;

type FormSubmitResponse = { success?: string | boolean; message?: string };

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FORM_TIMEOUT_MS);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          _replyto: email,
          _subject: "New contact request from your portfolio",
          _template: "table",
          message: `A visitor with email ${email} wants to get in touch with you from your portfolio.`,
        }),
        signal: controller.signal,
      });

      // FormSubmit answers HTTP 200 even when it did NOT deliver (e.g. the form
      // still needs activation), so trust its `success` flag, not just the status.
      const data = (await response.json().catch(() => null)) as FormSubmitResponse | null;
      const delivered = response.ok && data !== null && String(data.success) === "true";

      if (delivered) {
        setStatus("success");
        setEmail("");
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        console.error("FormSubmit rejected the submission", response.status, data);
        setErrorMsg(
          data?.message ||
            `The mail service is unavailable right now (error ${response.status}). Please try again in a minute.`
        );
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg(
        error instanceof DOMException && error.name === "AbortError"
          ? "The mail service is taking too long to respond. Please try again in a minute."
          : "Couldn't reach the mail service. Check your connection and try again."
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <footer id="contact" className="relative w-full mt-16 bg-page overflow-hidden scroll-mt-20 border-t border-edge/15">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* ── Call to action ── */}
        <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-12 lg:gap-16 py-16 md:py-24 border-b border-edge/15">
          <div>
            <span className="fx-label">(Contact)</span>
            <h2 className="mt-5 font-display font-extrabold tracking-tight leading-[0.95] text-[clamp(2.75rem,7vw,6.25rem)] text-foreground">
              Have an idea?
              <br />
              <span className="text-accent">Let&apos;s build it.</span>
            </h2>
          </div>

          <form onSubmit={handleSubscribe} className="lg:self-end flex flex-col gap-4 w-full">
            <label htmlFor="footer-email" className="fx-label">
              Leave your email
            </label>
            <div className="flex items-end gap-4 border-b border-edge/40 focus-within:border-accent transition-colors duration-300 pb-4">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="flex-1 min-w-0 bg-transparent outline-none font-display text-xl md:text-[28px] font-semibold tracking-tight text-foreground placeholder:text-muted/40"
              />
              <Magnetic strength={0.3} className="shrink-0">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group/send flex items-center gap-2 rounded-full bg-[#048379] hover:bg-[#14b8a6] text-white px-5 py-3 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RollText text={status === "loading" ? "Sending" : "Send"} />
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/send:rotate-45" />
                </button>
              </Magnetic>
            </div>
            <p aria-live="polite" className="text-xs font-medium min-h-[1.25rem]">
              {status === "success" && <span className="text-accent">Message sent — I&apos;ll be in touch soon.</span>}
              {status === "error" && <span className="text-rose-500">{errorMsg || "Something went wrong. Please try again."}</span>}
              {status === "loading" && <span className="text-muted">Sending — this can take a few seconds…</span>}
              {status === "idle" && <span className="text-muted">I&apos;ll get back to you as soon as possible!</span>}
            </p>
          </form>
        </div>

        {/* ── Index columns ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 py-12 md:py-14">
          <div className="flex flex-col gap-4">
            <span className="fx-label">(Navigation)</span>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[15px] font-semibold text-secondary hover:text-accent transition-colors duration-300"
                  >
                    <RollText text={link.name} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="fx-label">(Socials)</span>
            <ul className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/s inline-flex items-center gap-1.5 text-[15px] font-semibold text-secondary hover:text-accent transition-colors duration-300"
                  >
                    <RollText text={link.name} />
                    <ArrowUpRight className="w-3 h-3 opacity-50 transition-[rotate,opacity] duration-300 group-hover/s:rotate-45 group-hover/s:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="fx-label">(Location)</span>
            <a
              href="https://www.google.com/maps/place/Hamirpur,+Himachal+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="group/loc text-[15px] font-semibold text-secondary hover:text-accent transition-colors duration-300 leading-relaxed"
            >
              NIT Hamirpur
              <br />
              Himachal Pradesh, India
              <ArrowUpRight className="inline-block ml-1.5 w-3 h-3 opacity-50 transition-[rotate,opacity] duration-300 group-hover/loc:rotate-45 group-hover/loc:opacity-100" />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="fx-label">(Local time)</span>
            <LocalTime place={false} className="font-display text-[28px] font-bold tracking-tight text-foreground leading-none" />
            <span className="text-xs text-muted">GMT+5:30</span>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-t border-edge/15 text-[10px] font-bold tracking-[0.18em] uppercase text-muted">
          <span>© 2026 Saurabh Chauhan — All rights reserved</span>
          <span>Last updated 2026-06-29</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group/top inline-flex items-center gap-2 uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors duration-300 cursor-pointer w-fit"
          >
            <RollText text="Back to top" />
            <svg className="w-3 h-3 transition-transform duration-300 group-hover/top:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Giant wordmark */}
      <GiantWordmark text="SAURABH" />
    </footer>
  );
};

export default Footer;
