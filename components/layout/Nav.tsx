"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, ArrowRight, X, Menu } from "lucide-react"; // Imported Menu icon
import logo from "@/public/logo.jpeg";
import { AppointmentForm } from "@/components/AppointmentForm";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 glass-card border-b border-border/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="flex items-center gap-2 md:gap-3">
            <Image
              src={logo}
              alt="Niramayah Solutions"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full object-contain bg-white p-1 shadow-soft"
            />
            <div className="leading-tight hidden sm:block">
              <div className="font-display text-base md:text-lg text-primary">
                Niramayah Solutions
              </div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Healthy Home Protection
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm transition-colors ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+910000000000"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-4 py-2 text-sm font-medium text-primary hover:bg-white transition-colors"
            >
              <PhoneCall className="h-4 w-4" /> Call
            </a>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-gradient-amber px-4 py-2.5 md:px-5 md:py-2.5 text-xs md:text-sm font-semibold text-accent-foreground shadow-amber hover:opacity-95 transition"
            >
              Book <span className="hidden sm:inline">Appointment</span>{" "}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden ml-1 p-2 text-primary"
              aria-label="Toggle Menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown (Smooth Animation) */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open
              ? "max-h-[100vh] opacity-100 border-t border-border"
              : "max-h-0 opacity-0 border-transparent"
          }`}
        >
          <div className="bg-white/95 px-5 py-6 flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`transition-colors py-2 text-xl font-display ${
                    isActive ? "text-leaf font-bold" : "text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto scrollbar-thin rounded-3xl bg-white shadow-2xl">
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
              <AppointmentForm sourcePage="Global Navbar" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
