"use client";

import { ShieldCheck, Bug, Sparkles, Leaf, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function Process() {
  // Updated text content based on image_888a2c.png
  const steps = [
    {
      n: "01",
      t: "Detailed Inspection & Risk Assessment",
      d: "We conduct a thorough property evaluation to identify pest entry points, breeding zones, and environmental risk factors.",
    },
    {
      n: "02",
      t: "Customised Treatment Plan",
      d: "Our experts design a science-led, eco-responsible strategy tailored specifically to your space and pest profile.",
    },
    {
      n: "03",
      t: "Precision Treatment Execution",
      d: "We implement targeted interventions using the latest technology to eliminate pests with minimal disruption.",
    },
    {
      n: "04",
      t: "Monitoring & Follow-Up",
      d: "We provide ongoing observation and preventative care to ensure your environment remains healthy and pest-free.",
    },
  ];

  return (
    <section id="process" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Our process
            </span> */}
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              How we protect <span className="italic">your property.</span>
            </h2>
          </div>
        </Reveal>

        {/* MOBILE VIEW: Visual tags inspired by image_888a2c.png */}
        <div className="mt-12 md:hidden space-y-4">
          {steps.map((s, i) => {
            const isLeft = i % 2 === 0;
            return (
              <Reveal key={s.n} delay={i * 80}>
                <div
                  className={`flex w-full ${isLeft ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`relative flex items-center max-w-[90%] ${isLeft ? "bg-gradient-to-r from-leaf to-emerald-600 rounded-l-full rounded-r-lg" : "bg-gradient-to-l from-amber-500 to-orange-500 rounded-r-full rounded-l-lg"}`}
                  >
                    {isLeft && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-white font-bold text-lg mr-3">
                        {s.n}
                      </div>
                    )}
                    <div className="py-3 px-4 text-white font-semibold text-sm leading-tight">
                      {s.t}
                    </div>
                    {!isLeft && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-white font-bold text-lg ml-3">
                        {s.n}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* DESKTOP VIEW: Existing timeline design */}
        <div className="relative mt-16 hidden md:block">
          <div
            aria-hidden
            className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-leaf via-sage to-transparent"
          />
          <div className="space-y-20">
            {steps.map((s, i) => {
              const isEven = i % 2 === 0;
              return (
                <Reveal key={s.n} delay={i * 80}>
                  <div className="relative grid items-center gap-6 md:grid-cols-2">
                    <div
                      aria-hidden
                      className="absolute left-1/2 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-amber-warm ring-4 ring-ivory"
                    />

                    <div
                      className={`order-1 ${isEven ? "md:order-1 md:text-right md:pr-12" : "md:order-2 md:text-left md:pl-12"}`}
                    >
                      <div className="font-display text-6xl text-sage-soft">
                        {s.n}
                      </div>
                      <h3 className="mt-2 font-display text-3xl text-primary">
                        {s.t}
                      </h3>
                      <p
                        className={`mt-3 max-w-md text-foreground/75 text-pretty ${isEven ? "md:ml-auto" : "md:mr-auto"}`}
                      >
                        {s.d}
                      </p>
                    </div>

                    <div
                      className={`order-2 ${isEven ? "md:order-2 md:pl-12" : "md:order-1 md:pr-12"}`}
                    >
                      <div className="rounded-3xl border border-border bg-white p-1.5 shadow-soft">
                        <div className="grid place-items-center rounded-2xl bg-gradient-hero p-8">
                          <div className="grid h-32 w-32 place-items-center rounded-full bg-white shadow-glow">
                            {[ShieldCheck, Bug, Sparkles, BadgeCheck][i] &&
                              (() => {
                                const Icon = [
                                  ShieldCheck,
                                  Bug,
                                  Sparkles,
                                  BadgeCheck,
                                ][i];
                                return <Icon className="h-12 w-12 text-leaf" />;
                              })()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
