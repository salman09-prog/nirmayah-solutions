"use client";

import { use, useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  Bug,
  Heart,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  PhoneCall,
  Activity,
  Microscope,
  ChevronRight,
  Check,
  ClipboardCheck,
  Clock,
  MessageCircle,
  Star,
  Quote,
  BadgeCheck,
  Zap,
  FileText,
  Building2,
  Award,
  Search,
  X,
} from "lucide-react";

import { AppointmentForm } from "@/components/AppointmentForm";
import { MobileBar } from "@/components/layout/MobileBar";
import cockroach from "@/public/cockroach-3.png"
import termite from "@/public/termite.png"
import rodent from "@/public/rodent-3.png"
import bedbug from "@/public/bedbug-3.png"
import mosquito from "@/public/mosquito-3.png"
import fly from "@/public/fly-3.png"
import grill from "@/public/grill-3.png"
import birds from "@/public/birds-3.png"

/* ---------- REVEAL ANIMATION ---------- */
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

const SERVICE_DB: Record<string, any> = {
  "termite-control": {
    name: "Termite Control",
    tagline: "The Silent Destroyer",
    heroImg: termite, // Make sure 'termite' is imported/defined in your file
    description:
      "Termites secretly hollow out the structural integrity of your home from the inside. Our barrier treatment stops them at the source without filling your home with toxic fumes.",
    threatLevel: "High - Structural Damage",
    warranty: "5-Year Legal Warranty",
    safety: "Odorless & Subterranean",
    duration: "2–4 Hours",
    prepTime: "10–15 Minutes",
    signs: [
      "Hollow sounding wood or door frames",
      "Mud tubes along walls or skirting",
      "Discarded wings near windows",
      "Sagging laminate or bubbling paint",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Further structural damage is halted instantly as the chemical barrier is laid.",
      },
      {
        time: "Within 7 Days",
        desc: "Termites unknowingly carry the non-repellent treatment deep into the main nest.",
      },
      {
        time: "Within 21 Days",
        desc: "Complete colony collapse and total eradication from your property.",
      },
    ],
    protocol: [
      {
        t: "Deep Inspection",
        d: "We use thermal and acoustic tools to find moisture pockets and hollow wood without tearing down your walls.",
        outcome:
          "No unnecessary drilling or damage to your beautiful interiors.",
      },
      {
        t: "Drill & Fill",
        d: "Small, discreet holes are drilled at the junctions of your walls and floors to reach the subterranean foundation.",
        outcome:
          "Holes are incredibly tiny and completely sealed afterwards, leaving your floors pristine.",
      },
      {
        t: "Chemical Barrier",
        d: "We inject a non-repellent, odorless termiticide. Termites pass through it, become carriers, and destroy their own colony.",
        outcome:
          "You don't have to suffer through unbearable chemical smells for days.",
      },
      {
        t: "Seal & Clean",
        d: "All holes are sealed with white cement. We clean the area completely before leaving.",
        outcome:
          "Your home is left exactly as we found it—just without the termites.",
      },
    ],
    prep: [
      "Move furniture 2 feet away from walls",
      "Remove items from lower cabinets",
      "Ensure pets are in a separate room during drilling",
    ],
    faqs: [
      {
        q: "How much does termite treatment cost?",
        a: "Pricing depends entirely on the square footage of your property and the severity of the infestation. Contact us for a free, exact quote.",
      },
      {
        q: "Do I need to vacate the house?",
        a: "Our treatments are low-odor and targeted. You can safely stay in the house, just avoid the immediately treated rooms for about 2 hours.",
      },
      {
        q: "What does the 5-year warranty cover?",
        a: "If termites return to any treated area within 5 years, we will return and re-treat the area at absolutely no cost to you.",
      },
    ],
    testimonial: {
      q: "We had termites eating our modular kitchen. Niramayah treated it in one afternoon without making a mess. A year later, not a single termite in sight.",
      author: "Priya Desai",
      loc: "Andheri West",
    },
  },

  "cockroach-management-services": {
    name: "Cockroach Control",
    tagline: "The Kitchen Invaders",
    heroImg: cockroach, // Make sure 'cockroach' is imported/defined
    description:
      "Fumigating kitchens is toxic and outdated. We use targeted gel baiting that is completely safe for food prep areas, children, and pets, while being absolutely lethal to roach colonies.",
    threatLevel: "Moderate - Health Risk",
    warranty: "90-Day Service Guarantee",
    safety: "100% Food-Safe Formulations",
    duration: "30–45 Minutes",
    prepTime: "5 Minutes",
    signs: [
      "Droppings that look like coffee grounds",
      "Musty, oily odor in cabinets",
      "Sightings during the night or early morning",
      "Egg cases behind the fridge or microwave",
    ],
    results: [
      {
        time: "First 24 Hours",
        desc: "You may actually see more roaches. This is normal; the bait is drawing them out.",
      },
      {
        time: "Within 7 Days",
        desc: "The 'Domino Effect' begins. Roaches pass the lethal gel throughout the hidden nest.",
      },
      {
        time: "Within 15 Days",
        desc: "The entire colony collapses, leaving your kitchen completely pest-free.",
      },
    ],
    protocol: [
      {
        t: "Harbourage Identification",
        d: "We locate the warm, damp areas where roaches breed—behind fridges, under sinks, and inside hinges.",
        outcome:
          "We solve the root of the problem, not just the roaches you can see.",
      },
      {
        t: "Targeted Gel Baiting",
        d: "We apply match-head sized drops of attractive gel. It has zero smell and doesn't become airborne.",
        outcome:
          "No need to empty your entire kitchen or wash all your dishes afterwards.",
      },
      {
        t: "Preventive Dusting",
        d: "We apply a safe, organic dust to electrical conduits to prevent future travel between apartments.",
        outcome:
          "Your neighbors' pest problems won't become your pest problems.",
      },
    ],
    prep: [
      "Wipe down kitchen counters",
      "Fix any leaking pipes under the sink",
      "No need to empty your cabinets!",
    ],
    faqs: [
      {
        q: "Do I need to empty my kitchen cabinets?",
        a: "No! Because we use precision gel baiting instead of airborne sprays, your utensils and food stores can stay exactly where they are.",
      },
      {
        q: "Is this safe if I have a toddler or pets?",
        a: "Yes. The gel is applied in tiny drops in hinges and crevices where pets and children absolutely cannot reach.",
      },
    ],
    testimonial: {
      q: "I was dreading having to empty my entire kitchen. The technician just applied tiny dots of gel. Within a week, the roaches were entirely gone.",
      author: "Rahul M.",
      loc: "Bandra",
    },
  },

  "rodent-management-services": {
    name: "Rodent Control",
    tagline: "The Property Damagers",
    heroImg: rodent, // Make sure 'rodent' is imported/defined
    description:
      "Mice and rats spread disease, contaminate food, and cause serious fire hazards by gnawing on wires. We use a multi-tiered approach of exclusion and tamper-proof baiting to remove them.",
    threatLevel: "High - Disease & Fire Hazard",
    warranty: "90-Day Guarantee",
    safety: "Tamper-Proof Stations",
    duration: "45–60 Minutes",
    prepTime: "10 Minutes",
    signs: [
      "Gnaw marks on wires or food packaging",
      "Dark, pellet-like droppings",
      "Scratching noises in the ceiling or walls at night",
      "Smudge marks along baseboards",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Entry points are sealed, preventing any new rodents from entering the property.",
      },
      {
        time: "Within 3 Days",
        desc: "Indoor rodents are captured via traps or consume the bait from stations.",
      },
      {
        time: "Within 10 Days",
        desc: "Activity ceases completely. We remove stations if requested.",
      },
    ],
    protocol: [
      {
        t: "Entry Point Inspection",
        d: "We conduct a rigorous perimeter check to locate structural gaps, vents, and pipes where rodents enter.",
        outcome: "We stop them from getting inside in the first place.",
      },
      {
        t: "Exclusion & Sealing",
        d: "We block identified entryways using steel wool, wire mesh, and professional-grade sealants.",
        outcome:
          "A permanent, physical barrier that rodents cannot chew through.",
      },
      {
        t: "Strategic Baiting",
        d: "We place secure, lockable bait stations in safe, hidden areas far away from children and pets.",
        outcome:
          "Total eradication without putting your pets at risk of accidental poisoning.",
      },
    ],
    prep: [
      "Clear floor space in storage areas",
      "Store all pantry food in airtight hard containers",
      "Ensure outdoor trash bins are tightly sealed",
    ],
    faqs: [
      {
        q: "Will the rats die inside my walls and smell?",
        a: "We primarily use trapping for indoor issues to ensure we can remove them. If baiting is required outdoors, the formulation encourages them to seek water outside before expiring.",
      },
      {
        q: "Are the bait stations safe around my dog?",
        a: "Yes. We use heavy-duty, tamper-proof stations that require a specialized key to open. A dog or child cannot access the bait inside.",
      },
    ],
    testimonial: {
      q: "We had rats chewing our internet cables. The team found a tiny hole behind the AC unit we never noticed, sealed it, and solved the issue permanently.",
      author: "Sunil Verma",
      loc: "Powai",
    },
  },

  "bed-bug-management-services": {
    name: "Bed Bug Treatment",
    tagline: "The Sleep Disruptors",
    heroImg: bedbug, // Make sure 'bedbug' is imported/defined
    description:
      "Bed bugs are notorious hitchhikers that ruin your peace of mind. Our thorough protocol targets both live bugs and hidden eggs in mattresses, furniture, and crevices to reclaim your sleep.",
    threatLevel: "Moderate - Severe Discomfort",
    warranty: "15-Day Follow-Up",
    safety: "Mattress & Linen Safe",
    duration: "1–2 Hours",
    prepTime: "20 Minutes",
    signs: [
      "Itchy, red bite marks in a line or cluster",
      "Tiny blood spots on your bed sheets",
      "Dark rusty spots (excrement) on mattress seams",
      "A sweet, musty odor in severe cases",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Live bugs are flushed out and eliminated instantly during the treatment.",
      },
      {
        time: "First 7 Days",
        desc: "Bites should drop drastically. Residual chemicals kill any stragglers.",
      },
      {
        time: "Day 15 (Crucial)",
        desc: "We perform a mandatory second visit to kill newly hatched nymphs before they can breed.",
      },
    ],
    protocol: [
      {
        t: "Detailed Inspection",
        d: "We meticulously check mattress seams, bed frames, skirting boards, and electrical outlets.",
        outcome: "We find the hidden eggs, not just the crawling adults.",
      },
      {
        t: "Targeted Spraying",
        d: "We apply safe, residual treatments to infested areas and room perimeters.",
        outcome:
          "Creates a lasting barrier that continues to kill bugs for weeks.",
      },
      {
        t: "The 15-Day Review",
        d: "We perform a mandatory second visit to break the breeding cycle.",
        outcome:
          "Ensures that eggs that hatch after the first visit are wiped out, preventing a relapse.",
      },
    ],
    prep: [
      "Remove all bed linen and wash in hot water (60°C+)",
      "Empty bedside cabinets and wardrobes",
      "Vacuum the room thoroughly before our arrival",
    ],
    faqs: [
      {
        q: "Do I have to throw away my mattress?",
        a: "Usually, no! Unless the mattress is heavily torn and infested deep inside the stuffing, our treatments are highly effective at saving your furniture.",
      },
      {
        q: "Why are two visits required?",
        a: "No chemical legally available can penetrate a bed bug egg. The second visit 15 days later is required to kill the newly hatched bugs before they are old enough to lay new eggs.",
      },
    ],
    testimonial: {
      q: "I was losing my mind from the bites. They did a deep spray, came back two weeks later just like they promised, and we haven't had a bite since.",
      author: "Neha K.",
      loc: "Thane",
    },
  },

  "mosquitoes-management-services": {
    name: "Mosquito Control",
    tagline: "The Airborne Threat",
    heroImg: mosquito, // Make sure 'mosquito' is imported/defined
    description:
      "Beyond annoying bites, mosquitoes pose serious health risks like Dengue and Malaria. We target both breeding sources and resting areas to dramatically reduce populations around your property.",
    threatLevel: "Moderate - Health Risk",
    warranty: "Seasonal Plans",
    safety: "Plant & Pet Friendly",
    duration: "45 Minutes",
    prepTime: "5 Minutes",
    signs: [
      "Constant indoor bites, especially at dusk",
      "Visible larvae in stagnant water or pots",
      "High activity in garden or balcony areas",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Adult mosquito populations are knocked down instantly by the fogging/spray.",
      },
      {
        time: "Within 3 Days",
        desc: "Larvicide takes effect, stopping new mosquitoes from hatching.",
      },
      {
        time: "Ongoing",
        desc: "Regular seasonal visits maintain a protective barrier around the home.",
      },
    ],
    protocol: [
      {
        t: "Source Reduction",
        d: "We inspect your property for stagnant water in pots, drains, gutters, and landscaping.",
        outcome:
          "We eliminate the breeding grounds to stop future generations.",
      },
      {
        t: "Larviciding",
        d: "We treat standing water with biological larvicides.",
        outcome:
          "Prevents mosquito eggs from ever maturing into biting adults.",
      },
      {
        t: "Perimeter Fogging",
        d: "We apply targeted barrier sprays to foliage and dark resting areas.",
        outcome: "Creates an invisible shield around your outdoor spaces.",
      },
    ],
    prep: [
      "Keep windows and doors closed during treatment",
      "Bring pets indoors",
      "Cover any outdoor fish ponds or birdbaths",
    ],
    faqs: [
      {
        q: "Is the fogging safe for my garden plants?",
        a: "Yes, our outdoor perimeter sprays are specifically formulated to adhere to foliage without harming the plants.",
      },
      {
        q: "How long does a treatment last?",
        a: "Depending on monsoon conditions, a treatment generally holds up for 3 to 4 weeks. We highly recommend our seasonal AMC for ongoing protection.",
      },
    ],
    testimonial: {
      q: "We couldn't even use our balcony in the evenings. Since starting the monthly mosquito plan, we finally have our outdoor space back.",
      author: "Arjun S.",
      loc: "Goregaon",
    },
  },

  "general-pest-management": {
    name: "General Pest Control",
    tagline: "Complete Home Harmony",
    heroImg:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
    description:
      "Why wait for an infestation? Our comprehensive preventive plan provides a protective shield around your home, preventing cockroaches, ants, spiders, and silverfish before they become a problem.",
    threatLevel: "Low - Preventative",
    warranty: "Quarterly Guarantee",
    safety: "Family First Formulations",
    duration: "45–60 Minutes",
    prepTime: "None required",
    signs: [
      "Occasional ants in the kitchen",
      "A few spiders in the corners",
      "Silverfish in old books or wardrobes",
      "Wanting peace of mind for a new home",
    ],
    results: [
      {
        time: "Immediate",
        desc: "General crawling insects are flushed out and eliminated.",
      },
      {
        time: "Ongoing",
        desc: "The perimeter barrier deters new pests from migrating inside.",
      },
    ],
    protocol: [
      {
        t: "Interior Baiting",
        d: "We apply discreet gel baits in high-risk zones like kitchens and bathrooms.",
        outcome: "Protects food-prep areas without airborne chemicals.",
      },
      {
        t: "Perimeter Defense",
        d: "We create a safe repellent barrier around windows, doors, and skirting.",
        outcome: "Stops external bugs from wandering into your living space.",
      },
    ],
    prep: [
      "Ensure standard tidiness for clear access to skirting boards",
      "Note any specific concerns to tell the technician",
    ],
    faqs: [
      {
        q: "Does this include termites?",
        a: "No, general pest control covers standard crawling insects (roaches, ants, spiders). Termites require a highly specialized structural treatment.",
      },
    ],
    testimonial: {
      q: "We get this done once a quarter. It's affordable, the technicians are incredibly polite, and we literally never see bugs in our house.",
      author: "Meera V.",
      loc: "Navi Mumbai",
    },
  },

  "commercial-pest-mgmt": {
    name: "Commercial Pest Mgmt",
    tagline: "Audit-Ready Protection",
    heroImg:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600",
    description:
      "A pest issue can ruin a business instantly. We provide discreet, FSSAI compliant Integrated Pest Management (IPM) for restaurants, offices, and warehouses, ensuring you are always audit-ready.",
    threatLevel: "High - Brand Risk",
    warranty: "Continuous Coverage",
    safety: "ISO & FSSAI Compliant",
    duration: "Custom per site",
    prepTime: "Custom per site",
    signs: [
      "Failed health inspections",
      "Customer complaints",
      "Damaged inventory or chewed wires in warehouses",
      "Food contamination risks",
    ],
    results: [
      {
        time: "Initial Clean-out",
        desc: "Existing infestations are heavily targeted during off-hours.",
      },
      {
        time: "Monthly",
        desc: "Routine monitoring, bait replenishment, and trap checking.",
      },
      {
        time: "Audit Time",
        desc: "You have complete documentation and zero pest activity.",
      },
    ],
    protocol: [
      {
        t: "Comprehensive Audit",
        d: "We assess the facility for structural vulnerabilities and existing pest pressures.",
        outcome:
          "We identify how they are getting in and what they are eating.",
      },
      {
        t: "Custom IPM Design",
        d: "We create a tailored plan involving baiting, trapping, and non-toxic treatments.",
        outcome:
          "A strategy that aligns perfectly with your industry's health regulations.",
      },
      {
        t: "Documentation",
        d: "We provide detailed logs, trend analysis, and compliance certificates.",
        outcome:
          "You are always prepared for surprise health and safety inspector visits.",
      },
    ],
    prep: [
      "Provide access to all storage and utility rooms",
      "Assign an internal point of contact for service logs",
    ],
    faqs: [
      {
        q: "Can you do the service after our restaurant closes?",
        a: "Absolutely. We offer flexible, off-hours scheduling for all our commercial clients to ensure zero disruption to your business.",
      },
    ],
    testimonial: {
      q: "Since switching to Niramayah, our warehouse audits have been flawless. Their documentation is perfect and their response time is unmatched.",
      author: "Logistics Manager, TechSupply",
      loc: "Bhiwandi",
    },
  },

  "ant-control": {
    name: "Ant Control",
    tagline: "The Relentless Foragers",
    heroImg:
      "https://images.unsplash.com/photo-1590080826078-422114d7a8d5?auto=format&fit=crop&q=80&w=1600",
    description: "Colony-level eradication for indoor ant trails.",
    threatLevel: "Low - Nuisance",
    warranty: "90-Day Guarantee",
    safety: "Child Safe",
    duration: "30 Mins",
    prepTime: "None",
    signs: ["Trails in kitchen"],
    results: [{ time: "Immediate", desc: "Trails vanish." }],
    protocol: [
      {
        t: "Baiting",
        d: "Gel baits placed on trails.",
        outcome: "Ants carry poison to the queen.",
      },
    ],
    prep: ["Wipe spills"],
    faqs: [{ q: "Is it safe?", a: "Yes." }],
    testimonial: { q: "Great service.", author: "Client", loc: "Mumbai" },
  },

  "wood-borer-treatment": {
    name: "Wood Borer Treatment",
    tagline: "The Furniture Eaters",
    heroImg:
      "https://images.unsplash.com/photo-1611086202951-68ac1eeb1343?auto=format&fit=crop&q=80&w=1600",
    description: "Deep injection to save your woodwork.",
    threatLevel: "High",
    warranty: "1-Year Guarantee",
    safety: "Targeted Micro-Injection",
    duration: "1 Hour",
    prepTime: "10 Mins",
    signs: ["Yellow powder falling from wood"],
    results: [{ time: "Immediate", desc: "Larvae killed." }],
    protocol: [
      {
        t: "Injection",
        d: "Fluid injected into holes.",
        outcome: "Saves furniture.",
      },
    ],
    prep: ["Empty cabinets"],
    faqs: [{ q: "Will it damage polish?", a: "No." }],
    testimonial: {
      q: "Saved my antique bed.",
      author: "Client",
      loc: "Mumbai",
    },
  },

  // --- NEWLY ADDED SERVICES BELOW ---

  "bird-control": {
    name: "Bird Control Services",
    tagline: "Humane & Effective Avian Deterrents",
    heroImg: birds,
    description:
      "Pigeons and other birds can create severe hygiene issues and property damage with their droppings. Our humane netting and spiking solutions keep birds away without harming them, preserving your property's aesthetics and cleanliness.",
    threatLevel: "Moderate - Hygiene & Property Damage",
    warranty: "3-Year Netting Warranty",
    safety: "100% Humane & Non-Lethal",
    duration: "2–4 Hours",
    prepTime: "15 Minutes",
    signs: [
      "Accumulation of bird droppings on balconies or AC units",
      "Nesting materials in vents or corners",
      "Constant cooing or bird noise",
      "Foul odors from balconies",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Physical barrier prevents birds from landing or roosting instantly.",
      },
      {
        time: "Ongoing",
        desc: "Balconies and ledges remain clean, reducing disease risk and maintenance efforts.",
      },
    ],
    protocol: [
      {
        t: "Site Assessment",
        d: "We evaluate roosting patterns and measure the exact dimensions of balconies, ducts, or ledges.",
        outcome:
          "Custom-fit solutions that don't compromise building aesthetics.",
      },
      {
        t: "Installation of Nets/Spikes",
        d: "Using robust, UV-stabilized nets and weather-resistant spikes fastened securely with stainless steel hardware.",
        outcome: "A durable barrier that withstands harsh weather conditions.",
      },
      {
        t: "Sealing & Cleanup",
        d: "We ensure all gaps are closed and the installation area is left spotless.",
        outcome: "Immediate use of your clean, bird-free balcony.",
      },
    ],
    prep: [
      "Clear balconies of movable furniture or pots",
      "Provide access to duct areas if required",
    ],
    faqs: [
      {
        q: "Will the net block my view?",
        a: "We use high-quality, translucent nylon nets that are virtually invisible from a short distance and do not obstruct sunlight or ventilation.",
      },
      {
        q: "Does this hurt the birds?",
        a: "Not at all. Both our nets and anti-bird spikes are designed solely as physical deterrents to prevent landing, causing zero harm to the birds.",
      },
    ],
    testimonial: {
      q: "We finally have our balcony back! The netting is super neat, and we don't have to clean pigeon droppings every single morning anymore.",
      author: "Kavita S.",
      loc: "Chembur",
    },
  },

  "invisible-grill-installation": {
    name: "Invisible Grill Installation",
    tagline: "Unobstructed Views, Uncompromised Safety",
    heroImg: grill,
    description:
      "Enhance the safety of your home without sacrificing your beautiful views. Our high-tensile stainless steel invisible grills provide robust protection for children and pets on balconies and high-rise windows, seamlessly blending with modern architecture.",
    threatLevel: "High - Fall Prevention & Safety",
    warranty: "5-Year Rust & Tension Warranty",
    safety: "High-Tensile SS316 Grade Steel",
    duration: "3–6 Hours",
    prepTime: "10 Minutes",
    signs: [
      "Open balconies posing risks to toddlers or pets",
      "Desire for unobstructed views compared to traditional bulky MS grills",
      "Need for modern aesthetic safety solutions",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Complete safety barrier installed, preventing accidental falls.",
      },
      {
        time: "Ongoing",
        desc: "Maintenance-free security that doesn't block ventilation or natural light.",
      },
    ],
    protocol: [
      {
        t: "Precision Measurement",
        d: "We take millimeter-accurate measurements of your balcony or window frames to custom-cut the tracks.",
        outcome: "A flawless, gap-free installation.",
      },
      {
        t: "Track Fixing",
        d: "Heavy-duty aluminum tracks are firmly anchored into the concrete structure for maximum load-bearing capacity.",
        outcome: "Guaranteed structural integrity.",
      },
      {
        t: "Cable Tensioning",
        d: "Nylon-coated, marine-grade stainless steel cables are threaded and machine-tensioned to prevent bending or spreading.",
        outcome:
          "A tough, resilient barrier that cannot be easily cut or forced open.",
      },
    ],
    prep: [
      "Remove pots or furniture from the balcony edges",
      "Ensure society permissions for drilling are acquired if necessary",
    ],
    faqs: [
      {
        q: "Can my child push the wires apart?",
        a: "No. The cables are machine-tensioned and spaced at strict intervals (usually 2 or 3 inches), making it impossible for a child to squeeze through or push them apart.",
      },
      {
        q: "Will the wires rust over time?",
        a: "We exclusively use SS316 marine-grade stainless steel with an anti-rust nylon coating, ensuring they withstand rain and coastal humidity without rusting.",
      },
    ],
    testimonial: {
      q: "We were terrified of letting our toddler on our 14th-floor balcony. The invisible grills look incredibly elegant, don't ruin the view, and give us complete peace of mind.",
      author: "Sameer J.",
      loc: "Worli",
    },
  },

  "fly-management-services": {
    name: "Fly Management",
    tagline: "Hygiene Uncompromised",
    heroImg: fly,
    description:
      "Flies are major vectors for diseases like Salmonella and E. coli. We employ a combination of targeted insecticidal baits, traps, and electronic fly killers (EFKs) to keep your residential or commercial space perfectly hygienic and fly-free.",
    threatLevel: "Moderate - Contamination Risk",
    warranty: "Service Guarantee & AMC",
    safety: "Odourless & Non-Toxic Traps",
    duration: "30–45 Minutes",
    prepTime: "None",
    signs: [
      "Flies buzzing around food prep or dining areas",
      "Maggots found in garbage bins",
      "Compromised hygiene ratings in commercial kitchens",
    ],
    results: [
      {
        time: "Immediate",
        desc: "Significant reduction in adult fly populations via knockdown sprays and traps.",
      },
      {
        time: "Ongoing",
        desc: "Strategic baiting and EFKs maintain a sterile, fly-free environment long-term.",
      },
    ],
    protocol: [
      {
        t: "Sanitation Audit",
        d: "We identify attractants like exposed garbage, decaying organic matter, and structural entry points.",
        outcome: "Addresses the root cause of the infestation.",
      },
      {
        t: "Baiting & Spraying",
        d: "Odourless fly baits and residual sprays are applied to resting sites like walls and window frames.",
        outcome:
          "Continuous elimination of flies that land on treated surfaces.",
      },
      {
        t: "Trap/EFK Installation",
        d: "For commercial spaces, we strategically install UV Electronic Fly Killers or pheromone traps away from food zones.",
        outcome: "24/7 automated monitoring and control.",
      },
    ],
    prep: [
      "Cover all exposed food and utensils",
      "Empty garbage bins prior to treatment",
    ],
    faqs: [
      {
        q: "Is the spray safe around my kitchen?",
        a: "Yes, we use targeted baits and safe residual treatments. For highly sensitive areas, we rely entirely on non-toxic traps and UV catchers.",
      },
      {
        q: "Do you install Electronic Fly Killers for restaurants?",
        a: "Yes, we provide end-to-end commercial fly management, including the supply, installation, and maintenance of regulatory-compliant EFKs.",
      },
    ],
    testimonial: {
      q: "Our bakery was constantly battling flies during the monsoon. Niramayah set up a combination of baits and a UV catcher. The place is completely clear now.",
      author: "Rishabh K.",
      loc: "Malad",
    },
  },
};

