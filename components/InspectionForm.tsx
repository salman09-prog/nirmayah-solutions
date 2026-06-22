/* ---------- ENHANCED MAIN FORM (With Custom Theme Validation) ---------- */
"use client";

import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

export function InspectionForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // State to hold individual field errors
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const errors: Record<string, string> = {};
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const location = formData.get("location") as string;
    const property = formData.get("property") as string;
    const urgency = formData.get("urgency") as string;

    if (!name || name.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }

    // Validates a basic phone number (at least 10 digits, allows +, spaces, dashes)
    if (!phone || phone.trim().length === 0) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s-]{10,}$/.test(phone)) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }

    // Email is optional, but if provided, it must be valid
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!location || location.trim().length === 0) {
      errors.location = "Please provide your area or location.";
    }

    if (!property) {
      errors.property = "Please select a property type.";
    }

    if (!urgency) {
      errors.urgency = "Please select an urgency level.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);

    // Run custom frontend validation
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return; // Stop submission if there are validation errors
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

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  // Clear specific field error when user starts typing
  const clearFieldError = (fieldName: string) => {
    if (fieldErrors[fieldName]) {
      setFieldErrors((prev) => ({ ...prev, [fieldName]: "" }));
    }
  };

  return (
    <section id="inspection" className="bg-ivory-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <Reveal>
            <div className="rounded-[2rem] border border-border bg-white p-7 shadow-glow md:p-10">
              {status === "success" ? (
                // --- SUCCESS STATE: WHATSAPP FALLBACK UI ---
                <div className="text-center py-10 animate-fade-in">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-leaf/10 text-leaf mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h2 className="font-display text-3xl text-primary mb-3">
                    Request Received Successfully.
                  </h2>
                  <p className="text-muted-foreground mb-8 text-lg">
                    Our team has been alerted. We will call you within 2–4
                    hours.
                  </p>

                  <div className="bg-ivory-deep rounded-2xl p-6 border border-border/60">
                    <div className="text-sm font-bold uppercase tracking-wider text-amber-warm mb-4">
                      Is this an absolute emergency?
                    </div>
                    <p className="text-sm text-foreground/80 mb-6">
                      Don't wait. Chat with our experts directly on our priority
                      line.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href="https:/wa/.me/910000000000?text=Hi%20Nirmayah%20Team!%20I%20just%20submitted%20a%20request%20online%20and%20need%20urgent%20assistance."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5 transition"
                      >
                        <MessageCircle className="h-4 w-4" /> Message on
                        WhatsApp
                      </a>
                      <a
                        href="tel:+910000000000"
                        className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary hover:bg-secondary transition"
                      >
                        <PhoneCall className="h-4 w-4" /> Call Now
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                // --- FORM STATE ---
                <>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                    Send us a message
                  </span>
                  <h2 className="mt-3 font-display text-3xl text-primary md:text-4xl">
                    Tell us what's happening at your property.
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    We'll reply within a few working hours with next steps.
                  </p>

                  {/* Server/API Error Alert */}
                  {status === "error" && (
                    <div className="mt-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive flex items-center gap-3 animate-fade-in">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      {errorMessage}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    noValidate // Disables native HTML5 popups
                    className="mt-8 grid gap-4 md:grid-cols-2"
                  >
                    {/* HONEYPOT (Spam Trap) */}
                    <input
                      type="text"
                      name="websiteURL"
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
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
                    <Field
                      label="Email address"
                      name="email"
                      type="email"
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
                      <label className="text-xs font-medium text-primary mb-1 block">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        maxLength={1000}
                        disabled={status === "loading"}
                        className="w-full rounded-2xl border border-input bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-leaf focus:ring-1 focus:ring-leaf disabled:opacity-50"
                        placeholder="Briefly describe what you're seeing — we'll bring the right tools."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="md:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-amber px-7 py-4 text-sm font-bold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition disabled:opacity-70 disabled:hover:translate-y-0"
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

          <Reveal delay={120}>
            <div className="space-y-5">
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
      <label className="text-xs font-medium text-primary mb-1 block">
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        disabled={disabled}
        maxLength={255}
        onChange={onChange}
        className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition-colors disabled:opacity-50 ${
          error
            ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
            : "border-input focus:border-leaf focus:ring-1 focus:ring-leaf"
        }`}
      />
      {/* Sleek Error Message */}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive animate-fade-in">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

/* ---------- PREMIUM CUSTOM SELECT (Smooth Slide Down) ---------- */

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

  // Close dropdown when clicking outside of it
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
    if (onChange) onChange(); // Clears the validation error immediately
  };

  return (
    <div ref={dropdownRef} className="relative">
      <label className="text-xs font-medium text-primary mb-1 block">
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>

      {/* CRITICAL: Hidden input to capture data for the form submission */}
      <input type="hidden" name={name} value={selected} />

      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition-all duration-200 disabled:opacity-50 text-left shadow-sm ${
          error
            ? "border-destructive focus:ring-1 focus:ring-destructive"
            : isOpen
              ? "border-leaf ring-1 ring-leaf"
              : "border-input hover:border-border/80 focus:border-leaf focus:ring-1 focus:ring-leaf"
        }`}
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

      {/* Floating Dropdown Menu (Smooth Slide Down, No Fade) */}
      <div
        className={`absolute z-50 w-full overflow-hidden rounded-2xl bg-white transition-all duration-200 ease-in-out ${
          isOpen && !disabled
            ? "mt-2 max-h-72 border border-border shadow-glow pointer-events-auto"
            : "mt-0 max-h-0 border-transparent shadow-none pointer-events-none"
        }`}
      >
        <div className="max-h-60 overflow-y-auto p-1.5 scrollbar-thin">
          {options.map((o) => (
            <div
              key={o}
              onClick={() => handleSelect(o)}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm transition-colors flex items-center justify-between group ${
                selected === o
                  ? "bg-secondary text-primary font-semibold"
                  : "text-foreground/80 hover:bg-ivory hover:text-primary"
              }`}
            >
              <span className="truncate pr-4">{o}</span>
              {selected === o && (
                <Check className="h-4 w-4 shrink-0 text-leaf" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sleek Error Message */}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive animate-fade-in">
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
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-leaf">
          <Icon className="h-5 w-5" />
        </div>
        <div className="font-display text-lg text-primary">{title}</div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{body}</p>
      {cta && (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-leaf"
        >
          {cta.label} <ArrowRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}
