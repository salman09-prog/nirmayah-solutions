"use client";

import { Reveal } from "@/components/Reveal";
import {
  ShieldCheck,
  ClipboardCheck,
  Users,
  Layers3, // New icon for customized plans
  Zap, // New icon for response time
  Leaf, // New icon for eco-friendly
  Banknote, // New icon for pricing
  Award, // New icon for warranty
  MapPin, // New icon for support
  MessageSquare,
} from "lucide-react";

export function WhyUs() {
  const features = [
    {
      icon: Users,
      title: "Certified & Trained Professionals",
      desc: "All field staff are trained and carry valid applicator certificates - no untrained labour, ever.",
    },
    {
      icon: ShieldCheck,
      title: "Safe & Government Approved Chemicals",
      desc: "Odourless, government-approved formulations for ultimate safety in sensitive spaces like nurseries and ICUs.",
    },
    {
      icon: Layers3,
      title: "Customized Treatment Plans",
      desc: "From flexible service cycles to personalized Annual Maintenance Contracts, we build plans around your schedule and budget.",
    },
    {
      icon: ClipboardCheck,
      title: "Detailed Service Reports",
      desc: "Post-treatment documentation with product names, dosages, areas covered, and technician sign-off.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Solutions",
      desc: "Utilizing sustainable, non-toxic products to protect both your space and the planet.",
    },
    {
      icon: Zap,
      title: "Quick Response Time",
      desc: "A prompt and efficient service, with immediate action on your pest-related queries.",
    },
    {
      icon: Banknote,
      title: "Affordable Pricing",
      desc: "Transparent and competitive pricing, ensuring quality service without the heavy price tag.",
    },
    {
      icon: Award,
      title: "Service Warranty",
      desc: "Comprehensive and reliable warranties on our treatments, providing you with long-term peace of mind.",
    },
    {
      icon: MapPin,
      title: "PAN India Support",
      desc: "Extended reach and support, offering reliable service across numerous major cities and regions in India.",
    },
    {
      icon: MessageSquare,
      title: "Realistic, Honest Communication",
      desc: "We explain exactly what each treatment achieves, what it will not, and what ongoing management looks like - before we begin.",
    },
  ];

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mb-16">
            {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Why Choose Us
            </span> */}
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
              What Sets Niramayah Apart
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="rounded-3xl border border-border bg-white p-8 shadow-soft h-full hover:border-leaf/30 transition-colors">
                {/* Wrapped icon and title in a flex row */}
                <div className="flex items-center gap-4 mb-4 sm:mb-5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-leaf">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl text-primary leading-tight">
                    {f.title}
                  </h3>
                </div>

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
