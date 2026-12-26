"use client";

import { useEffect, useRef } from "react";
import LocalTime from "@/components/fx/LocalTime";
import { useIntroTimeline, useTilt } from "@/components/fx/hooks";
import type { ContactStatus } from "./ContactForm";

const RINGS = [0, 1, 2, 3];
const PLAYBACK_RATE: Record<ContactStatus, number> = { idle: 1, sending: 4, sent: 1.6, error: 1 };

/** Portrait sending out radio rings; they speed up while a message is in flight. */
export default function SignalPanel({ status }: { status: ContactStatus }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref, 4);

  useIntroTimeline(ref, (tl) => {
    tl.from(".signal-core", { scale: 0, duration: 1.3, ease: "back.out(1.4)" }, 0.45)
      .from(".signal-rings", { opacity: 0, scale: 0.7, duration: 1.4 }, 0.6)
      .from(".signal-meta", { opacity: 0, y: 12, duration: 0.8, stagger: 0.08 }, 0.8);
  });

  useEffect(() => {
    ref.current?.querySelectorAll(".signal-ring").forEach((ring) => {
      ring.getAnimations().forEach((animation) => animation.updatePlaybackRate(PLAYBACK_RATE[status]));
    });
  }, [status]);

  return (
    <div ref={ref} className="fx-tilt relative overflow-hidden rounded-[24px] bg-[#048379] text-white aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#fff_1px,transparent_1px)] bg-[size:22px_22px] opacity-[0.12]" aria-hidden="true" />

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-[112%] aspect-square shrink-0">
          <div className="signal-rings absolute inset-0" aria-hidden="true">
            {RINGS.map((i) => (
              <span key={i} className="signal-ring" style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="signal-core absolute inset-[33%] rounded-full overflow-hidden bg-[#03665e] ring-2 ring-white/80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Saurabh-320.webp" alt="Saurabh Chauhan" width={320} height={320} className="w-full h-full object-cover object-top" />
          </div>
        </div>
      </div>

      <span className="signal-meta absolute left-5 top-5 inline-flex items-center gap-2 text-xs font-bold">
        <span className="relative flex w-2 h-2" aria-hidden="true">
          <span className="fx-ping absolute inset-0 rounded-full bg-white" />
          <span className="relative w-2 h-2 rounded-full bg-white" />
        </span>
        Open to work
      </span>
      <LocalTime place={false} className="signal-meta absolute right-5 top-5 font-mono text-xs font-bold" />
      <span className="signal-meta absolute left-5 bottom-5 text-xs font-bold leading-snug">
        NIT Hamirpur
        <br />
        Himachal Pradesh, India
      </span>
    </div>
  );
}
