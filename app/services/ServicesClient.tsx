"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  Sparkles,
  Leaf,
  Heart,
  ArrowRight,
  Check,
  Plus,
  MapPin,
  Mail,
  Calendar,
  Star,
  BadgeCheck,
  Clock,
  Bug,
  Home as HomeIcon,
  Building2,
  Zap,
  Sprout,
  Quote,
  AlertTriangle,
  Search,
  FileText,
  HandHeart,
  ChevronRight,
  Eye,
  Compass,
  Award,
  Microscope,
  CheckCircle2,
  Shield,
  AlertCircle,
  Send,
  ChevronDown,
  Waves,
  ShieldAlert,
} from "lucide-react";

// Assuming standard Next.js public/assets directory structure
import heroHome from "@/public/hero-home.jpg";
import inspectionImg from "@/public/inspection.jpg";
import cockroach from "@/public/cockroach-2.png";
import bedbug from "@/public/bedbug-2.png";
import mosquito from "@/public/mosquito-2.png";
import grill from "@/public/grill-2.png";
import rodent from "@/public/rodent-2.png";
import fly from "@/public/fly-2.png";
import bird from "@/public/bird-2.png";
import { MobileBar } from "@/components/layout/MobileBar";
import { X } from "lucide-react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { IndustriesWeServe } from "./components/IndustriesWeServe";

/* ---------- Reveal ---------- */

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

/* ---------- 1. EDITORIAL SERVICES HERO (Simplified & Direct) ---------- */

function ServicesHero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-hero">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] md:h-[600px] md:w-[800px] -translate-x-1/2 rounded-full bg-sage-soft/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-full bg-amber-warm/15 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-8">
        {/* <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/60 px-3 py-1.5 md:px-4 md:py-1.5 text-[10px] md:text-xs font-semibold uppercase tracking-wider text-primary shadow-soft backdrop-blur-md">
            <Sparkles className="h-3 w-3 md:h-3.5 md:w-3.5 text-amber-warm" />{" "}
            Specialized Treatments
          </div>
        </Reveal> */}

        <Reveal delay={100}>
          <h1 className="mt-6 md:mt-8 font-display text-4xl sm:text-5xl leading-[1.1] md:leading-[1.05] text-primary md:text-7xl lg:text-[80px] text-balance">
            Effective Pest Control. <br className="hidden sm:block" />
            <span className="italic text-leaf">Safe for Families.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-6 md:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed text-pretty">
            From termites and cockroaches to rodents and mosquitoes, our trained
            technicians provide targeted treatments designed to solve the
            problem at its source.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4">
            <a
              href="#services-grid"
              className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 md:py-4 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:bg-primary/95"
            >
              View Pricing & Protocols
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 2. SERVICE OVERVIEW GRID (With Price, Time, Warranty) ---------- */

