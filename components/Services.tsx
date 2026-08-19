"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Tag } from "lucide-react";
import { Reveal } from "@/components/Reveal";

import cockroach from "@/public/cockroach-1.png";
import bedbug from "@/public/bedbug-1.png";
import mosquito from "@/public/mosquito-1.png";
import grill from "@/public/grill-1.png";
import rodent from "@/public/rodent-1.png";
import fly from "@/public/fly-1.png"
import bird from "@/public/bird-1.png"

// Aligned exactly with the "What We Do" image graphic
const HOMEPAGE_SERVICES = [
  {
    name: "Cockroach Management Services",
    slug: "cockroach-management-services",
    short: "Hidden colonies behind high-heat appliances and dark cabinets.",
    price: "From ₹999*",
    duration: "30–45 mins",
    warranty: "90-Day Warranty",
    img: cockroach,
  },
  {
    name: "Mosquitoes Management Services",
    slug: "mosquitoes-management-services",
    short: "Foliage barrier sprays and source reduction breeding sweeps.",
    price: "From ₹1,199*",
    duration: "45 mins",
    warranty: "Seasonal Plans",
    img: mosquito,
  },
  {
    name: "Rodent Management Services",
    slug: "rodent-management-services",
    short: "Contamination mapping, exclusion seals, and hidden pathways.",
    price: "From ₹1,499*",
    duration: "45–60 mins",
    warranty: "90-Day Warranty",
    img: rodent,
  },
  {
    name: "Bed bug Management Services",
    slug: "bed-bug-management-services",
    short: "Mattress-safe extraction and cycle-breaking hidden egg purges.",
    price: "From ₹1,999*",
    duration: "1–2 hours",
    warranty: "15-Day Follow-Up",
    img: bedbug,
  },
  {
    name: "Fly Management Services",
    slug: "fly-management-services",
    short:
      "Targeted baits, UV traps, and sanitation audits for a fly-free zone.",
    price: "From ₹1,299*",
    duration: "45 mins",
    warranty: "30-Day Warranty",
    img: fly,
  },
  {
    name: "Invisible Grill Installation",
    slug: "invisible-grill-installation",
    short:
      "High-tensile, rust-proof stainless steel cables for safety and unblocked views.",
    price: "Custom Quote",
    duration: "1-2 Days",
    warranty: "5-Year Warranty",
    img: grill,
  },
  {
    name: "Bird Control Services",
    slug: "bird-control",
    short:
      "Humane bird netting and spike installations to prevent roosting and droppings.",
    price: "Custom Quote",
    duration: "Half Day",
    warranty: "3-Year Warranty",
    img: bird,
  },
];

// NOTE: Ensure the 'export' keyword is right here!
export function Services() {
  return (
    <section id="services" className="bg-ivory-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-8">
          <Reveal>
            <div>
              {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Comprehensive Protection
              </span> */}
              <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
                What We Do
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-soft hover:bg-secondary transition-all"
            >
              View All Protocols <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* High-Conversion Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOMEPAGE_SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                {/* Media Wrapper */}
                <div className="relative h-52 overflow-hidden shrink-0">
                  <Image
                    src={s.img}
                    alt={s.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                  {/* <div className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-primary tracking-wide shadow-soft">
                    ✓ Verified Standard
                  </div> */}
                </div>

                {/* Core Context Block */}
                <div className="p-6 flex flex-col flex-grow bg-white">
                  <h3 className="font-display text-xl sm:text-2xl text-primary group-hover:text-leaf transition-colors duration-300">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-grow">
                    {s.short}
                  </p>

                  {/* Compact Metrics Grid */}
                  <div className="my-5 grid grid-cols-2 gap-2.5 bg-ivory-deep/40 rounded-xl p-3.5 border border-border/40 text-xs">
                    {/* <div className="flex items-center gap-2">
                      <Tag className="h-3.5 w-3.5 text-amber-warm shrink-0" />
                      <div>
                        <div className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold">
                          Pricing
                        </div>
                        <div className="font-bold text-primary">{s.price}</div>
                      </div>
                    </div> */}
                    <div className="flex items-center gap-2 border-l border-border/60 platform-measure pl-3">
                      <Clock className="h-3.5 w-3.5 text-amber-warm shrink-0" />
                      <div>
                        <div className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold">
                          Duration
                        </div>
                        <div className="font-medium text-primary">
                          {s.duration}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Context Footer Action */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-border/50 pt-4 mt-auto gap-3 sm:gap-0">
                    {/* <span className="text-[11px] font-semibold text-leaf tracking-wide flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" /> {s.warranty}
                    </span> */}

                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:text-amber-warm transition-colors duration-300"
                    >
                      Read Protocol{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
