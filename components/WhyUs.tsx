"use client";

import { Reveal } from "@/components/Reveal";
import {
  ShieldCheck,
  ClipboardCheck,
  Users,
  CalendarDays,
  MessageSquare,
} from "lucide-react";

export function WhyUs() {
  const features = [
    {
      icon: Users,
      title: "Trained, Certified Technicians",
      desc: "All field staff are trained and carry valid applicator certificates - no untrained labour, ever.",
    },
    {
      icon: ShieldCheck,
      title: "Low-Odour, Family-Safe Products",
      desc: "Odourless or low-fragrance formulations designed for sensitive environments, including nurseries and ICUs.",
    },
    {
      icon: ClipboardCheck,
      title: "Detailed Service Reports",
      desc: "Post-treatment documentation with product names, dosages, areas covered, and technician sign-off.",
    },
    {
      icon: CalendarDays,
      title: "Flexible AMC Plans",
      desc: "Customisable Annual Maintenance Contracts with monthly, quarterly, or bi-annual service cycles.",
    },
    {
      icon: MessageSquare,
      title: "Realistic, Honest Communication",
      desc: "We explain exactly what each treatment achieves, what it will not, and what ongoing management looks like -before we begin.",
    },
  ];

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              What Sets Niramayah Apart
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="rounded-3xl border border-border bg-white p-8 shadow-soft h-full hover:border-leaf/30 transition-colors">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-leaf mb-6">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl text-primary mb-3">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
