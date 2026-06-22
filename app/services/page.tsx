import type { Metadata } from "next";
import ServicesClientPage from "./ServicesClient";

export const metadata: Metadata = {
  title: "Pest Control Services", // Renders as "Pest Control Services | Nirmayah Solutions"
  description: "Explore our complete range of pest control services backed by trained technicians and warranty support. Termite, cockroach, and rodent treatments available.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Pest Control Services | Termite, Cockroach & Rodent Treatment",
    description: "Explore our complete range of pest control services backed by trained technicians and warranty support.",
  }
};

export default function ServicesPage() {
  return <ServicesClientPage />;
}