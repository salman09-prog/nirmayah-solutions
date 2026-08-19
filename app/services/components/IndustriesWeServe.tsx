"use client";

import { Reveal } from "@/components/Reveal";
import {
  Home,
  Building2,
  Stethoscope,
  Utensils,
  FlaskConical,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Warehouse,
  HardHat,
  Landmark,
  Ship,
} from "lucide-react";

const INDUSTRIES = [
  { name: "Residential Housing", icon: Home },
  { name: "Hospitality & Hotels", icon: Building2 },
  { name: "Healthcare Facilities", icon: Stethoscope },
  { name: "Food & Beverage", icon: Utensils },
  { name: "Pharmaceuticals", icon: FlaskConical },
  { name: "Retail & Malls", icon: ShoppingBag },
  { name: "Educational Institutions", icon: GraduationCap },
  { name: "Corporate Offices", icon: Briefcase },
  { name: "Warehousing & Logistics", icon: Warehouse },
  { name: "Construction & Real Estate", icon: HardHat },
  { name: "Government Institutions & PSUs", icon: Landmark },
  { name: "Transport & Shipping", icon: Ship },
];

export function IndustriesWeServe() {
  return (
    <section className="bg-background py-16 md:py-24 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="text-center mb-12">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              Industries We Serve
            </span> */}
            <h2 className="mt-4 font-display text-3xl sm:text-4xl text-primary">
              Trusted Across{" "}
              <span className="italic text-leaf">Every Sector</span>
            </h2>
          </div>
        </Reveal>

        {/* The 'gap-4' combined with 'h-full' on the child div ensures vertical alignment in grid cells */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={i * 50} className="h-full">
              <div className="group flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-glow hover:border-leaf/30 h-full">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-leaf mb-4 transition-colors group-hover:bg-gradient-leaf group-hover:text-white shrink-0">
                  <industry.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-primary mt-auto">
                  {industry.name}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
