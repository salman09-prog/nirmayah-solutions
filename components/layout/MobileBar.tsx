import { PhoneCall, MessageCircle, Calendar } from "lucide-react";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden pointer-events-none">
      <div className="pointer-events-auto mx-2 mb-2 grid grid-cols-3 gap-1.5 rounded-[12px] border border-border bg-white/95 p-1.5 shadow-glow backdrop-blur-md">
        <a
          href="tel:+910000000000"
          className="flex flex-col items-center justify-center gap-1 rounded-lg bg-secondary py-1.5 text-[10px] font-semibold text-primary transition-colors active:bg-secondary/70"
        >
          <PhoneCall className="h-3.5 w-3.5 text-leaf" />
          <span>Call</span>
        </a>

        <a
          href="https://wa.me/910000000000?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-lg bg-leaf py-1.5 text-[10px] font-semibold text-white transition-opacity active:opacity-80"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>

        <a
          href="#inspection"
          className="flex flex-col items-center justify-center gap-1 rounded-lg bg-gradient-amber py-1.5 text-[10px] font-semibold text-accent-foreground transition-opacity active:opacity-80"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Inspection</span>
        </a>
      </div>
    </div>
  );
}