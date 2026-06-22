"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  Sparkles,
  Heart,
  ArrowRight,
  Check,
  Plus,
  MapPin,
  Mail,
  Calendar,
  Clock,
  Award,
  Star,
  Zap,
  Send,
  Navigation,
  AlertCircle,
  Map,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";

import { AppointmentForm } from "@/components/AppointmentForm";

/* ---------- GLOBAL MAPS LINK ---------- */
const MAPS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=Mumbai,+Maharashtra";

/* ---------- Reveal ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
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
      style={{ animationDelay: `${delay}ms` }}
      className={`${shown ? "animate-fade-up" : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- 1. EDITORIAL CONTACT HERO (Action-Oriented) ---------- */
function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-hero">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] md:h-[600px] md:w-[800px] -translate-x-1/2 rounded-full bg-sage-soft/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-full bg-amber-warm/15 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center md:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/60 px-3 py-1.5 md:px-4 md:py-1.5 text-[10px] md:text-xs font-semibold uppercase tracking-wider text-primary shadow-soft backdrop-blur-md">
            <Sparkles className="h-3 w-3 md:h-3.5 md:w-3.5 text-amber-warm" />{" "}
            Fast, Safe & Reliable
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 md:mt-8 font-display text-4xl sm:text-5xl leading-[1.1] md:leading-[1.05] text-primary md:text-7xl lg:text-[80px] text-balance">
            Pest problems don't wait. <br className="hidden sm:block" />
            <span className="italic text-leaf">Neither do we.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-6 md:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed text-pretty">
            <span className="font-semibold text-primary">
              Same-day inspections available across Mumbai.
            </span>{" "}
            Skip the automated menus and aggressive sales scripts. Talk to a
            real expert who can schedule your diagnostic visit today.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
            <div className="rounded-2xl sm:rounded-[2rem] border border-border/50 bg-white/60 p-4 sm:p-6 shadow-soft backdrop-blur-md flex flex-col items-center justify-center">
              <Award className="h-5 w-5 sm:h-6 sm:w-6 text-amber-warm mb-2 sm:mb-3" />
              <div className="font-display text-xl sm:text-2xl md:text-3xl text-primary">
                10+ Years
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">
                Experience
              </div>
            </div>
            <div className="rounded-2xl sm:rounded-[2rem] border border-border/50 bg-white/60 p-4 sm:p-6 shadow-soft backdrop-blur-md flex flex-col items-center justify-center">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-leaf mb-2 sm:mb-3" />
              <div className="font-display text-xl sm:text-2xl md:text-3xl text-primary">
                5,000+
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">
                Homes Protected
              </div>
            </div>
            <div className="rounded-2xl sm:rounded-[2rem] border border-border/50 bg-white/60 p-4 sm:p-6 shadow-soft backdrop-blur-md flex flex-col items-center justify-center">
              <div className="flex gap-1 mb-2 sm:mb-3 text-amber-warm">
                <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
              </div>
              <div className="font-display text-xl sm:text-2xl md:text-3xl text-primary">
                4.8★
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">
                Google Rating
              </div>
            </div>
            <div className="rounded-2xl sm:rounded-[2rem] border border-border/50 bg-white/60 p-4 sm:p-6 shadow-soft backdrop-blur-md flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-leaf mb-2 sm:mb-3" />
              <div className="font-display text-lg sm:text-xl md:text-2xl text-primary leading-tight">
                Govt. Approved
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1 text-balance">
                Chemicals & Methods
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 2. QUICK CONTACT CARDS ---------- */
function QuickContact() {
  const items = [
    {
      icon: PhoneCall,
      label: "Phone",
      line: "Talk to a real human, anytime during service hours.",
      href: "tel:+910000000000",
      cta: "Call Now",
      external: false,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      line: "Chat with us, share photos, get quick guidance.",
      href: "https://wa.me/910000000000?text=Hi%20Nirmayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property.",
      cta: "Start Chat",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      line: "Send details and we'll come back with a plan.",
      href: "mailto:care@nirmayah.in",
      cta: "Email Us",
      external: false,
    },
    {
      icon: MapPin,
      label: "Headquarters",
      line: "Visit our main office to discuss commercial contracts.",
      href: MAPS_LINK,
      cta: "Get Directions",
      external: true,
    },
  ];
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-secondary px-3.5 py-1 text-xs font-medium text-primary">
              <Heart className="h-3.5 w-3.5" /> Reach us your way
            </span>
            <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Pick the channel{" "}
              <span className="italic text-leaf">that feels easiest.</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-10 md:mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 70}>
              <a
                href={it.href}
                target={it.external ? "_blank" : "_self"}
                rel={it.external ? "noopener noreferrer" : ""}
                className="group block h-full rounded-2xl sm:rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl sm:rounded-2xl bg-secondary text-leaf transition group-hover:bg-gradient-leaf group-hover:text-white">
                  <it.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="mt-4 sm:mt-5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">
                  {it.label}
                </div>
                <p className="mt-1 text-sm text-foreground/80">{it.line}</p>
                <div className="mt-4 sm:mt-5 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary">
                  {it.cta} <ArrowRight className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ENHANCED MAIN FORM (With Required Email Validation) ---------- */
