"use client";

import { Reveal } from "@/components/Reveal";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  HandHeart,
  Heart,
  HomeIcon,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Users,
  X,
  Handshake,
  BookOpen,
  Leaf,
} from "lucide-react";
import Image from "next/image";
import aboutUsImg from "@/public/about-us.jpeg";

import safetyPromise from "@/public/safety-promise.jpeg";
import { MobileBar } from "@/components/layout/MobileBar";
import { useState } from "react";
import { AppointmentForm } from "@/components/AppointmentForm";

function Certifications() {
  const certs = [
    { icon: Award, t: "Government Licensed" },
    { icon: ShieldCheck, t: "FSSAI Compliance" },
    { icon: BadgeCheck, t: "Certified Technicians" },
  ];

  return (
    <section className="relative z-20 border-y border-border/60 bg-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-8 md:py-0">
        {/* Changed md:grid-cols-4 to md:grid-cols-3 */}
        <div className="grid grid-cols-2 gap-y-8 gap-x-4 md:grid-cols-3 md:gap-y-0 md:divide-x md:divide-border/60">
          {certs.map((c, i) => (
            <Reveal
              key={i}
              delay={i * 100}
              // Added a dynamic class to center the 3rd item on mobile (col-span-2)
              // but keep it standard on desktop (md:col-span-1)
              className={`flex flex-col items-center text-center gap-3 md:p-8 ${
                i === 2 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <c.icon className="h-8 w-8 text-leaf shrink-0" />
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary text-balance">
                {c.t}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story() {
  // We mapped the detailed historical text provided by the client into the timeline design.
  const timeline = [
    {
      year: "2021",
      title: "Niramayah Solutions is Founded",
      body: "Niramayah Solutions was founded in 2021 by Mr. Vishnu Pandey during the COVID-19 pandemic with a vision of creating healthier, safer, and pest-free environments for homes, businesses, and industries. The organization was further strengthened through the contributions of Mrs. Sunita Pandey and Mr. Kavi Arason, who played a key role in establishing and expanding the business.",
    },
    {
      year: "2026",
      title: "Co-Founder Sudhir Mishra Joins",
      body: "In 2026, Mr. Sudhir Mishra joined as Co-Founder, bringing over 18 years of industry experience. Having built his career with PCI, ISS Hicare, and Arbuda Agrochemicals Ltd., where he last served as NSM (National Sales Manager), he has extensive expertise in operations, technical services, business development, sales leadership, and channel management.",
    },
    {
      year: "Today",
      title: "Led by Experts, Driven by Science",
      body: "Today, Mr. Vishnu Pandey serves as the Mentor, guiding the company's long-term vision and strategic direction. Niramayah Solutions is led by Co-Founder Sudhir Mishra, with support of Sunita Pandey and Kavi Arason. The company delivers scientifically driven, safe, eco-conscious, and effective pest management solutions across residential, commercial, industrial, healthcare, hospitality, and infrastructure sectors.",
    },
  ];

  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* LEFT COLUMN */}
          <Reveal>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl leading-[1.15]">
              A healthy environment is the
              <span className="italic text-leaf block sm:inline">
                {" "}
                foundation of a healthy life.
              </span>
            </h2>

            <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 text-sm md:text-base text-foreground/80 text-pretty leading-relaxed">
              <p>
                What began as a focused tactical initiative has grown into a
                trusted pest management company built on quality, integrity, and
                customer satisfaction. Our professional journey also includes
                working across India and several international markets,
                including Thailand, Vietnam, Malaysia, Nepal, and Kenya.
              </p>
            </div>

            <div className="mt-8 md:mt-10 rounded-2xl bg-ivory-deep p-6 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <Heart className="h-5 w-5 text-leaf shrink-0" />
                <h3 className="font-bold text-primary">
                  The Meaning of Niramayah
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                Our name is inspired by the Sanskrit prayer:
                <br />
                <br />
                <strong className="text-primary font-medium tracking-wide">
                  "सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः॥"
                </strong>
                <br />
                <span className="italic">
                  "May all be happy. May all be free from illness."
                </span>
                <br />
                <br />
                This philosophy continues to inspire every service we provide
                and every relationship we build.
              </p>
            </div>
          </Reveal>

          {/* RIGHT COLUMN */}
          <Reveal delay={120}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-glow">
                <Image
                  src={aboutUsImg}
                  alt="A family relaxing safely in their home protected by Niramayah"
                  /* Adjusted height to be significantly taller to accommodate the squarish aspect ratio and prevent cropping */
                  className="h-[350px] sm:h-[450px] lg:h-[500px] w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] opacity-90 font-medium">
                    Our Deepest Purpose
                  </div>
                  <div className="mt-1 font-display text-lg sm:text-xl leading-tight">
                    Free from disease.
                  </div>
                </div>
              </div>

              {/* Added ml-4 on mobile so the timeline numbers don't bleed off screen */}
              <ol className="mt-10 ml-4 md:ml-0 relative border-l border-border pl-6">
                {timeline.map((t, i) => (
                  <li key={t.year} className="relative pb-10 last:pb-0">
                    <span className="absolute -left-[33px] top-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-leaf text-[10px] font-bold text-white shadow-soft">
                      {i + 1}
                    </span>
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-leaf">
                      {t.year}
                    </div>
                    <div className="mt-1 font-display text-base sm:text-lg text-primary leading-snug">
                      {t.title}
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty">
                      {t.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-sage-soft/30 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-8">
        {/* <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-soft backdrop-blur-md">
            <Sprout className="h-3.5 w-3.5 text-leaf" /> Our Story & Mission
          </div>
        </Reveal> */}

        <Reveal delay={100}>
          {/* Main Heading */}
          <h1 className="mt-6 sm:mt-8 font-display text-4xl leading-[1.1] sm:text-5xl text-primary md:text-7xl lg:text-[80px] text-balance">
            A Healthier Environment <br />
            <span className="italic text-leaf">Starts Right Here</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          {/* Description */}
          <p className="mx-auto mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed text-pretty">
            <span className="font-semibold text-primary">
              "Our mission is not merely to eliminate pests - it is to restore
              peace of mind, protect public health, and leave every environment
              safer than we found it."
            </span>{" "}
            <br className="hidden md:block" />
            <span className="text-sm md:text-base">
              — Core Mission, Niramayah Solutions
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Values() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Safety First",
      body: "Every product and protocol is chosen to protect human health, pets, and the environment - not just to eliminate pests.",
    },
    {
      icon: FileText,
      title: "Transparency",
      body: "We document every visit, every product applied, and every recommendation. Our clients never wonder what was done or why.",
    },
    {
      icon: BadgeCheck,
      title: "Accountability",
      body: "We stand behind our work. If a treatment does not perform, we return and make it right - at no additional cost.",
    },
    {
      icon: BookOpen,
      title: "Continual Learning",
      body: "Our team undergoes regular training on emerging treatment technologies.",
    },
    {
      icon: Leaf,
      title: "Eco-Responsibility",
      body: "We actively reduce our chemical footprint through bio-rational products, exclusion techniques, and habitat modification advice.",
    },
    {
      icon: Handshake,
      title: "Client Partnership",
      body: "We view each engagement as a long-term relationship built on consistent service quality and honest communication.",
    },
  ];

  return (
    <section className="relative bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-24 leaf-divider opacity-60"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3.5 py-1 text-xs font-medium text-primary">
              <Compass className="h-3.5 w-3.5" /> What Drives Us
            </span> */}
            <h2 className="mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Our Values & Commitments
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="group h-full rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                {/* Flex container to keep Icon and Title side-by-side */}
                <div className="flex items-center gap-4 mb-5">
                  {/* Added shrink-0 to prevent the icon container from squishing */}
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-leaf transition group-hover:bg-gradient-leaf group-hover:text-white">
                    <v.icon className="h-5 w-5" />
                  </div>

                  {/* Removed mt-5 and added leading-tight for better alignment */}
                  <div className="font-display text-xl text-primary leading-tight">
                    {v.title}
                  </div>
                </div>

                <p className="text-sm text-foreground/75 text-pretty">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. HOW WE WORK ---------- */

function HowWeWork() {
  const steps = [
    {
      n: "01",
      icon: PhoneCall,
      title: "We listen first",
      body: "A quick call to understand the pest, the property and anyone sensitive at home.",
    },
    {
      n: "02",
      icon: Search,
      title: "We inspect carefully",
      body: "Room by room, corner by corner, to find the source — not just the symptom.",
    },
    {
      n: "03",
      icon: FileText,
      title: "We explain the plan",
      body: "A written report, the exact treatment, what it costs and how long it takes.",
    },
    {
      n: "04",
      icon: ShieldCheck,
      title: "We treat safely",
      body: "Targeted, low-residue application with clear before-and-after instructions.",
    },
    {
      n: "05",
      icon: Compass,
      title: "Post-Service Guidance",
      body: "We check in with you and provide clear guidance to prevent the pests from returning.",
    },
  ];
  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <HomeIcon className="h-3.5 w-3.5" /> When we visit
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              What it actually feels like when we{" "}
              <span className="block sm:inline italic text-leaf">
                step inside.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground text-pretty">
              No clipboards barked at you. No mystery chemicals. Just a calm,
              ordered process.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-16 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full rounded-3xl border border-border bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-leaf text-white">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-2xl text-amber-warm/70">
                    {s.n}
                  </div>
                </div>
                <div className="mt-4 font-display text-lg text-primary">
                  {s.title}
                </div>
                <p className="mt-2 text-sm text-foreground/75">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. REFERRAL TRIGGERS & COMMERCIAL TRUST ---------- */

function TrustSection() {
  const appreciates = [
    "Clear Explanations Before Treating",
    "Child & Pet-Safe Protocols",
    "On-Time Visits & Scheduling",
    "Absolutely No Hidden Costs",
    "We Honour Our Warranties",
    "We Never Oversell Services",
  ];
  const businesses = [
    "Restaurants",
    "Clinics",
    "Schools",
    "Warehouses",
    "Corporate Offices",
    "Retail Shops",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 md:py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-[360px] w-[360px] rounded-full bg-amber-warm/15 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3.5 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Genuine Reputation
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Why customers <span className="italic text-leaf">refer us.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-muted-foreground text-pretty mb-8">
              We don't ask for trust—we earn it by doing the small, important
              things right every single time we enter a property.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {appreciates.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs sm:text-sm font-medium text-primary bg-white/60 p-3 rounded-xl border border-border/50"
                >
                  <CheckCircle2 className="h-4 sm:h-5 w-4 sm:w-5 text-leaf shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-[2.5rem] border border-border bg-white p-6 sm:p-8 md:p-12 shadow-soft text-center">
              <Building2 className="h-10 w-10 sm:h-12 sm:w-12 text-amber-warm mx-auto mb-5 sm:mb-6" />
              <h3 className="font-display text-2xl sm:text-3xl text-primary mb-3 sm:mb-4">
                Trusted By Homes & Businesses
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8">
                From 1-BHK apartments to massive commercial facilities, our team
                is equipped to handle complex pest environments safely and
                discreetly.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {businesses.map((biz) => (
                  <span
                    key={biz}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-secondary text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full border border-border"
                  >
                    {biz}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. LOCAL AUTHORITY / SEO ---------- */

export function LocalAuthority() {
  const areas = ["Pan India"];
  return (
    <section className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3.5 py-1 text-xs font-medium text-primary">
              <MapPin className="h-3.5 w-3.5" />
              Local service, real presence
            </span> */}
            <h2 className="mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Why Mumbai homes need <br />{" "}
              <span className="italic text-leaf">specialized care.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-muted-foreground text-pretty">
              High humidity, dense building structures, and shared community
              walls mean pests travel fast. Our local technicians understand the
              unique structural challenges of the city, allowing us to treat the
              source, not just the symptoms.
            </p>

            <div className="mt-8 mb-6">
              <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
                Core Areas We Serve
              </div>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {areas.map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-primary shadow-sm"
                  >
                    <MapPin className="h-4 w-4 text-leaf shrink-0" />{" "}
                    <span className="truncate">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium text-amber-warm italic">
              Expanding to nearby regions. Call to confirm availability.
            </p>
          </Reveal>

          {/* Map Container */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-glow h-[400px] w-full">
              <iframe
                src="https://maps.google.com/maps?q=Unit%20%233,%20The%20Heights%20Marol%20Maroshi%20Bus%20Depot,%20Andheri%20East,%20Mumbai-400059&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. TRUE SAFETY PROMISE ---------- */

export function SafetyPromise() {
  const points = [
    "Treatments selected specifically for residential environments",
    "Pet-aware application — no exposed baits or unsafe sprays",
    "Clear pre-service and post-service safety instructions",
    "Personal protective equipment for our team",
  ];

  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-border bg-white shadow-glow">
          <div className="grid lg:grid-cols-2">
            {/* FIXED: Replaced non-existent h-66/h-90 with standard h-72/h-96. 
                Added lg:h-full so the image perfectly matches the text container's height on desktop. */}
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[450px] w-full">
              <Image
                src={safetyPromise}
                alt="A safe home environment"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent" />
              {/* <div className="absolute left-4 top-4 sm:left-5 sm:top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-leaf shadow-soft">
                <ShieldCheck className="h-3.5 w-3.5" /> Safety Promise
              </div> */}
            </div>

            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
              <Reveal>
                <h2 className="font-display text-2xl sm:text-3xl text-primary md:text-4xl">
                  Treatments selected with families, children, and pets{" "}
                  <span className="italic text-leaf">in mind.</span>
                </h2>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base text-foreground/80 text-pretty">
                  Safety is not an afterthought — it is the entire reason we
                  exist. Every method and dose has to clear a single test: would
                  we be comfortable using it in our own homes?
                </p>
                <ul className="mt-6 sm:mt-7 space-y-3">
                  {points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-xs sm:text-sm font-medium text-foreground/85"
                    >
                      <span className="mt-0.5 grid h-4 w-4 sm:h-5 sm:w-5 flex-none place-items-center rounded-full bg-secondary text-leaf">
                        <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. AUTHENTIC TESTIMONIAL ---------- */

function TestimonialBanner() {
  return (
    <section className="bg-ivory-deep py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <div className="flex justify-center gap-1 text-amber-warm mb-5 sm:mb-6">
            <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
            <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-current" />
          </div>
          <p className="font-display text-xl sm:text-2xl leading-snug text-primary md:text-3xl text-balance">
            "They walked through the house slowly, explained exactly what they
            were doing, and treated our kitchen like it was their own. Three
            years in, they are still our trusted pest control team."
          </p>
          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <div className="grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full bg-primary text-white font-display text-base sm:text-lg">
              S
            </div>
            <div className="text-left">
              <div className="font-bold text-primary text-sm sm:text-base">
                Sneha R.
              </div>
              <div className="text-[10px] sm:text-xs">Google Review</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 11. FINAL CTA (Friction Removal) ---------- */

export function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground py-16 md:py-24 lg:py-32">
        <div
          aria-hidden
          className="absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-leaf/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-amber-warm/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <Reveal>
            {/* <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium border border-white/20">
              <Sparkles className="h-3.5 w-3.5 text-amber-warm" /> Ready when
              you are
            </span> */}
            <h2 className="mt-5 sm:mt-6 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Trusted pest protection starts with
              <span className="block italic text-amber-warm">
                {" "}
                people who care.
              </span>
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-pretty text-white/80 max-w-2xl mx-auto">
              Tell us what is going on at home. We will inspect, explain, and
              only treat if it is actually needed.
            </p>

            {/* Buttons stack cleanly on mobile */}
            {/* CTAs always remain in one row */}
            <div className="mx-auto mt-8 grid w-full max-w-md grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-3">
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  document.body.style.overflow = "hidden";
                }}
                className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full bg-gradient-amber px-2.5 py-3 text-[11px] font-bold text-accent-foreground shadow-amber transition hover:-translate-y-0.5 sm:w-auto sm:gap-2 sm:rounded-full sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <span className="truncate">Book Appointment</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </button>

              <a
                href="tel:+919136449149"
                className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-3 text-[11px] font-bold text-primary-foreground transition hover:bg-white/15 sm:w-auto sm:gap-2 sm:rounded-full sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span className="truncate">Call Now</span>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 text-[10px] sm:text-xs md:text-sm font-medium text-white/80">
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                Free Inspection
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                Transparent Pricing
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                No Obligation
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 animate-fade-in text-left">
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
            <div className="p-1">
              <AppointmentForm sourcePage="About Page Final CTA" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function AboutClientPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <Certifications />
        <Story />
        <Values />
        {/* <HowWeWork /> */}
        {/* <TrustSection /> */}
        <LocalAuthority />
        <SafetyPromise />
        <TestimonialBanner />
        <FinalCTA />
      </main>
      <MobileBar />
    </div>
  );
}
