"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home as HomeIcon,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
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

// Aligned exactly with the 8 items from the "What We Do" image
const ZONES = [
  {
    id: "cockroach",
    name: "Kitchen & Pantry",
    service: "Cockroaches Management Services",
    desc: "Targeted gel-bait matrices applied inside hinges and crevices. 100% food and child safe.",
    img: zoneKitchen,
    icon: "🍳",
    slug: "cockroach-control",
    price: "From ₹999*",
    warranty: "90-Day Warranty",
  },
  {
    id: "mosquito",
    name: "Balcony & Garden",
    service: "Mosquitoes Management Services",
    desc: "Biological larvicides and precision foliage misting to break active breeding cycles safely.",
    img: zoneGarden,
    icon: "🌿",
    slug: "mosquito-control",
    price: "From ₹1,199*",
    warranty: "Seasonal Plans",
  },
  {
    id: "rodent",
    name: "Storage & Attics",
    service: "Rodent Management Services",
    desc: "Physical exclusion mapping combined with lockable, tamper-proof bait matrices.",
    img: zoneStorage,
    icon: "📦",
    slug: "rodent-control",
    price: "From ₹1,499*",
    warranty: "90-Day Warranty",
  },
  {
    id: "bedbug",
    name: "Bedrooms & Linens",
    service: "Bed bug Management Services",
    desc: "Advanced lifecycle-breaking extraction targeting hidden nests in seams and headboards.",
    img: zoneBedroom,
    icon: "🛏️",
    slug: "bed-bug-treatment",
    price: "From ₹1,999*",
    warranty: "15-Day Follow-Up",
  },
  {
    id: "fly",
    name: "Business Locations",
    service: "Fly Management Services",
    desc: "Targeted baits, UV traps, and sanitation audits for a fly-free zone.",
    img: zoneCommercial,
    icon: "🪰",
    slug: "fly-management",
    price: "From ₹1,299*",
    warranty: "30-Day Warranty",
  },
  {
    id: "grill",
    name: "Balconies & Windows",
    service: "Invisible Grill Installation",
    desc: "High-tensile, rust-proof stainless steel cables for safety and unblocked views.",
    img: zoneWalls,
    icon: "🪟",
    slug: "invisible-grill",
    price: "Custom Quote",
    warranty: "5-Year Warranty",
  },
  {
    id: "bird",
    name: "Exteriors & Roofs",
    service: "Bird Control Services",
    desc: "Humane bird netting and spike installations to prevent roosting and droppings.",
    img: zoneCommercial,
    icon: "🕊️",
    slug: "bird-control",
    price: "Custom Quote",
    warranty: "3-Year Warranty",
  },
  {
    id: "termite",
    name: "Walls & Woodwork",
    service:
      "Pre-Construction & Post-Construction Termites Management Services",
    desc: "Subterranean fluid barriers that isolate colonies and protect structures permanently before and after construction.",
    img: zoneWalls,
    icon: "🧱",
    slug: "termite-control",
    price: "From ₹4,499*",
    warranty: "5-Year Warranty",
  },
];