const SERVICES = [
  {
    id: "cockroach",
    name: "Cockroach Management Services",
    slug: "cockroach-management-services",
    short: "Hidden colonies behind high-heat appliances and dark cabinets.",
    benefit:
      "We flush them out at the source, preventing recurring infestations.",
    // price: "From ₹999*",
    duration: "30–45 mins",
    // warranty: "90-Day Warranty",
    img: cockroach,
    icon: Bug,
  },
  {
    id: "mosquito",
    name: "Mosquitoe Management Services",
    slug: "mosquitoe-management-services",
    short: "Foliage barrier sprays and source reduction breeding sweeps.",
    benefit:
      "Reduces biting population immediately while breaking the breeding cycle.",
    // price: "From ₹1,199*",
    duration: "45 mins",
    // warranty: "Seasonal Plans",
    img: mosquito,
    icon: Sparkles,
  },
  {
    id: "rodent",
    name: "Rodent Management Services",
    slug: "rodent-management-services",
    short: "Contamination mapping, exclusion seals, and hidden pathways.",
    benefit: "Secures entry points and eliminates nesting sites permanently.",
    // price: "From ₹1,499*",
    duration: "45–60 mins",
    // warranty: "90-Day Warranty",
    img: rodent,
    icon: ShieldAlert,
  },
  {
    id: "bedbug",
    name: "Bed bug Management Services",
    slug: "bed-bug-management-services",
    short: "Mattress-safe extraction and cycle-breaking hidden egg purges.",
    benefit:
      "High-heat and targeted application to ensure complete eradication.",
    // price: "From ₹1,999*",
    duration: "1–2 hours",
    // warranty: "15-Day Follow-Up",
    img: bedbug,
    icon: Bug,
  },
  {
    id: "fly",
    name: "Fly Management Services",
    slug: "fly-management-services",
    short:
      "Targeted baits, UV traps, and sanitation audits for a fly-free zone.",
    benefit: "Ensures hygienic environments for food preparation areas.",
    // price: "From ₹1,299*",
    duration: "45 mins",
    // warranty: "30-Day Warranty",
    img: fly,
    icon: Zap,
  },
  {
    id: "grill",
    name: "Invisible Grill Installation",
    slug: "invisible-grill-installation",
    short:
      "High-tensile, rust-proof stainless steel cables for safety and unblocked views.",
    benefit:
      "Provides essential fall protection without compromising your home's aesthetics.",
    // price: "Custom Quote",
    duration: "1-2 Days",
    // warranty: "5-Year Warranty",
    img: grill,
    icon: ShieldCheck,
  },
  {
    id: "bird",
    name: "Bird Control",
    slug: "bird-control",
    short:
      "Humane bird netting and spike installations to prevent roosting and droppings.",
    benefit:
      "Deters persistent birds while keeping your facade clean and damage-free.",
    // price: "Custom Quote",
    duration: "Half Day",
    // warranty: "3-Year Warranty",
    img: bird,
    icon: Waves,
  },
];

