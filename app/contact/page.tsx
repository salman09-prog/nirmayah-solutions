import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact", // Renders as "Contact | Nirmayah Solutions"
  description:
    "Serving residential and commercial properties throughout Mumbai. Contact Niramayah Solutions today for a free pest inspection.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Niramayah Solutions | Safe Pest Control",
    description:
      "Book your free, no-obligation pest inspection today. Serving Mumbai, Navi Mumbai, and Thane.",
  },
};

import ContactClientPage from "./ContactClient";

export default function ContactPage() {
  return <ContactClientPage />;
}
