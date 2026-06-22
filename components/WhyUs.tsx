import { Clock, Heart, Sparkles, Award, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";

export function WhyUs() {
  const items = [
    { icon: Clock, t: "Fast Response Times", d: "Same-day inspection across most service areas. Treatments scheduled at your convenience." },
    { icon: Heart, t: "Family Safe Solutions", d: "Gentle, low-odour formulas approved for use around children and pets." },
    { icon: Sparkles, t: "Customised Treatment", d: "Every home is inspected first — your plan is built around your property." },
    { icon: Award, t: "Experienced Professionals", d: "Background-checked, uniformed and continuously trained technicians." },
    { icon: ShieldCheck, t: "Long-Term Prevention", d: "Quarterly and annual plans that keep pests away — not just out for a week." },
    { icon: Users, t: "Reliable Support", d: "A single point of contact, transparent reports and warranty-backed service." },
  ];
  return (
    <section className="bg-ivory-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-primary md:text-5xl">
              A safer home is built on <span className="italic text-leaf">trust</span>, not chemicals.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-muted-foreground text-pretty md:text-lg">
              Six reasons families across the city choose Nirmayah Solutions to look after the
              places they love most.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-border bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-leaf text-white shadow-soft">
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-primary">{it.t}</h3>
                <p className="mt-3 text-foreground/75 text-pretty">{it.d}</p>
                <Link href={"/about"}>
                <div className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-leaf opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </div>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}