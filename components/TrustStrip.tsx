"use client";

import { ShieldCheck, Bug, Rat } from "lucide-react";
import { Reveal } from "@/components/Reveal"; // Adjust path if necessary
import Link from "next/link";

export function TrustStrip() {
  // Strictly using only services from your provided SERVICE_DB
  const heroServices = [
    {
      icon: Bug,
      label: "Termite Treatment",
      href: "/services/termite-control",
    },
    {
      icon: Bug,
      label: "Cockroach Control",
      href: "/services/cockroach-management-services",
    },
    {
      icon: Rat,
      label: "Rodent Control",
      href: "/services/rodent-management-services",
    },
    {
      icon: Bug,
      label: "Bed Bug Treatment",
      href: "/services/bed-bug-management-services",
    },
    {
      icon: Bug,
      label: "Mosquito Control",
      href: "/services/mosquitoes-management-services",
    },
    {
      icon: ShieldCheck,
      label: "Bird Control",
      href: "/services/bird-control",
    },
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
              // Removed padding/flex from Reveal to apply it to the Link for a better click target
              className="group h-full block"
            >
              <Link
                href={c.href}
                className="flex flex-col h-full items-center justify-center text-center gap-1.5 sm:gap-3 p-4 sm:p-6 md:p-6 lg:p-8 rounded-xl lg:rounded-none hover:bg-slate-50 transition-colors"
              >
                {/* Smaller icon on mobile, added subtle scale effect on hover */}
                <c.icon className="h-6 w-6 sm:h-8 sm:w-8 text-leaf shrink-0 transition-transform duration-300 group-hover:scale-110" />
                {/* Smaller text on mobile */}
                <div className="text-[10px] sm:text-sm font-bold uppercase tracking-wider text-primary text-balance transition-colors group-hover:text-leaf">
                  {c.label}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
