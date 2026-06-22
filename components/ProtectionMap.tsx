"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home as HomeIcon,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Clock,
  Tag,
} from "lucide-react";

import zoneKitchen from "@/public/zone-kitchen.jpg";
import zoneBedroom from "@/public/zone-bedroom.jpg";
import zoneGarden from "@/public/zone-garden.jpg";
import zoneWalls from "@/public/zone-walls.jpg";
import zoneStorage from "@/public/zone-storage.jpg";
import zoneCommercial from "@/public/zone-commercial.jpg";

/* ---------- REVEAL ANIMATION ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`${shown ? "animate-fade-up" : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

const ZONES = [
  {
    id: "walls",
    name: "Walls & Woodwork",
    service: "Termite Control",
    desc: "Subterranean fluid barriers that isolate colonies and protect furniture structures permanently.",
    img: zoneWalls,
    icon: "🧱",
    slug: "termite-control",
    price: "From ₹4,499*",
    warranty: "5-Year Warranty",
  },
  {
    id: "kitchen",
    name: "Kitchen & Pantry",
    service: "Cockroach Control",
    desc: "Targeted gel-bait matrices applied inside hinges and crevices. 100% food and child safe.",
    img: zoneKitchen,
    icon: "🍳",
    slug: "cockroach-control",
    price: "From ₹999*",
    warranty: "90-Day Warranty",
  },
  {
    id: "storage",
    name: "Storage & Attics",
    service: "Rodent Control",
    desc: "Physical exclusion mapping combined with lockable, tamper-proof bait matrices.",
    img: zoneStorage,
    icon: "📦",
    slug: "rodent-control",
    price: "From ₹1,499*",
    warranty: "90-Day Warranty",
  },
  {
    id: "garden",
    name: "Balcony & Garden",
    service: "Mosquito Control",
    desc: "Biological larvicides and precision foliage misting to break active breeding cycles safely.",
    img: zoneGarden,
    icon: "🌿",
    slug: "mosquito-control",
    price: "From ₹1,199*",
    warranty: "Seasonal Plans",
  },
  {
    id: "bedroom",
    name: "Bedrooms & Linens",
    service: "Bed Bug Treatment",
    desc: "Advanced lifecycle-breaking extraction targeting hidden nests in seams and headboards.",
    img: zoneBedroom,
    icon: "🛏️",
    slug: "bed-bug-treatment",
    price: "From ₹1,999*",
    warranty: "15-Day Follow-Up",
  },
  {
    id: "commercial",
    name: "Business Locations",
    service: "Commercial IPM",
    desc: "Audit-ready monthly maintenance compliance custom-tailored for restaurants, retail, and warehouses.",
    img: zoneCommercial,
    icon: "🏢",
    slug: "commercial-pest-mgmt",
    price: "Custom Quote",
    warranty: "Continuous AMC",
  },
];

export function ProtectionMap() {
  const [active, setActive] = useState(ZONES[0]);

  return (
    <section id="protection" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <HomeIcon className="h-3.5 w-3.5" /> Whole-home protection
            </span>
            <h2 className="mt-5 font-display text-4xl text-primary md:text-5xl">
              Every room. Every corner.{" "}
              <span className="italic text-leaf">Covered.</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Explore your property diagnostics. Select any zone to view
              specific treatment pricing and protocols.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Left Grid Selector */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ZONES.map((z) => {
              const isActive = active.id === z.id;
              return (
                <button
                  key={z.id}
                  onMouseEnter={() => setActive(z)}
                  onFocus={() => setActive(z)}
                  onClick={() => setActive(z)}
                  className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 outline-none
                    ${
                      isActive
                        ? "border-leaf/40 bg-white shadow-glow scale-[1.01]"
                        : "border-border bg-white/60 hover:bg-white hover:border-border/80"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-2xl transition-colors group-hover:bg-ivory-deep">
                      {z.icon}
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${isActive ? "translate-x-1 text-leaf" : "text-muted-foreground"}`}
                    />
                  </div>
                  <div className="mt-4 text-[11px] uppercase tracking-[0.16em] font-bold text-muted-foreground">
                    {z.name}
                  </div>
                  <div className="mt-1 font-display text-xl text-primary">
                    {z.service}
                  </div>

                  {isActive && (
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-1 bg-gradient-amber"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Floating Dynamic Preview Panel */}
          <div className="sticky top-24 self-start">
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white shadow-glow">
              <div className="relative h-72 overflow-hidden">
                <Image
                  key={active.img.src}
                  src={active.img}
                  alt={active.name}
                  fill
                  className="object-cover animate-fade-in"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

                <div className="absolute bottom-5 left-6 text-white">
                  <div className="text-[11px] uppercase tracking-[0.18em] opacity-80 font-semibold">
                    Diagnostic Zone
                  </div>
                  <div className="font-display text-3xl">{active.name}</div>
                </div>
                <div className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold tracking-wide text-primary shadow-soft flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-leaf animate-pulse" />{" "}
                  Verified Protocol
                </div>
              </div>

              <div className="p-6 md:p-8 bg-ivory-deep/20">
                <div className="flex items-center gap-2 text-leaf mb-3">
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-bold uppercase tracking-wider">
                    {active.service} Plan
                  </span>
                </div>
                <p className="text-foreground/80 text-base leading-relaxed text-pretty mb-6">
                  {active.desc}
                </p>

                {/* Embedded High-Conversion Metrics */}
                <div className="grid grid-cols-2 gap-4 bg-white border border-border/60 p-4 rounded-xl shadow-sm mb-6">
                  <div className="flex items-center gap-2.5">
                    <Tag className="h-4 w-4 text-amber-warm shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Pricing
                      </div>
                      <div className="text-sm font-bold text-primary">
                        {active.price}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 border-l border-border/60 pl-4">
                    <ShieldCheck className="h-4 w-4 text-leaf shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Guarantee
                      </div>
                      <div className="text-sm font-bold text-primary">
                        {active.warranty}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Page Link Redirection Integration */}
                <div className="flex items-center justify-between border-t border-border/50 pt-5 mt-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Transparent commercial terms
                  </span>

                  <Link
                    href={`/services/${active.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-soft hover:bg-leaf transition-all duration-300"
                  >
                    View Protocol & Pricing
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