export function ServiceOverview() {
  const [featured, ...rest] = SERVICES;
  const featuredSlug = featured.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section
      id="services-grid"
      className="bg-background py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <Bug className="h-3.5 w-3.5" /> What we treat
            </span> */}
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              A service for every pest,{" "}
              <span className="italic text-leaf block sm:inline">
                a method for every home.
              </span>
            </h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-muted-foreground text-pretty">
              Clear pricing. Exact timelines. Guaranteed results. Pick the
              problem you're facing.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 grid gap-5 sm:gap-6 lg:grid-cols-3">
          {/* Featured Card */}
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-white shadow-glow flex flex-col">
              <div className="relative h-64 sm:h-72 md:h-[28rem] w-full overflow-hidden shrink-0">
                <Image
                  src={featured.img}
                  alt={featured.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                {/* <div className="absolute left-4 top-4 sm:left-5 sm:top-5 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/95 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-leaf shadow-soft">
                  <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Featured
                  service
                </div> */}
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 right-4 sm:right-5 text-white">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] opacity-85">
                    Most requested
                  </div>
                  <div className="mt-1 font-display text-2xl sm:text-3xl md:text-5xl">
                    {featured.name}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7 md:p-9 flex flex-col flex-grow bg-ivory-deep/30">
                <p className="text-sm sm:text-base md:text-lg text-foreground/80 text-pretty mb-5 sm:mb-6">
                  {featured.short} {featured.benefit}
                </p>

                {/* Elite Conversion Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8 bg-white rounded-2xl p-4 sm:p-5 border border-border/60 shadow-sm">
                  {/* <div>
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      Starting From
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-primary">
                      {featured.price}
                    </div>
                  </div> */}
                  <div>
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      Duration
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-primary flex items-center gap-1 sm:gap-1.5">
                      <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-warm" />{" "}
                      {featured.duration}
                    </div>
                  </div>
                  {/* <div className="col-span-2 md:col-span-1 border-t md:border-t-0 border-border/50 pt-3 md:pt-0 mt-1 md:mt-0">
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      Guarantee
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-leaf flex items-center gap-1 sm:gap-1.5">
                      <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />{" "}
                      {featured.warranty}
                    </div>
                  </div> */}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <Link
                    href={`/services/${featured.slug}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition"
                  >
                    View Protocol & Book <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Standard Service Cards */}
          {rest.map((s, i) => {
            const slug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

            return (
              <Reveal key={s.id} delay={i * 60}>
                <Link href={`/services/${slug}`} className="group block h-full">
                  <article className="h-full flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow">
                    <div className="relative h-32 sm:h-40 w-full overflow-hidden shrink-0">
                      <Image
                        src={s.img}
                        alt={s.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                      {/* <div className="absolute left-3 top-3 sm:left-4 sm:top-4 grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-xl bg-white/95 text-leaf shadow-soft">
                        <s.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div> */}
                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white font-display text-lg sm:text-xl">
                        {s.name}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex flex-col flex-grow bg-ivory-deep/20">
                      <p className="text-xs sm:text-sm text-muted-foreground mb-4">
                        {s.short}
                      </p>

                      <div className="space-y-2 mb-4 sm:mb-5 bg-white rounded-xl p-3 border border-border/60">
                        {/* <div className="flex justify-between items-center text-[11px] sm:text-xs">
                          <span className="text-muted-foreground">Price</span>
                          <span className="font-semibold text-primary">
                            {s.price}
                          </span>
                        </div> */}
                        <div className="flex justify-between items-center text-[11px] sm:text-xs">
                          <span className="text-muted-foreground">
                            Duration
                          </span>
                          <span className="font-medium text-primary flex items-center gap-1">
                            <Clock className="h-3 w-3 text-amber-warm" />{" "}
                            {s.duration}
                          </span>
                        </div>
                        {/* <div className="flex justify-between items-center text-[11px] sm:text-xs border-t border-border/50 pt-2 mt-2">
                          <span className="text-muted-foreground">
                            Warranty
                          </span>
                          <span className="font-semibold text-leaf flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> {s.warranty}
                          </span>
                        </div> */}
                      </div>

                      <Link
                        href={`/services/${featured.slug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition"
                      >
                        View Protocol & Book <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. MISSING SECTION: COMMON SIGNS ---------- */

function CommonSigns() {
  const signs = [
    {
      title: "Termites",
      icon: Sprout,
      items: [
        "Hollow sounding wood",
        "Mud tubes on walls",
        "Discarded wings near windows",
        "Sagging laminate or paint",
      ],
    },
    {
      title: "Cockroaches",
      icon: Bug,
      items: [
        "Sightings at night",
        "Musty, oily odor in kitchen",
        "Egg cases behind appliances",
        "Droppings resembling pepper",
      ],
    },
    {
      title: "Bed Bugs",
      icon: Heart,
      items: [
        "Red, itchy bites in a line",
        "Tiny blood spots on bed linen",
        "Dark rusty spots on mattresses",
        "Sweet, musty odor in room",
      ],
    },
  ];

  return (
    <section className="bg-ivory-deep py-16 md:py-20 lg:py-24 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <h2 className="font-display text-3xl sm:text-4xl text-primary">
              Not sure if you need treatment? <br />
              <span className="italic text-leaf">Look for these signs.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {signs.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-border shadow-soft h-full">
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-leaf shrink-0">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-primary">
                    {s.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {s.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-foreground/80"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. PEST IDENTIFICATION (With WhatsApp Lead Capture) ---------- */

const PESTS = [
  {
    name: "Cockroaches",
    risk: "High",
    signs: "Droppings near sinks, musty smell, sightings at night",
    places: "Kitchen, bathroom, behind appliances",
    next: "Cockroach Control",
    slug: "cockroach-control",
  },
  {
    name: "Termites",
    risk: "Severe",
    signs: "Mud tubes, hollow wood, discarded wings",
    places: "Door frames, furniture, wall joints",
    next: "Termite Control",
    slug: "termite-control",
  },
  {
    name: "Rodents",
    risk: "High",
    signs: "Gnaw marks, droppings, scratching at night",
    places: "Storage, lofts, utility rooms",
    next: "Rodent Control",
    slug: "rodent-control",
  },
  {
    name: "Wood Borers",
    risk: "High",
    signs: "Fine yellow powder, tiny round holes in wood",
    places: "Wooden furniture, cabinets, flooring",
    next: "Wood Borer Treatment",
    slug: "wood-borer-treatment",
  },
];

function Identification() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <Search className="h-3.5 w-3.5" /> Identify the pest
            </span> */}
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Don't know what it is?{" "}
              <span className="italic text-leaf block sm:inline">
                Start here.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-12 space-y-3">
          {PESTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 40}>
              <div
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${open === i ? "border-leaf/40 shadow-soft" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl bg-secondary text-leaf shrink-0">
                      <Bug className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div>
                      <div className="font-display text-base sm:text-lg text-primary">
                        {p.name}
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">
                        Risk level:{" "}
                        <span className="font-medium text-leaf">{p.risk}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full bg-secondary text-leaf transition-transform shrink-0 ${open === i ? "rotate-45" : ""}`}
                  >
                    <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-5 sm:gap-6 px-4 pb-4 sm:px-5 sm:pb-5 md:grid-cols-3">
                      <div>
                        <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-leaf">
                          Common signs
                        </div>
                        <div className="mt-1 text-xs sm:text-sm text-foreground/80">
                          {p.signs}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-leaf">
                          Where it appears
                        </div>
                        <div className="mt-1 text-xs sm:text-sm text-foreground/80">
                          {p.places}
                        </div>
                      </div>
                      <div className="flex flex-col justify-between">
                        <Link
                          href={`/services/${p.slug}`}
                          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:text-amber-warm transition-colors"
                        >
                          View {p.next} <ArrowRight className="h-3 w-3" />
                        </Link>

                        {/* THE WHATSAPP LEAD CAPTURE CTA */}
                        <div className="mt-3 sm:mt-4 rounded-xl bg-secondary/50 p-2.5 sm:p-3 border border-border">
                          <div className="text-[10px] sm:text-xs font-medium text-primary">
                            Not sure?
                          </div>
                          <a
                            href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-leaf hover:text-amber-warm transition-colors"
                          >
                            <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />{" "}
                            <span className="truncate">
                              Send us a photo on WhatsApp
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. HOW THE SERVICE WORKS (Fixed Fake Promises) ---------- */

const STEPS = [
  {
    n: "01",
    t: "Free Inspection",
    d: "We walk your property and listen before we look.",
    icon: Eye,
  },
  {
    n: "02",
    t: "Problem Assessment",
    d: "Species, severity and hotspots are mapped clearly.",
    icon: Search,
  },
  {
    n: "03",
    t: "Service Recommendation",
    d: "A plain-language plan with timing and pricing.",
    icon: FileText,
  },
  {
    n: "04",
    t: "Safe Treatment",
    d: "Targeted, low-residue application — done with care.",
    icon: ShieldCheck,
  },
  {
    n: "05",
    t: "Post-Service Guidance",
    d: "Clear instructions on prevention and safety after treatment.",
    icon: Compass,
  },
];

function HowItWorks() {
  return (
    <section className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3.5 py-1 text-xs font-medium text-primary">
              <Compass className="h-3.5 w-3.5" /> How the service works
            </span> */}
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Calm, clear,{" "}
              <span className="italic text-leaf">five quiet steps.</span>
            </h2>
          </div>
        </Reveal>

    <div className="mt-10 md:mt-14">
          {/* Responsive Grid: 1 col -> 2 cols -> 5 cols */}
          <div className="relative grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
            />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="relative h-full rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow flex flex-col">
                  {/* New flex container for icon and serial number in one line */}
                  <div className="flex items-center gap-3">
                    {/* Icon container */}
                    <div className="relative z-10 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-gradient-leaf text-white shadow-soft">
                      <s.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    {/* Serial Number div */}
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">
                      {s.n}
                    </div>
                  </div>

                  {/* Title div in its current place, now below the combined icon/serial number line */}
                  <div className="mt-4 sm:mt-5 font-display text-base sm:text-lg text-primary">
                    {s.t}
                  </div>
                  {/* Description */}
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                    {s.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. WHY CHOOSE (Business Trust Signals) ---------- */

function WhyChoose() {
  const items = [
    {
      icon: ShieldCheck,
      t: "Government Approved",
      d: "Safe, certified, and strictly regulated chemical formulations.",
    },
    {
      icon: Heart,
      t: "Safe for Children & Pets",
      d: "Low-residue treatments applied with maximum care and awareness.",
    },
    {
      icon: BadgeCheck,
      t: "Verified Technicians",
      d: "Background-checked experts with rigorous safety training.",
    },
    {
      icon: Zap,
      t: "Same Day Service",
      d: "Rapid response availability for urgent residential infestations.",
    },
    {
      icon: FileText,
      t: "Transparent Pricing",
      d: "Clear upfront quotes with absolutely no hidden charges.",
    },
    {
      icon: Award,
      t: "Service Warranty",
      d: "Guaranteed results with free re-treatment if pests return.",
    },
  ];
  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Why choose us
            </span> */}
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Professional standards that <br className="hidden sm:block" />
              <span className="italic text-leaf">protect your property.</span>
            </h2>
          </div>
        </Reveal>

  <div className="mt-10 md:mt-14 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((v, i) => (
            <Reveal key={v.t} delay={i * 60}>
              <div className="group h-full rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                
                {/* Flex container to keep Icon and Title side-by-side */}
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  {/* Added shrink-0 to prevent squishing */}
                  <div className="grid h-10 w-10 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-xl sm:rounded-2xl bg-secondary text-leaf transition group-hover:bg-gradient-leaf group-hover:text-white">
                    <v.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  
                  {/* Removed mt-4/mt-5 and added leading-tight for proper vertical alignment */}
                  <h3 className="font-display text-lg sm:text-xl text-primary leading-tight">
                    {v.t}
                  </h3>
                </div>

                {/* Removed mt-1.5/mt-2 since spacing is handled by the flex container's bottom margin */}
                <p className="text-xs sm:text-sm text-muted-foreground text-pretty">
                  {v.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. COMMERCIAL & AMC (The Big Money Opportunities) ---------- */

function CommercialAMC() {
  return (
    <section className="py-16 md:py-24 bg-primary text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* AMC Block */}
          <Reveal>
            <div className="rounded-[2rem] sm:rounded-[3rem] bg-white/5 border border-white/10 p-8 sm:p-10 md:p-14 backdrop-blur-sm h-full flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-warm mb-5 sm:mb-6">
                <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Annual
                Protection Plans
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
                Complete Home Harmony.
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 text-pretty">
                Why wait for an infestation? Protect your home year-round with
                our Annual Maintenance Contracts (AMC). Includes quarterly
                preventive treatments, priority support, and free emergency
                call-outs.
              </p>
              <ul className="space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
                <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  Protects against Cockroaches & Ants
                </li>
                <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  3 Scheduled Preventive Visits
                </li>
                <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  High Priority Dispatch
                </li>
              </ul>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-primary hover:bg-ivory transition-colors"
              >
                Get an AMC Quote
              </Link>
            </div>
          </Reveal>

          {/* Commercial Block */}
          <Reveal delay={100}>
            <div className="rounded-[2rem] sm:rounded-[3rem] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px] border border-white/10 p-8 sm:p-10 md:p-14 h-full flex flex-col justify-center relative overflow-hidden">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-sage-soft mb-5 sm:mb-6 relative z-10">
                <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> B2B Pest
                Management
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 relative z-10">
                Need Commercial Pest Control?
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 relative z-10 text-pretty">
                Protect your brand reputation and ensure ISO & FSSAI compliance
                with our dedicated commercial pest management protocols.
              </p>

              <div className="flex flex-wrap gap-2 mb-8 sm:mb-10 relative z-10">
                {[
                  "Restaurants",
                  "Offices",
                  "Warehouses",
                  "Clinics",
                  "Schools",
                  "Hotels",
                ].map((biz) => (
                  <span
                    key={biz}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 text-[10px] sm:text-xs font-medium border border-white/20"
                  >
                    {biz}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-primary shadow-amber hover:-translate-y-0.5 transition relative z-10"
              >
                Contact Commercial Team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. REVIEWS ---------- */

function Reviews() {
  const supporting = [
    {
      name: "Anita & Vikram",
      role: "Homeowners · Pune",
      q: "The technician explained everything before he started. So calm and so thorough.",
    },
    {
      name: "Café Bloom",
      role: "Restaurant · Mumbai",
      q: "Monthly visits, clean reports, zero rodent issues for two years now.",
    },
    {
      name: "Priya N.",
      role: "Apartment · Bengaluru",
      q: "I have a baby at home — they used pet & child-safe products and it just worked.",
    },
    {
      name: "GreenLeaf Ltd.",
      role: "Office · Hyderabad",
      q: "Reliable, on time, and they always follow up. Genuinely the best.",
    },
  ];
  return (
    <section className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Verified Reviews
            </span> */}
            <h2 className="mt-2 sm:mt-3 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Quiet trust,{" "}
              <span className="italic text-leaf">earned over years.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid gap-5 sm:gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <figure className="h-full rounded-3xl border border-border bg-white p-6 sm:p-8 md:p-10 shadow-glow flex flex-col justify-center">
              <Quote className="h-6 w-6 sm:h-8 sm:w-8 text-amber-warm" />
              <blockquote className="mt-4 sm:mt-5 font-display text-xl sm:text-2xl leading-snug text-primary md:text-3xl">
                "They walked through the house slowly, explained what they were
                doing, and treated our kitchen like it was their own. Three
                years in, still our pest control team."
              </blockquote>
              <figcaption className="mt-6 sm:mt-7 flex items-center gap-3 border-t border-border pt-4 sm:pt-5">
                <div className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full bg-gradient-leaf font-display text-white">
                  S
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-primary">
                    Sneha & Karthik R.
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">
                    Indiranagar, Bengaluru
                  </div>
                </div>
                <div className="ml-auto flex gap-0.5 text-amber-warm">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star
                      key={k}
                      className="h-3 w-3 sm:h-4 sm:w-4 fill-current"
                    />
                  ))}
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {supporting.map((r, i) => (
              <Reveal key={r.name} delay={i * 50}>
                <figure className="h-full rounded-2xl border border-border bg-white p-4 sm:p-5 shadow-soft flex flex-col">
                  <div className="flex gap-0.5 text-amber-warm">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star
                        key={k}
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-foreground/85 flex-grow">
                    "{r.q}"
                  </blockquote>
                  <figcaption className="mt-3 text-[10px] sm:text-xs text-muted-foreground">
                    <span className="font-semibold text-primary">{r.name}</span>{" "}
                    · {r.role}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. FINAL CTA ---------- */

export function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-ivory-deep py-16 md:py-24 lg:py-32 border-t border-border">
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          {/* <Reveal>
            <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-sage/30 bg-white px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium shadow-sm">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-warm" />{" "}
              Free inspection · No obligation
            </span>
          </Reveal> */}

          <Reveal delay={80}>
            <h2 className="mt-5 sm:mt-6 font-display text-3xl sm:text-4xl text-primary md:text-6xl">
              Let's schedule your
              <br className="hidden sm:block" />
              <span className="italic text-leaf"> inspection.</span>
            </h2>
          </Reveal>

          <Reveal delay={240}>
            {/* Mobile: Buttons stack and take full width. Desktop: Side-by-side */}
            {/* CTAs stay in one row on every screen size */}
            <div className="mx-auto mt-7 grid w-full max-w-md grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:w-auto sm:max-w-none sm:justify-center sm:gap-3">
              <a
                href="tel:+919136449149"
                className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full bg-gradient-amber px-2.5 py-3.5 text-[11px] font-semibold text-accent-foreground shadow-amber transition hover:-translate-y-0.5 sm:w-auto sm:gap-2 sm:px-7 sm:text-sm"
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span className="truncate">Call Now</span>
              </a>

              <button
                onClick={() => {
                  setIsModalOpen(true);
                  document.body.style.overflow = "hidden";
                }}
                className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full border border-primary/15 bg-white px-2.5 py-3.5 text-[11px] font-semibold text-primary transition hover:bg-secondary sm:w-auto sm:gap-2 sm:px-6 sm:text-sm"
              >
                <span className="truncate">Book Appointment</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in text-left">
          {/* Dark Blurred Backdrop */}
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="relative z-10 w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto scrollbar-thin rounded-2xl sm:rounded-3xl bg-white shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsModalOpen(false);
                document.body.style.overflow = "auto";
              }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 grid h-8 w-8 place-items-center rounded-full bg-secondary text-primary hover:bg-border transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Render the Appointment Form Component */}
            <div className="p-0.5 sm:p-1">
              <AppointmentForm sourcePage="Services Page Bottom CTA" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- MAIN PAGE COMPONENT ---------- */

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <ServicesHero />
      <ServiceOverview />
      {/* <CommonSigns /> */}
      <IndustriesWeServe /> {/* Add this line */}
      <Identification />
      <CommercialAMC />
      <HowItWorks />
      <WhyChoose />
      <Reviews />
      {/* <BookingForm /> <- Removed entirely as requested, since AppointmentForm handles it */}
      <FinalCTA />
      <MobileBar />
    </div>
  );
}