export function ProtectionMap() {
  const [active, setActive] = useState(ZONES[0]);

  // Create a reference to the preview panel to scroll to it
  const previewRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (zone: (typeof ZONES)[0]) => {
    setActive(zone);

    // Smooth scroll to the preview panel ONLY on mobile screens (width < 768px)
    if (window.innerWidth < 768 && previewRef.current) {
      setTimeout(() => {
        previewRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50); // Small delay ensures React renders the new content before scrolling
    }
  };

  return (
    <section
      id="protection"
      className="relative bg-background py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <HomeIcon className="h-3.5 w-3.5" /> Comprehensive Protection
            </span>
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              What We Do
            </h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-muted-foreground text-pretty">
              Explore your property diagnostics. Select any zone to view
              specific treatment pricing and protocols.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          {/* Left Grid: 2 columns on BOTH mobile and desktop */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 h-fit">
            {ZONES.map((z) => {
              const isActive = active.id === z.id;
              return (
                <button
                  key={z.id}
                  onClick={() => handleCardClick(z)}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) setActive(z);
                  }}
                  className={`group relative flex flex-col rounded-2xl md:rounded-[1.5rem] border transition-all duration-300 outline-none overflow-hidden
                    /* MOBILE STYLING: Centered content, smaller padding */
                    items-center text-center p-4 sm:p-5
                    /* DESKTOP STYLING: Left-aligned, larger padding */
                    md:items-stretch md:text-left md:p-6
                    /* ACTIVE STATES */
                    ${
                      isActive
                        ? "border-transparent bg-white shadow-soft ring-1 ring-border"
                        : "border-border/80 bg-white/40 hover:bg-white hover:border-border"
                    }`}
                >
                  {/* Top Row: Icon & Chevron */}
                  <div className="flex w-full items-center justify-center md:justify-between">
                    <div
                      className={`grid h-10 w-10 md:h-12 md:w-12 place-items-center rounded-full md:rounded-xl text-xl md:text-2xl transition-colors shrink-0 
                      ${isActive ? "bg-leaf/10 md:bg-secondary" : "bg-secondary group-hover:bg-ivory-deep"}`}
                    >
                      {z.icon}
                    </div>
                    {/* Chevron is ONLY visible on desktop */}
                    <ChevronRight
                      className={`hidden md:block h-4 w-4 shrink-0 transition-transform ${isActive ? "translate-x-1 text-leaf" : "text-muted-foreground"}`}
                    />
                  </div>

                  {/* Text Content */}
                  <div className="mt-3 md:mt-5 text-[9px] md:text-[10px] uppercase tracking-[0.16em] font-bold text-muted-foreground">
                    {z.name}
                  </div>
                  <div className="mt-0.5 md:mt-1 font-display text-[12px] sm:text-[13px] md:text-lg text-primary leading-tight text-balance">
                    {z.service}
                  </div>

                  {/* Active bottom border */}
                  {isActive && (
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px] md:h-1 bg-gradient-amber"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Floating Dynamic Preview Panel */}
          <div
            ref={previewRef}
            className="md:sticky md:top-24 self-start scroll-mt-24" // scroll-mt-24 gives breathing room at the top when it scrolls
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white shadow-glow">
              <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
                <Image
                  key={active.img.src}
                  src={active.img}
                  alt={active.name}
                  fill
                  className="object-cover animate-fade-in"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

                <div className="absolute bottom-4 left-5 md:bottom-5 md:left-6 text-white">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] opacity-80 font-semibold">
                    Diagnostic Zone
                  </div>
                  <div className="font-display text-2xl sm:text-3xl pr-4 text-balance">
                    {active.name}
                  </div>
                </div>

                {/* Protocol Badge */}
                <div className="absolute right-3 top-3 md:right-4 md:top-4 rounded-full bg-white/95 px-2.5 py-1.5 md:px-3 md:py-1.5 text-[10px] md:text-[11px] font-bold tracking-wide text-primary shadow-soft flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-leaf animate-pulse" />{" "}
                  Verified Protocol
                </div>
              </div>

              <div className="p-5 md:p-8 bg-ivory-deep/20">
                <div className="flex items-center gap-2 text-leaf mb-2 md:mb-3">
                  <ShieldCheck className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
                  <span className="text-xs md:text-sm font-bold uppercase tracking-wider">
                    Treatment Plan
                  </span>
                </div>
                <p className="text-foreground/80 text-sm md:text-base leading-relaxed text-pretty mb-5 md:mb-6">
                  {active.desc}
                </p>

                {/* Embedded High-Conversion Metrics */}
                <div className="grid grid-cols-2 gap-3 md:gap-4 bg-white border border-border/60 p-3 md:p-4 rounded-xl shadow-sm mb-5 md:mb-6">
                  <div className="flex items-center gap-2 md:gap-2.5">
                    <Tag className="h-3.5 w-3.5 md:h-4 md:w-4 text-amber-warm shrink-0" />
                    <div>
                      <div className="text-[9px] md:text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Pricing
                      </div>
                      <div className="text-xs md:text-sm font-bold text-primary">
                        {active.price}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-2.5 border-l border-border/60 pl-3 md:pl-4">
                    <ShieldCheck className="h-3.5 w-3.5 md:h-4 md:w-4 text-leaf shrink-0" />
                    <div>
                      <div className="text-[9px] md:text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Guarantee
                      </div>
                      <div className="text-xs md:text-sm font-bold text-primary">
                        {active.warranty}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Page Link Redirection Integration */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-border/50 pt-4 md:pt-5 mt-2 gap-3 sm:gap-0">
                  <span className="text-[11px] md:text-xs font-medium text-muted-foreground">
                    Transparent commercial terms
                  </span>

                  <Link
                    href={`/services/${active.slug}`}
                    className="w-full sm:w-auto group inline-flex justify-center items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-soft hover:bg-leaf transition-all duration-300"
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
