import { Check } from "lucide-react";

export function TrustStrip() {
  const items = ["Eco-Certified", "ISO 9001", "Govt. Approved", "Insured Service", "Pet-Safe Formula", "24/7 Support"];
  return (
    <section className="border-y border-border/60 bg-ivory-deep">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-6 text-center">
        {items.map(i => (
          <div key={i} className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-leaf" /> {i}
          </div>
        ))}
      </div>
    </section>
  );
}