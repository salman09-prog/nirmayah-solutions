import Image from "next/image";
import { Reveal } from "@/components/Reveal";

import zoneKitchen from "@/public/zone-kitchen.jpg";
import zoneWalls from "@/public/zone-walls.jpg";
import zoneStorage from "@/public/zone-storage.jpg";

const CASES = [
  { problem: "Severe cockroach infestation in restaurant kitchen", inspection: "Identified harbourage behind equipment & drains", treatment: "IPM with bait + insect growth regulator", result: "Zero sightings within 14 days · monthly contract active", img: zoneKitchen, tag: "Commercial Kitchen" },
  { problem: "Termite damage in wooden roof beams", inspection: "Mud tubes traced to garden boundary wall", treatment: "Soil drilling + chemical barrier, 5-yr warranty", result: "Damage halted · annual inspection scheduled", img: zoneWalls, tag: "Residential" },
  { problem: "Persistent rodents in retail storeroom", inspection: "Three entry points along loading dock", treatment: "Exclusion + tamper-proof bait stations", result: "Trap activity 0 after week 3 · audit-ready", img: zoneStorage, tag: "Retail Storage" },
];

export function CaseStudies() {
  return (
    <section id="results" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            {/* <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">Real results</span> */}
            <h2 className="mt-3 font-display text-4xl text-primary md:text-5xl">From problem to peace of mind.</h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.tag} delay={i * 100}>
              <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
                <div className="relative h-48">
                  <Image src={c.img} alt={c.tag} className="h-full w-full object-cover" />
                  {/* <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-primary">{c.tag}</span> */}
                </div>
                <div className="space-y-4 p-6">
                  {[
                    { k: "Problem", v: c.problem, c: "text-amber-warm" },
                    { k: "Inspection", v: c.inspection, c: "text-leaf" },
                    { k: "Treatment", v: c.treatment, c: "text-leaf" },
                    { k: "Result", v: c.result, c: "text-primary" },
                  ].map(row => (
                    <div key={row.k} className="border-l-2 border-sage-soft pl-3">
                      <div className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${row.c}`}>{row.k}</div>
                      <div className="mt-1 text-sm text-foreground/85">{row.v}</div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}