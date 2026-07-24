import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About", // Renders as "About | Nirmayah Solutions" due to the layout template
  description: "Learn about Niramayah Solutions. We are a collective of pest control experts committed to providing safe, reliable, and chemical-conscious treatments for families in Mumbai.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Niramayah Solutions | Trusted Pest Experts",
    description: "Learn about our mission, certified technicians, and family-safe pest control approach.",
  }
};

// Import the actual client component we will define below
import AboutClientPage from "./AboutClient"; 

export default function AboutPage() {
  return <AboutClientPage />;
}