function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const errors: Record<string, string> = {};
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const location = formData.get("location") as string;
    const property = formData.get("property") as string;
    const urgency = formData.get("urgency") as string;

    if (!name || name.trim().length < 2)
      errors.name = "Please enter your full name.";

    if (!phone || phone.trim().length === 0) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s-]{10,}$/.test(phone)) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }

    // Email is now STRICTLY REQUIRED on the Contact Us page
    if (!email || email.trim().length === 0) {
      errors.email = "Email address is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!location || location.trim().length === 0)
      errors.location = "Please provide your area or location.";
    if (!property) errors.property = "Please select a property type.";
    if (!urgency) errors.urgency = "Please select an urgency level.";

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus("loading");
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Something went wrong.");
      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  const clearFieldError = (fieldName: string) => {
    if (fieldErrors[fieldName])
      setFieldErrors((prev) => ({ ...prev, [fieldName]: "" }));
  };

  return (
    <section id="inspection" className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <Reveal>
            <div className="rounded-3xl lg:rounded-[2rem] border border-border bg-white p-6 sm:p-8 md:p-10 shadow-glow">
              {status === "success" ? (
                <div className="text-center py-8 sm:py-10 animate-fade-in">
                  <div className="mx-auto grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-full bg-leaf/10 text-leaf mb-5 sm:mb-6">
                    <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-primary mb-2 sm:mb-3">
                    Request Received Successfully.
                  </h2>
                  <p className="text-sm sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                    Our team has been alerted. We will call you within 2–4
                    hours.
                  </p>
                  <div className="bg-ivory-deep rounded-2xl p-5 sm:p-6 border border-border/60">
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-warm mb-3 sm:mb-4">
                      Is this an absolute emergency?
                    </div>
                    <p className="text-xs sm:text-sm text-foreground/80 mb-5 sm:mb-6">
                      Don't wait. Chat with our experts directly on our priority
                      line.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href="https://wa.me/910000000000?text=Hi%20Nirmayah%20Team!%20I%20just%20submitted%20a%20request%20online%20and%20need%20urgent%20assistance."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 sm:py-3 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5 transition"
                      >
                        <MessageCircle className="h-4 w-4" /> Message on
                        WhatsApp
                      </a>
                      <a
                        href="tel:+910000000000"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3.5 sm:py-3 text-sm font-bold text-primary hover:bg-secondary transition"
                      >
                        <PhoneCall className="h-4 w-4" /> Call Now
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                    Send us a message
                  </span>
                  <h2 className="mt-2 sm:mt-3 font-display text-2xl sm:text-3xl text-primary md:text-4xl">
                    Tell us what's happening at your property.
                  </h2>
                  <p className="mt-2 sm:mt-3 text-sm sm:text-base text-muted-foreground">
                    We'll reply within a few working hours with next steps.
                  </p>

                  {status === "error" && (
                    <div className="mt-5 sm:mt-6 rounded-xl border border-destructive/30 bg-destructive/10 p-3 sm:p-4 text-xs sm:text-sm font-medium text-destructive flex items-center gap-2 sm:gap-3 animate-fade-in">
                      <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                      {errorMessage}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 sm:mt-8 grid gap-4 md:grid-cols-2"
                  >
                    <input
                      type="text"
                      name="websiteURL"
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* Inject Routing Target for Tracking */}
                    <input
                      type="hidden"
                      name="email_page"
                      value="Contact Page Inline Form"
                    />

                    <Field
                      label="Full name"
                      name="name"
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.name}
                      onChange={() => clearFieldError("name")}
                    />
                    <Field
                      label="Phone number"
                      name="phone"
                      type="tel"
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.phone}
                      onChange={() => clearFieldError("phone")}
                    />

                    {/* EMAIL IS NOW REQUIRED */}
                    <Field
                      label="Email address"
                      name="email"
                      type="email"
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.email}
                      onChange={() => clearFieldError("email")}
                    />
                    <Field
                      label="Location / Area"
                      name="location"
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.location}
                      onChange={() => clearFieldError("location")}
                    />

                    <Select
                      label="Property type"
                      name="property"
                      options={[
                        "Apartment",
                        "Independent House",
                        "Office",
                        "Restaurant",
                        "Warehouse",
                        "Shop",
                        "Other",
                      ]}
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.property}
                      onChange={() => clearFieldError("property")}
                    />
                    <Select
                      label="Service needed"
                      name="service"
                      options={[
                        "Termite Control",
                        "Cockroach Control",
                        "Rodent Control",
                        "Mosquito Control",
                        "Bed Bug Treatment",
                        "Ant Control",
                        "Wood Borer Treatment",
                        "Commercial IPM",
                        "General Pest Management",
                        "Not Sure",
                      ]}
                      disabled={status === "loading"}
                    />
                    <Select
                      label="Pest type"
                      name="pest"
                      options={[
                        "Cockroach",
                        "Termite",
                        "Rodent",
                        "Mosquito",
                        "Bed Bug",
                        "Ant",
                        "Wood Borer",
                        "Not Sure / Other",
                      ]}
                      disabled={status === "loading"}
                    />
                    <Select
                      label="Urgency level"
                      name="urgency"
                      options={[
                        "Immediate / Emergency",
                        "Today",
                        "Within 2 Days",
                        "This Week",
                        "Just Need Information",
                      ]}
                      required
                      disabled={status === "loading"}
                      error={fieldErrors.urgency}
                      onChange={() => clearFieldError("urgency")}
                    />

                    <div className="md:col-span-2">
                      <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1.5 block">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        maxLength={1000}
                        disabled={status === "loading"}
                        className="w-full rounded-2xl border border-input bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-leaf focus:ring-1 focus:ring-leaf disabled:opacity-50"
                        placeholder="Briefly describe what you're seeing..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="md:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-6 py-4 text-sm font-bold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      {status === "loading"
                        ? "Sending Request..."
                        : "Request Free Inspection"}
                      {status !== "loading" && <Send className="h-4 w-4" />}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="h-full">
            <div className="flex flex-col gap-4 sm:gap-5 h-full">
              <InfoCard
                icon={Clock}
                title="Response time"
                body="Most messages are answered within 2–4 working hours, and inspections are scheduled within 24 hours."
              />
              <InfoCard
                icon={Send}
                title="What happens next"
                body="1. We confirm your slot · 2. Technician inspects · 3. You get a written plan · 4. Treatment only with your approval."
              />
              <InfoCard
                icon={Calendar}
                title="Service hours"
                body="Open every day, including weekends. Emergency support available on request."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- CUSTOM UI COMPONENTS ---------- */
