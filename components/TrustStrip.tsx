"use client";

import { ShieldCheck, Bug, Rat, Home } from "lucide-react";
import { Reveal } from "@/components/Reveal"; // Adjust path if necessary

export function TrustStrip() {
  const heroServices = [
    { icon: ShieldCheck, label: "Pest Management services" },
    { icon: Bug, label: "Termite Treatment" },
    { icon: Rat, label: "Rodent Control" },
    { icon: Bug, label: "Cockroach Elimination" },
    { icon: Bug, label: "Bed Bug Treatment" },
    { icon: Home, label: "Safe & Hygienic Environment" },
  ];

  return (
    <section className="relative z-20 bg-white">
      {/* Box container for the strip, with borders all around and vertical padding on mobile */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 sm:py-8 lg:py-0 border border-border/60 rounded-3xl">
        {/* Mobile: 2x3 grid with smaller gaps. Tablet: 3x2 grid with original gaps. Desktop: 1x6 grid with vertical dividers and scaled padding */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 md:grid-cols-3 md:gap-y-8 md:gap-x-4 lg:grid-cols-6 lg:gap-y-0 lg:divide-x lg:divide-border/60">
          {heroServices.map((c, i) => (
            <Reveal
              key={i}
              delay={i * 100}
              className="flex flex-col items-center text-center gap-1.5 sm:gap-3 p-4 sm:p-6 md:p-6 lg:p-8"
            >
              {/* Smaller icon on mobile */}
              <c.icon className="h-6 w-6 sm:h-8 sm:w-8 text-leaf shrink-0" />
              {/* Smaller text on mobile */}
              <div className="text-[10px] sm:text-sm font-bold uppercase tracking-wider text-primary text-balance">
                {c.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}