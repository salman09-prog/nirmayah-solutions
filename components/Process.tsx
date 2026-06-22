import { ShieldCheck, Bug, Sparkles, Leaf, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function Process() {
  const steps = [
    {
      n: "01",
      t: "Free Inspection",
      d: "We visit your property, listen to your concerns and map every risk area.",
    },
    {
      n: "02",
      t: "Problem Assessment",
      d: "A senior technician identifies the pest, the source and the spread.",
    },
    {
      n: "03",
      t: "Customised Plan",
      d: "A written treatment plan with timelines, materials and safety notes.",
    },
    {
      n: "04",
      t: "Safe Application",
      d: "Treatments applied with care — minimum disruption to your home.",
    },
    {
      n: "05",
      t: "Follow-Up Protection",
      d: "Scheduled revisits and warranty-backed prevention all year long.",
    },
  ];

  return (
    <section id="process" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Our process
            </span>
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              How we protect <span className="italic">your property.</span>
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* Center timeline line for desktop */}
          <div
            aria-hidden
            className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-leaf via-sage to-transparent md:block md:left-1/2"
          />

          <div className="space-y-10 md:space-y-20">
            {steps.map((s, i) => {
              // Alternate layout based on even/odd index
              const isEven = i % 2 === 0;

              return (
                <Reveal key={s.n} delay={i * 80}>
                  <div className="relative grid items-center gap-6 md:grid-cols-2">
                    {/* Timeline Dot */}
                    <div
                      aria-hidden
                      className="absolute left-6 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-amber-warm ring-4 ring-ivory md:block md:left-1/2"
                    />

                    {/* TEXT CONTAINER */}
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

                    {/* IMAGE/CARD CONTAINER */}
                    <div
                      className={`order-2 ${isEven ? "md:order-2 md:pl-12" : "md:order-1 md:pr-12"}`}
                    >
                      <div className="rounded-3xl border border-border bg-white p-1.5 shadow-soft">
                        <div className="grid place-items-center rounded-2xl bg-gradient-hero p-8">
                          <div className="grid h-32 w-32 place-items-center rounded-full bg-white shadow-glow">
                            {[ShieldCheck, Bug, Sparkles, Leaf, BadgeCheck][
                              i
                            ] &&
                              (() => {
                                const Icon = [
                                  ShieldCheck,
                                  Bug,
                                  Sparkles,
                                  Leaf,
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