function Field({
  label,
  name,
  type = "text",
  required,
  disabled,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  onChange?: () => void;
}) {
  return (
    <div>
      <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1.5 block">
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        disabled={disabled}
        maxLength={255}
        onChange={onChange}
        className={`w-full rounded-2xl border bg-white px-4 py-3 sm:py-3.5 text-sm outline-none transition-colors disabled:opacity-50 ${error ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive" : "border-input focus:border-leaf focus:ring-1 focus:ring-leaf"}`}
      />
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-destructive animate-fade-in">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  name,
  options,
  required,
  disabled,
  error,
  onChange,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  disabled?: boolean;
  error?: string;
  onChange?: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
    if (onChange) onChange();
  };

  return (
    <div ref={dropdownRef} className="relative">
      <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1.5 block">
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>
      <input type="hidden" name={name} value={selected} />
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-2xl border bg-white px-4 py-3 sm:py-3.5 text-sm outline-none transition-all duration-200 disabled:opacity-50 text-left shadow-sm ${error ? "border-destructive focus:ring-1 focus:ring-destructive" : isOpen ? "border-leaf ring-1 ring-leaf" : "border-input hover:border-border/80 focus:border-leaf focus:ring-1 focus:ring-leaf"}`}
      >
        <span
          className={`block truncate ${selected ? "text-foreground font-medium" : "text-muted-foreground"}`}
        >
          {selected || "Select…"}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180 text-leaf" : ""}`}
        />
      </button>
      <div
        className={`absolute z-50 w-full overflow-hidden rounded-2xl bg-white transition-all duration-200 ease-in-out ${isOpen && !disabled ? "mt-2 max-h-60 sm:max-h-72 border border-border shadow-glow pointer-events-auto" : "mt-0 max-h-0 border-transparent shadow-none pointer-events-none"}`}
      >
        <div className="max-h-52 sm:max-h-60 overflow-y-auto p-1 sm:p-1.5 scrollbar-thin">
          {options.map((o) => (
            <div
              key={o}
              onClick={() => handleSelect(o)}
              className={`cursor-pointer rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm transition-colors flex items-center justify-between group ${selected === o ? "bg-secondary text-primary font-semibold" : "text-foreground/80 hover:bg-ivory hover:text-primary"}`}
            >
              <span className="truncate pr-4">{o}</span>
              {selected === o && (
                <Check className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 text-leaf" />
              )}
            </div>
          ))}
        </div>
      </div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-destructive animate-fade-in">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  body,
  cta,
}: {
  icon: any;
  title: string;
  body: string;
  cta?: { href: string; label: string };
}) {
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-soft h-full flex flex-col">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-xl sm:rounded-2xl bg-secondary text-leaf shrink-0">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <div className="font-display text-base sm:text-lg text-primary">
          {title}
        </div>
      </div>
      <p className="mt-3 text-xs sm:text-sm text-muted-foreground flex-grow">
        {body}
      </p>
      {cta && (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-leaf"
        >
          {cta.label} <ArrowRight className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
        </a>
      )}
    </div>
  );
}