/* ---------- DYNAMIC PAGE COMPONENT ---------- */
export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const data = SERVICE_DB[resolvedParams.slug];

  // Global Modal State for the page
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!data) return notFound();

  return (
    <main className="bg-background">
      {/* ---------- 1. EDITORIAL HERO ---------- */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 lg:pb-32 bg-gradient-hero">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] md:h-[600px] md:w-[600px] rounded-full bg-sage-soft/30 blur-[120px]"
        />

        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <Link
              href="/services"
              className="group mb-6 sm:mb-8 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-leaf hover:text-primary transition-colors"
            >
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-secondary transition-transform group-hover:-translate-x-1">
                <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              Back to Services
            </Link>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-center">
            <div className="relative z-10">
              <Reveal delay={100}>
                {/* <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-amber-warm/30 bg-amber-warm/10 px-2.5 py-1 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-amber-warm mb-4 sm:mb-6">
                  {data.tagline}
                </div> */}
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[76px] leading-[1.1] md:leading-[1.05] text-primary text-balance">
                  {data.name}
                </h1>
                <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed text-pretty max-w-xl">
                  {data.description}
                </p>
              </Reveal>

              <Reveal delay={150}>
                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-primary">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                    Same-Day Inspection
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                    Child & Pet Safe
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf shrink-0" />{" "}
                    {data.warranty}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  {/* MODAL TRIGGER BUTTON */}
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                      document.body.style.overflow = "hidden";
                    }}
                    className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-full bg-gradient-amber px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-accent-foreground shadow-amber hover:-translate-y-0.5 transition"
                  >
                    Book Appointment{" "}
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <a
                    href="tel:+910000000000"
                    className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-full border border-primary/15 bg-white px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-primary hover:bg-secondary transition"
                  >
                    <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-leaf" />{" "}
                    Call Pest Expert
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={300}>
              <div className="relative h-[250px] sm:h-[400px] md:h-[500px] w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-glow mt-4 lg:mt-0">
                <Image
                  src={data.heroImg}
                  alt={data.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent mix-blend-multiply" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 2. ENHANCED DIAGNOSTIC STRIP ---------- */}
      <section className="relative z-20 border-y border-border/60 bg-white">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {/* Using gap on mobile for clear separation without breaking borders, and standard divide on md screens */}
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 py-6 md:py-0 md:grid-cols-4 md:divide-x md:divide-border/60">
            <Reveal
              delay={100}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 sm:gap-4 md:p-6 lg:p-8"
            >
              <AlertTriangle className="h-6 w-6 sm:h-8 sm:w-8 text-amber-warm shrink-0" />
              <div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Threat Profile
                </div>
                <div className="font-display text-sm sm:text-base md:text-lg text-primary mt-0.5 sm:mt-1">
                  {data.threatLevel}
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={200}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 sm:gap-4 md:p-6 lg:p-8"
            >
              <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-leaf shrink-0" />
              <div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Safety Standard
                </div>
                <div className="font-display text-sm sm:text-base md:text-lg text-primary mt-0.5 sm:mt-1">
                  {data.safety}
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={300}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 sm:gap-4 md:p-6 lg:p-8"
            >
              <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8 text-primary shrink-0" />
              <div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Our Guarantee
                </div>
                <div className="font-display text-sm sm:text-base md:text-lg text-primary mt-0.5 sm:mt-1">
                  {data.warranty}
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={400}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 sm:gap-4 md:p-6 lg:p-8"
            >
              <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-amber-warm shrink-0" />
              <div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Treatment Duration
                </div>
                <div className="font-display text-sm sm:text-base md:text-lg text-primary mt-0.5 sm:mt-1">
                  ⏱ {data.duration}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 3. MISSING SECTION: COMMON SIGNS ---------- */}
      <section className="bg-ivory-deep/30 py-16 md:py-20 lg:py-24 border-b border-border/60">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="font-display text-3xl sm:text-4xl text-primary">
                Common Signs of{" "}
                <span className="italic text-leaf block sm:inline">
                  {data.name}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 sm:mt-3">
                If you are noticing any of these in your home, it's time for an
                inspection.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl mx-auto">
              {data.signs.map((sign: string, i: number) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white border border-border p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm"
                >
                  <div className="grid h-7 w-7 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-full bg-amber-warm/10 text-amber-warm">
                    <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-primary text-pretty">
                    {sign}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 4. OUTCOME-DRIVEN PROTOCOL ---------- */}
      <section className="bg-background py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="mb-10 sm:mb-16 md:text-center max-w-3xl md:mx-auto">
              {/* <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-sage/30 bg-white px-3 sm:px-3.5 py-1 text-[10px] sm:text-xs font-medium text-primary shadow-sm mb-3 sm:mb-4">
                <Microscope className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-leaf" />{" "}
                Science Meets Safety
              </span> */}
              <h2 className="font-display text-3xl sm:text-4xl text-primary md:text-5xl lg:text-6xl">
                The Eradication{" "}
                <span className="italic text-leaf">Protocol.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {data.protocol.map((step: any, i: number) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group relative h-full flex flex-col rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                  <div className="absolute top-4 right-4 sm:top-8 sm:right-8 font-display text-4xl sm:text-5xl text-sage-soft/20 group-hover:text-leaf/20 transition-colors pointer-events-none select-none">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-primary mb-2 sm:mb-3 relative z-10 w-4/5 sm:w-full">
                    {step.t}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-5 sm:mb-6 relative z-10 flex-grow">
                    {step.d}
                  </p>
                  <div className="bg-leaf/5 border border-leaf/10 rounded-xl p-3 sm:p-4 mt-auto relative z-10">
                    <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-leaf mb-1">
                      What this means for you:
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-primary leading-tight">
                      {step.outcome}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 5. MISSING SECTION: EXPECTED RESULTS ---------- */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="text-center mb-10 sm:mb-16">
              {/* <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/10 px-3 sm:px-3.5 py-1 text-[10px] sm:text-xs font-medium border border-white/20 mb-3 sm:mb-4">
                <Activity className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-warm" />{" "}
                Timeline
              </span> */}
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
                What happens{" "}
                <span className="italic text-sage-soft block sm:inline">
                  after treatment?
                </span>
              </h2>
              <p className="text-white/70 mt-3 sm:mt-4 text-sm sm:text-base">
                We believe in complete transparency. Here is exactly what you
                should expect.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {data.results.map((res: any, i: number) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full backdrop-blur-sm">
                  <div className="font-display text-xl sm:text-2xl text-amber-warm mb-2 sm:mb-3">
                    {res.time}
                  </div>
                  <p className="text-white/90 text-xs sm:text-sm leading-relaxed">
                    {res.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 6. PREPARATION CHECKLIST (With Time) ---------- */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="rounded-3xl sm:rounded-[3rem] overflow-hidden border border-border bg-white shadow-glow">
              <div className="grid md:grid-cols-[1fr_1.2fr]">
                <div className="bg-ivory-deep p-6 sm:p-8 md:p-14 border-b md:border-b-0 md:border-r border-border flex flex-col justify-center">
                  <ClipboardCheck className="h-8 w-8 sm:h-10 sm:w-10 text-leaf mb-4 sm:mb-6" />
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-primary mb-3 sm:mb-4">
                    Before we arrive.
                  </h2>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6">
                    To ensure the most effective treatment, please follow this
                    quick preparation checklist.
                  </p>
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white border border-border rounded-xl px-3 sm:px-4 py-2 w-fit">
                    <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-warm" />
                    <span className="text-[10px] sm:text-xs font-bold text-primary">
                      Estimated Prep Time: {data.prepTime}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8 md:p-14 flex flex-col justify-center">
                  <ul className="space-y-4 sm:space-y-6">
                    {data.prep.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 sm:gap-4">
                        <div className="grid h-5 w-5 sm:h-6 sm:w-6 shrink-0 place-items-center rounded-full bg-secondary text-leaf mt-0.5">
                          <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        </div>
                        <span className="text-primary text-xs sm:text-sm md:text-base font-medium">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 7. BUSINESS TRUST GRID (Why Choose Us) ---------- */}
      <section className="bg-ivory-deep py-16 md:py-24 border-y border-border/60">
        <div className="mx-auto max-w-6xl px-5 md:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl text-primary mb-8 sm:mb-12">
              Why Customers Choose Us
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {[
              { icon: ShieldCheck, t: "Govt. Approved Chemicals" },
              { icon: Heart, t: "Safe for Children & Pets" },
              { icon: BadgeCheck, t: "Certified Technicians" },
              { icon: Zap, t: "Same Day Service" },
              { icon: Award, t: "Warranty Included" },
              { icon: FileText, t: "Transparent Pricing" },
            ].map((b, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="bg-white border border-border rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-sm h-full">
                  <b.icon className="h-5 w-5 sm:h-6 sm:w-6 text-leaf mb-2 sm:mb-3" />
                  <div className="text-xs sm:text-sm font-bold text-primary">
                    {b.t}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 8. REFERRAL OPPORTUNITY: CUSTOMER STORY ---------- */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <figure className="rounded-3xl sm:rounded-[3rem] bg-gradient-hero border border-border p-6 sm:p-10 md:p-14 text-center shadow-soft relative">
              <Quote className="h-6 w-6 sm:h-10 sm:w-10 text-amber-warm/40 absolute top-5 left-5 sm:top-8 sm:left-8" />
              <blockquote className="font-display text-lg sm:text-2xl md:text-3xl leading-snug text-primary relative z-10 pt-4 sm:pt-0">
                "{data.testimonial.q}"
              </blockquote>
              <figcaption className="mt-6 sm:mt-8 flex items-center justify-center gap-3 relative z-10">
                <div className="grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full bg-primary text-white font-display text-sm sm:text-base">
                  {data.testimonial.author.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold text-primary">
                    {data.testimonial.author}
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">
                    {data.testimonial.loc}
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- 9. SEO OPPORTUNITY: FAQs ---------- */}
      <section className="bg-ivory-deep py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="font-display text-3xl sm:text-4xl text-primary">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>
          <div className="space-y-3 sm:space-y-4">
            {data.faqs.map((faq: any, i: number) => (
              <Reveal key={i} delay={i * 50}>
                <details className="group bg-white border border-border rounded-xl sm:rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between p-4 sm:p-6 font-display text-base sm:text-lg text-primary outline-none">
                    {faq.q}
                    <span className="transition group-open:rotate-180 text-leaf ml-4 shrink-0">
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                  </summary>
                  <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-foreground/80 leading-relaxed border-t border-border/50 pt-3 sm:pt-4 mt-1 sm:mt-2">
                    {faq.a}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 10. BOOKING FORM (INLINE RENDERING) ---------- */}
      {/* <section
        id="inspection"
        className="bg-background py-16 md:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal>
            <AppointmentForm
              sourcePage={`Service Page Inline: ${data.name}`}
              prefilledService={data.name}
            />
          </Reveal>
        </div>
      </section> */}

      {/* ---------- 11. RECURRING REVENUE UPSELL (AMC / Commercial) ---------- */}
      <section className="bg-primary text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Reveal>
            <Shield className="h-8 w-8 sm:h-10 sm:w-10 text-amber-warm mx-auto mb-3 sm:mb-4" />
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4">
              Need Year-Round Protection?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-6 sm:mb-8 text-xs sm:text-sm md:text-base text-pretty">
              Whether you manage an office, restaurant, or just want absolute
              peace of mind at home, ask about our{" "}
              <strong>Annual Maintenance Contracts (AMC)</strong>. Enjoy
              quarterly visits, preventive treatments, and priority support.
            </p>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 sm:py-3 text-sm font-bold hover:bg-white/20 transition"
            >
              Explore Annual Plans{" "}
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- 12. FINAL CTA (Urgency + WhatsApp) ---------- */}
      <section className="py-16 md:py-24 bg-background text-center">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-primary mb-3 sm:mb-4">
              Don't let the infestation spread.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8">
              Book your free inspection today. No obligation. Same-day slots
              available.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              {/* MODAL TRIGGER BUTTON */}
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  document.body.style.overflow = "hidden";
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-bold text-white shadow-glow hover:bg-primary/95 transition"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/910000000000?text=Hi%20Niramayah%20Solutions!%20I%20need%20help%20with%20a%20pest%20problem%20at%20my%20property."
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-bold text-primary hover:bg-secondary transition"
              >
                <MessageCircle className="h-4 w-4 text-leaf" /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- APPOINTMENT MODAL OVERLAY ---------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in text-left">
          {/* Dark Blurred Backdrop */}
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="relative z-10 w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto scrollbar-thin rounded-2xl sm:rounded-3xl bg-white shadow-2xl">
            {/* Close Button */}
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

            {/* Render the Appointment Form Component */}
            <div className="p-0.5 sm:p-1">
              <AppointmentForm
                sourcePage={`Service Page Modal: ${data.name}`}
                prefilledService={data.name}
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
