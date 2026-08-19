"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import familyImg from "@/public/family.jpg";

const REVIEWS = [
  {
    name: "Priya & Rohit M.",
    role: "Homeowners · Bengaluru",
    q: "The team treated our home like their own. The kids went back to playing on the floor the same evening. Truly safe service.",
  },
  {
    name: "Ananya K.",
    role: "Mother of two · Pune",
    q: "Polite, on-time, and patient with my questions. The follow-up visit caught something we would have missed.",
  },
  {
    name: "GreenLeaf Cafe",
    role: "Restaurant · Mumbai",
    q: "Our monthly IPM contract has kept us 100% audit-ready. Reports are detailed, technicians are professional.",
  },
  {
    name: "Vikram S.",
    role: "Homeowner · Delhi",
    q: "Termites were a nightmare. Niramayah gave us a 5-year warranty and the peace of mind that came with it.",
  },
];

/* ---------- Custom Reveal for Alternating Mobile Slide ---------- */
function MobileSlideReveal({
  children,
  delay = 0,
  isLeft,
}: {
  children: React.ReactNode;
  delay?: number;
  isLeft: boolean;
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
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out w-full
        ${shown ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 md:translate-y-8"} 
        ${!shown && isLeft ? "max-md:-translate-x-12" : ""} 
        ${!shown && !isLeft ? "max-md:translate-x-12" : ""}
      `}
    >
      {children}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="bg-ivory-deep py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Loved by families
              </span> */}
              <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">
                A home is a feeling.{" "}
                <span className="italic">We protect it.</span>
              </h2>
              <div className="mt-8 overflow-hidden rounded-3xl shadow-glow">
                <Image
                  src={familyImg}
                  alt="Happy family at home"
                  className="h-72 w-full object-cover md:h-96"
                />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {REVIEWS.map((r, i) => {
              const isEven = i % 2 === 0;

              return (
                // We keep the masonry translate-y offset on the parent div so it doesn't conflict with our animation transforms
                <div key={r.name} className={!isEven ? "md:translate-y-8" : ""}>
                  <MobileSlideReveal isLeft={isEven} delay={i * 80}>
                    <figure className="rounded-3xl border border-border bg-white p-6 shadow-soft h-full">
                      <div className="flex items-center gap-1 text-amber-warm">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/85 text-pretty">
                        &quot;{r.q}&quot;
                      </blockquote>
                      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-leaf font-display text-white">
                          {r.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-primary">
                            {r.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {r.role}
                          </div>
                        </div>
                      </figcaption>
                    </figure>
                  </MobileSlideReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
