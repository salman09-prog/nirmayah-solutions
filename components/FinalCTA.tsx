import Image from "next/image";
import { Sparkles, ArrowRight, PhoneCall, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import inspectionImg from "@/public/inspection.jpg";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 md:py-32 text-primary-foreground">
      <Image
        src={inspectionImg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/85"
      />
      <div
        aria-hidden
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-amber-warm/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        {/* <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-amber-warm" /> Free inspection
            · No obligation
          </span>
        </Reveal> */}
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-4xl text-pretty md:text-6xl">
            Let's keep your home safe
            <br />
            and <span className="italic text-amber-warm">pest-free.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-white/80">
            Book a free inspection today and bring real peace of mind to the
            people you love most.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+919136449149"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold border border-white/20 hover:bg-white/15 transition"
            >
              <PhoneCall className="h-4 w-4" /> Call Now
            </a>
            <a
              href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary hover:bg-white/90 transition"
            >
              <MessageCircle className="h-4 w-4 text-leaf" /> WhatsApp Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
