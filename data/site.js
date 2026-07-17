// ─────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to update agent identity + copy.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Meera Kapoor",
  firstName: "Meera",
  role: "Luxury Residential Specialist",
  city: "Bengaluru",
  region: "Bengaluru, India",
  tagline: "Finding you more than a house — the right place to live.",
  heroSub:
    "Twelve years, three hundred families, one belief: the right home is a decision you feel, not just a deal you sign.",
  phone: "+91 98800 24680",
  phoneHref: "+919880024680",
  whatsapp: "919880024680",
  email: "meera@kapoorrealty.in",
  photo:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  photoAlt: "Meera Kapoor, luxury residential specialist in Bengaluru",
  heroImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  // Replace with your Formspree form ID → https://formspree.io
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};

export const about = {
  heading: "I treat every home like it's my family moving in.",
  bio: [
    "I'm Meera. I've spent the last twelve years helping families across Bengaluru find homes that fit the life they actually want — not the one a brochure is selling.",
    "I came into this work after helping my own parents relocate and watching how transactional most agents were. I decided to do it differently: fewer clients, deeper trust, and honest advice even when it costs me the deal.",
    "If a property isn't right for you, I'll be the first to say so. That's the whole job.",
  ],
  credentials: [
    "RERA-registered agent (KA/AG/2015/0421)",
    "12+ years in Bengaluru luxury residential",
    "₹840 Cr in property advised & closed",
    "Certified Negotiation Expert (CNE)",
    "94% of business from referrals & repeat clients",
  ],
};

export const services = [
  {
    icon: "Home",
    title: "Buyer Representation",
    text: "I sit on your side of the table — sourcing, vetting and negotiating so you buy with total confidence.",
  },
  {
    icon: "Key",
    title: "Seller Advisory",
    text: "Pricing, staging and marketing that positions your home to the right buyers, not just any buyers.",
  },
  {
    icon: "TrendingUp",
    title: "Investment Guidance",
    text: "Data-backed advice on appreciation, rental yield and exit timing across Bengaluru's growth corridors.",
  },
  {
    icon: "Globe",
    title: "NRI Concierge",
    text: "Remote video tours, legal due-diligence and end-to-end handling for clients buying from abroad.",
  },
];

export const stats = [
  { value: 310, suffix: "+", label: "Families settled" },
  { value: 12, suffix: " yrs", label: "Years of experience" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 840, prefix: "₹", suffix: " Cr", label: "Property advised" },
];
