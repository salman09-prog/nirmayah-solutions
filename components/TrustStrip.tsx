import { Check } from "lucide-react";

export function TrustStrip() {
  const items = [
    "Eco-Certified",
    "ISO 9001",
    "Govt. Approved",
    "Insured Service",
    "Pet-Safe Formula",
    "24/7 Support",
  ];

  return (
    <section className="border-y border-border/60 bg-ivory-deep">
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* Changes:
          1. w-fit mx-auto (mobile): Centers the entire column block on the screen.
          2. items-start (mobile): Aligns the checkmarks in a straight vertical line.
          3. md:w-full md:items-center (desktop): Restores full width and row alignment.
        */}
        <div className="mx-auto flex w-fit flex-col items-start gap-y-4 md:w-full md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-10 md:gap-y-4">
          {items.map((i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
            >
              <Check className="h-3.5 w-3.5 text-leaf shrink-0" /> {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
