"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { AppointmentForm } from "@/components/AppointmentForm";

import heroHome from "@/public/hero-home.png";
import technicianImg from "@/public/technician.jpg";

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="top" className="relative overflow-hidden bg-gradient-hero">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-sage-soft/60 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-40 h-[360px] w-[360px] rounded-full bg-amber-warm/20 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-16 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-12 lg:pb-32">
          {/* LEFT */}
          <div className="relative">
            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] text-primary md:text-6xl lg:text-[68px]">
                Protecting Spaces,
                <span className="block italic text-leaf">
                  Preserving Lives.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
                Science-led, eco-responsible pest management solution for
                healthier and safer environments.
              </p>
            </Reveal>

            <Reveal delay={240}>
              {/* Changed container to grid-cols-2 on mobile, flex on desktop */}
              <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    document.body.style.overflow = "hidden";
                  }}
                  /* Adjusted padding, font size, and gaps for mobile, restored with sm: prefixes for desktop */
                  className="group inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-amber px-2 py-3 text-[11px] font-semibold tracking-tight text-accent-foreground shadow-amber transition hover:-translate-y-0.5 sm:w-auto sm:gap-2 sm:px-7 sm:py-3.5 sm:text-sm sm:tracking-normal"
                >
                  <span className="truncate">Book Appointment</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                </button>
                <a
                  href="https://wa.me/919136449149?text=Hi%20Niramayah%20Team!%20I%20just%20submitted%20a%20request%20online%20and%20need%20urgent%20assistance."
                  target="_blank"
                  rel="noopener noreferrer"
                  /* Adjusted padding, font size, and gaps for mobile, restored with sm: prefixes for desktop */
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-primary/15 bg-white px-2 py-3 text-[11px] font-semibold tracking-tight text-primary transition hover:bg-secondary sm:w-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm sm:tracking-normal"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-leaf sm:h-4 sm:w-4" />
                  <span className="truncate">WhatsApp Us</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border/60 pt-6 sm:grid-cols-4">
                {[
                  { v: 4, s: "+", l: "Years Experience" },
                  { v: 100, s: "+", l: "Homes Protected" },
                  { v: 90, s: "%", l: "Satisfaction" },
                  { v: 24, s: "h", l: "Response Time" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="font-display text-3xl text-primary">
                      <Counter to={s.v} suffix={s.s} />
                    </dt>
                    <dd className="mt-1 text-xs text-muted-foreground">
                      {s.l}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* RIGHT */}
          <div className="relative h-[380px] sm:h-[500px] lg:h-[640px] mt-6 lg:mt-0">
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] shadow-glow">
              <Image
                src={heroHome}
                alt="Safe healthy home interior"
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>

            <div className="absolute right-4 top-6 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-glow animate-float-delayed">
              <div className="grid h-10 w-10 lg:h-11 lg:w-11 place-items-center rounded-xl bg-gradient-leaf text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] lg:text-[11px] uppercase tracking-wider text-muted-foreground">
                  Certified
                </div>
                <div className="text-xs lg:text-sm font-semibold text-primary">
                  100% Safe Treatments
                </div>
              </div>
            </div>

            <div className="absolute left-1/2 top-1/3 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-warm animate-pulse-ring" />
          </div>
        </div>
      </section>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin rounded-3xl bg-white shadow-2xl">
            <button
              onClick={() => {
                setIsModalOpen(false);
                document.body.style.overflow = "auto";
              }}
              className="absolute top-6 right-6 z-20 grid h-8 w-8 place-items-center rounded-full bg-secondary text-primary hover:bg-border transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-1">
              <AppointmentForm sourcePage="Homepage Hero" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}