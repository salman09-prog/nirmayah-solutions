import { PhoneCall, MessageCircle, Calendar } from "lucide-react";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="mx-3 mb-3 grid grid-cols-3 gap-2 rounded-[10px] border border-border bg-white/95 p-2 shadow-glow backdrop-blur">
        <a
          href="tel:+910000000000"
          className="flex flex-col items-center gap-1 rounded-[6px] bg-secondary py-2 text-[11px] font-semibold text-primary"
        >
          <PhoneCall className="h-4 w-4 text-leaf" />
          Call
        </a>

        <a
          href="https://wa.me/910000000000?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 rounded-[6px] bg-leaf py-2 text-[11px] font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <a
          href="#inspection"
          className="flex flex-col items-center gap-1 rounded-[6px] bg-gradient-amber py-2 text-[11px] font-semibold text-accent-foreground"
        >
          <Calendar className="h-4 w-4" />
          Inspection
        </a>
      </div>
    </div>
  );
}