"use client";

import { useState } from "react";
import PageHeader from "@/components/fx/PageHeader";
import ContactForm, { type ContactStatus } from "./ContactForm";
import DirectLines from "./DirectLines";
import SignalPanel from "./SignalPanel";

export default function ContactView() {
  const [status, setStatus] = useState<ContactStatus>("idle");

  return (
    <div className="relative">
      <div className="max-w-7xl mx-auto py-12 px-2 sm:px-6 md:px-12 relative z-10">
        <PageHeader
          index="04"
          title="Let's"
          accent="talk"
          description="Have a role, a project or an idea in mind? Tell me about it here and it goes straight to my inbox."
          lines={["Channel open.", "Waiting for your message."]}
          bordered
        />
        <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-14 lg:gap-16 items-start">
          <ContactForm status={status} onStatus={setStatus} />
          <div className="flex flex-col gap-8">
            <SignalPanel status={status} />
            <DirectLines />
          </div>
        </div>
      </div>
    </div>
  );
}
