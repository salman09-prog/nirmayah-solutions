import Image from "next/image";
import Link from "next/link";
import { PhoneCall, MessageCircle, Mail, MapPin } from "lucide-react";
import logo from "@/public/logo.jpeg";

const MAPS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=Mumbai,+Maharashtra";

const services = [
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
];

const company = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact & Support", href: "/contact" },
];

const serviceAreas = [{ label: "Pan India", href: "/contact#area" }];

function FooterHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`text-center text-[11px] font-bold uppercase tracking-[0.18em] text-leaf sm:text-xs ${className}`}
    >
      {children}
    </div>
  );
}

function FooterLinks({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="mt-3 space-y-2 text-center sm:mt-4 sm:space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="text-xs font-medium text-foreground/75 transition-colors duration-200 hover:text-leaf sm:text-sm"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-ivory-deep">
      <div className="mx-auto max-w-7xl px-5 py-10 text-center md:px-8 md:py-16">
        {/* ================= MOBILE LAYOUT ================= */}
        <div className="lg:hidden">
          {/* Brand */}
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <Image
                src={logo}
                alt="Niramayah Solutions"
                className="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-1 shadow-soft sm:h-12 sm:w-12"
              />

              <div className="text-center">
                <div className="font-display text-xl text-primary sm:text-lg">
                  Niramayah Solutions
                </div>

                <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[9px]">
                  सुरक्षा की अदृश्य दिवार
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-center text-sm leading-6 text-muted-foreground text-pretty">
              Protecting homes, families, and businesses through safe,
              professional, and reliable pest management.
            </p>
          </div>

          {/* Services + Company */}
          <div className="grid grid-cols-2 gap-x-6">
            <div className="flex flex-col items-center text-center">
              <FooterHeading>Services</FooterHeading>
              <FooterLinks items={services} />
            </div>

            <div className="flex flex-col items-center text-center">
              <FooterHeading>Company</FooterHeading>
              <FooterLinks items={company} />

              {/* Service Areas below Company */}
              <div className="mt-7 flex flex-col items-center text-center">
                <FooterHeading>Service Areas</FooterHeading>
                <FooterLinks items={serviceAreas} />
              </div>
            </div>
          </div>

          {/* Contact section */}
          <div className="mt-8 flex flex-col items-center text-center">
            <FooterHeading className="w-full translate-x-12 !text-left">
              Contact
            </FooterHeading>

            <div className="mt-4 grid w-full grid-cols-2 gap-x-5">
              {/* Contact details */}
              <ul className="flex flex-col items-center space-y-3 text-center text-xs font-medium text-foreground/80 sm:text-sm">
                <li>
                  <a
                    href="tel:+919136449149"
                    className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                  >
                    <PhoneCall className="h-4 w-4 shrink-0 text-leaf" />

                    <span className="leading-5">
                      +91 91364 49149
                      <br />
                      +91 91364 49150
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-leaf" />

                    <span>WhatsApp 7am — 10pm</span>
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:info@niramayahsolutions.in"
                    className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-leaf" />

                    <span className="break-all">
                      [info@niramayahsolutions.in](mailto:info@niramayahsolutions.in)
                    </span>
                  </a>
                </li>
              </ul>

              {/* Headquarters */}
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 text-center text-xs font-medium text-foreground/80 transition-colors hover:text-leaf sm:text-sm"
              >
                <MapPin className="h-4 w-4 shrink-0 text-leaf" />

                <span className="leading-snug">
                  Headquarters
                  <br />
                  <span className="text-[10px] font-normal leading-5 text-muted-foreground sm:text-xs">
                    Unit #3, The Heights Marol
                    <br />
                    Maroshi Bus Depot,
                    <br />
                    Andheri East,
                    <br />
                    Mumbai-400059
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP LAYOUT ================= */}
        <div className="hidden lg:grid lg:grid-cols-[1.3fr_repeat(3,1fr)_1.2fr] lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center gap-2">
              <Image
                src={logo}
                alt="Niramayah Solutions"
                className="h-12 w-12 shrink-0 rounded-full bg-white object-contain p-1 shadow-soft"
              />

              <div className="text-center">
                <div className="font-display text-lg text-primary">
                  Niramayah Solutions
                </div>

                <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  सुरक्षा की अदृश्य दिवार
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-xs text-center text-sm leading-6 text-muted-foreground text-pretty">
              Protecting homes, families, and businesses through safe,
              professional, and reliable pest management.
            </p>
          </div>

          {/* Services */}
          <div className="flex flex-col items-center text-center">
            <FooterHeading>Services</FooterHeading>
            <FooterLinks items={services} />
          </div>

          {/* Company */}
          <div className="flex flex-col items-center text-center">
            <FooterHeading>Company</FooterHeading>
            <FooterLinks items={company} />
          </div>

          {/* Service Areas */}
          <div className="flex flex-col items-center text-center">
            <FooterHeading>Service Areas</FooterHeading>
            <FooterLinks items={serviceAreas} />
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center">
            <FooterHeading>Contact</FooterHeading>

            <ul className="mt-4 flex flex-col items-center space-y-4 text-center text-sm font-medium text-foreground/80">
              <li>
                <a
                  href="tel:+919136449149"
                  className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                >
                  <PhoneCall className="h-4 w-4 shrink-0 text-leaf" />

                  <span className="leading-5">
                    +91 91364 49149
                    <br />
                    +91 91364 49150
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/919136449149?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-leaf" />

                  <span>WhatsApp 7am — 10pm</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@niramayahsolutions.in"
                  className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                >
                  <Mail className="h-4 w-4 shrink-0 text-leaf" />

                  <span className="break-all">
                    [info@niramayahsolutions.in](mailto:info@niramayahsolutions.in)
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 transition-colors hover:text-leaf"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-leaf" />

                  <span className="leading-snug">
                    Headquarters
                    <br />
                    <span className="text-xs font-normal text-muted-foreground">
                      Unit #3, The Heights Marol
                      <br />
                      Maroshi Bus Depot, Andheri
                      <br />
                      East, Mumbai-400059
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 border-t border-border pt-5 text-center text-[11px] text-muted-foreground sm:text-xs md:flex-row">
          <div>
            © {new Date().getFullYear()} Niramayah Solutions. Healthy Home
            Protection.
          </div>

          <div className="flex flex-wrap justify-center gap-4 font-medium sm:gap-5">
            <Link href="#" className="transition-colors hover:text-primary">
              Privacy
            </Link>

            <Link href="#" className="transition-colors hover:text-primary">
              Terms
            </Link>

            <Link href="#" className="transition-colors hover:text-primary">
              Warranty
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
