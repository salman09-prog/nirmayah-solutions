import Image from "next/image";
import Link from "next/link";
import { PhoneCall, MessageCircle, Mail, MapPin } from "lucide-react";
import logo from "@/public/logo.jpeg";

/* ---------- GLOBAL MAPS LINK ---------- */
const MAPS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=Mumbai,+Maharashtra";

export function Footer() {
  const cols = [
    {
      h: "Services",
      items: [
        { label: "Termite Control", href: "/services/termite-control" },
        {
          label: "Cockroach Control",
          href: "/services/cockroach-management-services",
        },
        {
          label: "Rodent Control",
          href: "/services/rodent-management-services",
        },
        {
          label: "Mosquito Control",
          href: "/services/mosquitoes-management-services",
        },
        {
          label: "Bed Bug Treatment",
          href: "/services/bed-bug-management-services",
        },
        { label: "Commercial IPM", href: "/services/commercial-pest-mgmt" },
      ],
    },
    {
      h: "Company",
      items: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Contact & Support", href: "/contact" },
      ],
    },
    {
      h: "Service Areas",
      items: [
        // { label: "Mumbai", href: "/contact#area" },
        // { label: "Navi Mumbai", href: "/contact#area" },
        // { label: "Thane", href: "/contact#area" },
        // { label: "Mira Road", href: "/contact#area" },
        // { label: "Andheri", href: "/contact#area" },
        // { label: "Borivali", href: "/contact#area" },
        { label: "Pan India", href: "/contact#area" },
      ],
    },
  ];

  return (
    <footer className="bg-ivory-deep border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-12 md:py-16 md:px-8">
        {/* Responsive Grid: 2 cols on mobile/tablet, 5 cols on desktop */}
        <div className="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-10 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.2fr] lg:gap-12">
          {/* Brand Column - Centered on Mobile, Left on Desktop */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center text-center lg:items-start lg:text-left mb-4 lg:mb-0">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Image
                src={logo}
                alt="Niramayah Solutions"
                className="h-14 w-14 sm:h-12 sm:w-12 rounded-full bg-white object-contain p-1 shadow-soft shrink-0"
              />
              <div>
                <div className="font-display text-xl sm:text-lg text-primary">
                  Niramayah Solutions
                </div>
                <div className="text-[10px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
                  सुरक्षा की अदृश्य दिवार
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm lg:max-w-xs text-sm text-muted-foreground text-pretty">
              Protecting homes, families, and businesses through safe,
              professional, and reliable pest management.
            </p>
          </div>

          {/* Navigation Columns - Centered on Mobile */}
          {cols.map((c) => (
            <div
              key={c.h}
              className="col-span-1 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-leaf">
                {c.h}
              </div>
              <ul className="mt-4 space-y-2.5 sm:space-y-3">
                {c.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-foreground/75 hover:text-leaf transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column - Centered on Mobile */}
          <div className="col-span-1 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-leaf">
              Contact
            </div>
            <ul className="mt-4 space-y-3 sm:space-y-4 text-xs sm:text-sm font-medium text-foreground/80 w-full">
              <li>
                <a
                  href="tel:+910000000000"
                  className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 hover:text-leaf transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  <span className="truncate">+91 91364 49149</span>
                </a>
                <a
                  href="tel:+910000000000"
                  className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 hover:text-leaf transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  <span className="truncate">+91 91364 49150</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/910000000000?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 hover:text-leaf transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  <span className="truncate">WhatsApp 7am — 10pm</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:care@niarmayah.in"
                  className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 hover:text-leaf transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                  <span className="truncate">info@niramayahsolutions.in</span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-center lg:justify-start gap-2 sm:gap-2.5 hover:text-leaf transition-colors"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />
                  <span className="leading-snug text-pretty text-center lg:text-left">
                    Headquarters <br />
                    <span className="text-[10px] sm:text-xs font-normal text-muted-foreground">
                      Unit #3, The Heights Marol Maroshi Bus Depot, Andheri
                      East, Mumbai-400059
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Stacks on mobile, inline on desktop */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-[11px] sm:text-xs text-muted-foreground text-center md:text-left">
          <div>
            © {new Date().getFullYear()} Niramayah Solutions. Healthy Home
            Protection.
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 font-medium">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Warranty
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