/* ---------- 4. HIGH-CONVERSION MAPS INTEGRATION ---------- */
function OfficeInfo() {
  const areas = [
    "Andheri",
    "Borivali",
    "Bandra",
    "Goregaon",
    "Powai",
    "Thane",
    "Navi Mumbai",
  ];
  const reasons = [
    "Govt. Approved Chemicals",
    "Safe for Children & Pets",
    "Certified Technicians",
    "Same Day Service",
    "Warranty Available",
    "Transparent Pricing",
  ];
  const items = [
    {
      icon: Clock,
      label: "Operating hours",
      value: "Mon — Sun · 7:00 — 22:00",
    },
    {
      icon: Zap,
      label: "Expected response",
      value: "Within 2 — 4 working hours",
    },
    {
      icon: Navigation,
      label: "Service coverage",
      value: "8 cities · 60+ technicians",
    },
    {
      icon: AlertCircle,
      label: "Urgent inspections",
      value: "Same-day on request",
    },
  ];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-border bg-white shadow-glow">
          <div className="grid lg:grid-cols-[1.2fr_1fr]">
            <div className="p-5 sm:p-8 md:p-10 bg-ivory-deep/50 flex flex-col gap-6 sm:gap-8 border-b lg:border-b-0 lg:border-r border-border">
              <Reveal>
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf" />
                  <h3 className="text-[10px] sm:text-sm font-bold uppercase tracking-widest text-primary">
                    Serving Areas
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold bg-white border border-border text-primary px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-sm"
                    >
                      <Check className="h-3 w-3 text-leaf" /> {area}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal
                delay={100}
                className="relative h-[200px] sm:h-[250px] md:h-[300px] w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-soft border border-border group"
              >
                <iframe
                  src="https://maps.google.com/maps?q=Mumbai,+Maharashtra+400001&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[15%] contrast-[105%]"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Serving Area Map"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 pointer-events-none">
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-primary shadow-lg pointer-events-auto hover:bg-leaf hover:text-white transition-colors w-full justify-center"
                  >
                    <Map className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Get Directions
                    to HQ
                  </a>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <h3 className="text-[10px] sm:text-sm font-bold uppercase tracking-widest text-primary mb-3 sm:mb-4 mt-1 sm:mt-2">
                  Why Customers Choose Us
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-3 gap-x-2">
                  {reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-foreground/80"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0 mt-0.5" />{" "}
                      {reason}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
              <Reveal>
                <h2 className="font-display text-3xl sm:text-4xl text-primary">
                  Calm, useful support —
                  <span className="block italic text-leaf">
                    whenever you need us.
                  </span>
                </h2>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base text-foreground/80 text-pretty">
                  We keep our service desk small and well-staffed so every call
                  is answered by someone who can actually help. No call trees,
                  no chasing follow-ups.
                </p>
                <dl className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  {items.map((it) => (
                    <div
                      key={it.label}
                      className="rounded-xl sm:rounded-2xl border border-border bg-ivory-deep p-3 sm:p-4"
                    >
                      <div className="flex items-center gap-1.5 sm:gap-2 text-leaf">
                        <it.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <dt className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider">
                          {it.label}
                        </dt>
                      </div>
                      <dd className="mt-1 text-xs sm:text-sm font-medium text-primary">
                        {it.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. BELIEVABLE SERVICE AREA SECTION ---------- */
function ServiceArea() {
  const localAreas = [
    "Mumbai",
    "Thane",
    "Navi Mumbai",
    "Mira Road",
    "Borivali",
    "Andheri",
    "Malad",
    "Powai",
  ];
  return (
    <section id="area" className="bg-ivory-deep py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3.5 py-1 text-xs font-medium text-primary shadow-sm">
            <MapPin className="h-3.5 w-3.5" /> Local Coverage
          </span>
          <h2 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
            Areas We <span className="italic text-leaf">Serve.</span>
          </h2>
          <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {localAreas.map((area) => (
              <div
                key={area}
                className="rounded-xl sm:rounded-2xl border border-border bg-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg font-display text-primary shadow-soft"
              >
                {area}
              </div>
            ))}
          </div>
          <div className="mt-8 md:mt-10 rounded-2xl bg-secondary/50 p-5 sm:p-6 inline-block text-center border border-border w-full sm:w-auto">
            <div className="text-sm sm:text-base font-semibold text-primary">
              More locations coming soon.
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1 text-balance">
              Don't see your area? Call us to confirm availability.
            </div>
            <a
              href="tel:+910000000000"
              className="mt-3 sm:mt-4 inline-flex items-center justify-center gap-2 text-sm font-bold text-leaf hover:text-primary transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Check
              Availability
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 6. ENHANCED FAQ (Pricing added) ---------- */
const FAQS = [
  {
    q: "How much does pest control cost?",
    a: "Pricing depends on property size and treatment type. Contact us for a free, transparent estimate with absolutely no hidden charges.",
  },
  {
    q: "How quickly will you respond?",
    a: "Most messages and calls are answered within 2–4 working hours. WhatsApp replies are usually quicker.",
  },
  {
    q: "Do you offer same-day inspections?",
    a: "Yes — same-day inspections are available in most of our service zones, subject to technician availability.",
  },
  {
    q: "Do you handle homes and businesses?",
    a: "Yes. We work with apartments, independent homes, offices, retail, restaurants, clinics, schools, hotels and warehouses.",
  },
  {
    q: "Is your treatment safe for children and pets?",
    a: "Yes. We use low-toxicity, low-odour products applied through targeted methods, and your technician will walk you through any short waiting period.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="lg:sticky lg:top-24">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              FAQ
            </span>
            <h2 className="mt-2 sm:mt-3 font-display text-3xl sm:text-4xl text-primary md:text-5xl">
              Quick answers{" "}
              <span className="italic text-leaf block sm:inline">
                before you reach out.
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground">
              Still curious? Our team is just a call or message away.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
              <a
                href="tel:+910000000000"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/15 bg-white px-5 sm:px-4 py-2 text-sm font-medium text-primary hover:bg-secondary"
              >
                <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Call
              </a>
            </div>
          </div>
        </Reveal>
        <div className="space-y-2 sm:space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <div
                className={`overflow-hidden rounded-xl sm:rounded-2xl border bg-white transition-all duration-300 ${open === i ? "border-leaf/40 shadow-soft" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 text-left outline-none"
                >
                  <span className="font-display text-base sm:text-lg text-primary">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-7 w-7 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-full bg-secondary text-leaf transition-transform ${open === i ? "rotate-45" : ""}`}
                  >
                    <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-foreground/75 text-pretty">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. FINAL CTA ---------- */

export function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-primary py-16 md:py-24 lg:py-32 text-primary-foreground">
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/85"
        />
        <div
          aria-hidden
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-amber-warm/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium shadow-sm backdrop-blur-sm">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-warm" />{" "}
              Top Rated in Mumbai
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="mt-5 sm:mt-6 font-display text-3xl sm:text-4xl text-pretty md:text-6xl">
              Let's schedule your
              <br className="hidden sm:block" />
              <span className="italic text-amber-warm"> inspection.</span>
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="tel:+910000000000"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition"
              >
                <PhoneCall className="h-4 w-4" /> Call Now
              </a>

              <button
                onClick={() => {
                  setIsModalOpen(true);
                  document.body.style.overflow = "hidden";
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold border border-white/20 hover:bg-white/15 transition"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 text-[10px] sm:text-xs md:text-sm font-medium text-white/80">
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                Free Inspection
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                No Hidden Charges
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="flex items-center gap-1 sm:gap-1.5">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />{" "}
                Same-Day Availability
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in text-left">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto scrollbar-thin rounded-2xl sm:rounded-3xl bg-white shadow-2xl">
            <button
              onClick={() => {
                setIsModalOpen(false);
                document.body.style.overflow = "auto";
              }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 grid h-8 w-8 place-items-center rounded-full bg-secondary text-primary hover:bg-border transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-0.5 sm:p-1">
              <AppointmentForm sourcePage="Dark CTA Section" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- PAGE ---------- */
export default function ContactClientPage() {
  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <main>
        <Hero />
        <QuickContact />
        <ContactForm />
        <OfficeInfo />
        <ServiceArea />
        <FAQ />
        <FinalCTA />
      </main>
    </div>
  );
}
