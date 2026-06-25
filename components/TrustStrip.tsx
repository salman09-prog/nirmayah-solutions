import { Check } from "lucide-react";

export function TrustStrip() {
  const items = ["Eco-Certified", "ISO 9001", "Govt. Approved", "Insured Service", "Pet-Safe Formula", "24/7 Support"];
  
  return (
    <section className="border-y border-border/60 bg-ivory-deep">
      {/* 
        Changes:
        1. flex-col (mobile) -> md:flex-row (desktop)
        2. items-center (default) centers the list vertically
        3. md:flex-wrap ensures desktop behavior remains unchanged
      */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-y-4 px-6 py-6 text-center md:flex-row md:flex-wrap md:justify-center md:gap-x-10 md:gap-y-4">
        {items.map(i => (
          <div key={i} className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-leaf shrink-0" /> {i}
          </div>
        ))}
      </div>
    </section>
  );
}