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

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-10 pb-16 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-16 lg:pb-24">
            {/* LEFT */}
            <div className="relative">
              {/* <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/70 px-4 py-1.5 text-xs font-medium text-primary">
                  <Sparkles className="h-3.5 w-3.5 text-amber-warm" /> Trusted by
                  5,000+ households
                </span>
              </Reveal> */}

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
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {/* Changed to a button to open the modal */}
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                      document.body.style.overflow = "hidden"; // Prevent scrolling
                    }}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-amber px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-amber transition hover:-translate-y-0.5"
                  >
                    Book Appointment
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href="https://wa.me/910000000000?text=Hi%20Nirmayah%20Team!%20I%20just%20submitted%20a%20request%20online%20and%20need%20urgent%20assistance."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-6 py-3.5 text-sm font-semibold text-primary hover:bg-secondary transition"
                  >
                    <MessageCircle className="h-4 w-4 text-leaf" /> WhatsApp Us
                  </a>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border/60 pt-5 sm:grid-cols-4">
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
            <div className="relative h-[560px] md:h-[640px]">
              <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] shadow-glow">
                <Image
                  src={heroHome}
                  alt="Safe healthy home interior"
                  className="h-full w-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
              </div>

              {/* <div className="absolute -left-2 bottom-12 w-[55%] max-w-[280px] overflow-hidden rounded-2xl border-4 border-ivory shadow-glow animate-float"> */}
                {/* <Image
                  src={technicianImg}
                  alt="Nirmayah trained technician"
                  className="h-56 w-full object-cover"
                /> */}
                {/* <div className="bg-white p-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-leaf animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                      On the way
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-primary">
                    Ravi · Senior Technician
                  </div>
                </div> */}
              {/* </div> */}

              <div className="absolute right-4 top-6 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-glow animate-float-delayed">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-leaf text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    Certified
                  </div>
                  <div className="text-sm font-semibold text-primary">
                    100% Safe Treatments
                  </div>
                </div>
              </div>

              {/* <div className="absolute right-6 bottom-20 rounded-2xl bg-white/95 px-4 py-3 shadow-glow animate-float">
                <div className="flex items-center gap-1 text-amber-warm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs font-medium text-primary">
                  4.9 / 5 · 1,200+ reviews
                </div>
              </div> */}

              <div className="absolute left-1/2 top-1/3 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-warm animate-pulse-ring" />
            </div>
          </div>
        </section>

        {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
            {/* Dark Blurred Backdrop */}
            <div
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Modal Container */}
            <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin rounded-3xl bg-white shadow-2xl">
              {/* Close Button */}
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

              {/* Render the Appointment Form Component */}
              <div className="p-1">
                <AppointmentForm sourcePage="Homepage Hero" />
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
