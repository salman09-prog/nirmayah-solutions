"use client";

import { useState } from "react";
import { PhoneCall, MessageCircle, Plus, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "Are the chemicals safe?",
    a: "Yes. We use government-approved chemicals from reputed manufacturers and apply them according to recommended safety guidelines.",
  },
  {
    q: "Which chemicals do you use?",
    a: "We use high-quality products manufactured by Ajay Biotech India Limited, Arbuda Agrochemicals Limited, and other approved manufacturers as required.",
  },
  {
    q: "Are your treatments safe for children and pets?",
    a: "Yes. We use low-toxicity, odour-controlled, and pet-safe formulations. Your technician will walk you through any short waiting period before re-entering treated rooms.",
  },
  {
    q: "Do I need to leave my home?",
    a: "Only for certain treatments. Our technician will advise based on the service.",
  },
  {
    q: "How long does treatment take?",
    a: "Usually between 30 minutes and 2 hours depending on the service.",
  },
  {
    q: "Will pests disappear immediately?",
    a: "Some pests die immediately, while others may take some time depending on the treatment.",
  },
  {
    q: "Do you provide warranty?",
    a: "Yes. Warranty depends on the selected treatment and service type.",
  },
  {
    q: "Is inspection free?",
    a: "Yes, for selected locations.",
  },
  {
    q: "How quickly can service be scheduled?",
    a: "Most inspections are scheduled within 24 hours. Treatments typically begin the same or next day.",
  },
  {
    q: "Do you handle commercial properties?",
    a: "Yes. We manage offices, retail, restaurants, hotels, warehouses and factories under Integrated Pest Management contracts.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        {/* Left Column: Sticky Header */}
        <Reveal>
          <div className="lg:sticky lg:top-24">
            {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              FAQ
            </span> */}
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              Everything you may want to know.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Still curious? Our team is just a call or message away.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="tel:+919136449149"
                className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-medium text-primary hover:bg-secondary transition"
              >
                <PhoneCall className="h-4 w-4" /> Call
              </a>
              <a
                href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-2 text-sm font-medium text-white hover:opacity-95 transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Accordion + Final CTA */}
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <div
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${open === i ? "border-leaf/40 shadow-soft" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left outline-none"
                >
                  <span className="font-display text-lg text-primary">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-leaf transition-transform ${open === i ? "rotate-45" : ""}`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-foreground/75 text-pretty">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* NEW: HIGH CONVERSION WHATSAPP CTA BOX */}
          <Reveal delay={FAQS.length * 50 + 50}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl border border-border bg-ivory-deep p-6 sm:p-8 shadow-sm">
              <div className="text-center sm:text-left">
                <h3 className="font-display text-xl text-primary">
                  Didn't find your question?
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5">
                  Skip the reading and chat directly with our pest experts.
                </p>
              </div>
              <a
                href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5 transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us{" "}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}