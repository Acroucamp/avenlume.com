// Edit your business details here – they are used across the whole site.
// Anything still in [square brackets] needs filling in before you go live.

export const site = {
  name: "Avenlume",
  legalName: "Avenlume (Pty) Ltd",
  regNumber: "[2025/689594/07]",
  director: "Ashley Croucamp",
  url: "https://avenlume.com",
  email: "hello@avenlume.com",
  privacyEmail: "privacy@avenlume.com",
  phoneDisplay: "079 298 6449",
  phoneHref: "+27792986449", // digits only, used for tel: and WhatsApp links
  area: "South Africa", // shown on the site; the legal pages in content/ carry the full address
  // vatStatus: "Not VAT-registered",
  tagline: "Managed cybersecurity for South African businesses.",
  description:
    "Managed cybersecurity for South African businesses: 24/7 ransomware protection, managed detection and response (MDR) and a security operations centre, powered by Cynet.",
};

export type Plan = {
  name: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

// Plans are priced per device (PCs, laptops and servers), so no prices are shown.
// Adjust the features to match the Cynet tiers you sell.
export const plans: Plan[] = [
  {
    name: "Protect",
    blurb: "24/7 protection for every device.",
    features: [
      "Cynet endpoint protection (EDR) on every PC, laptop and server",
      "24/7 monitoring by a security operations centre (SOC)",
      "Automatic response: infected devices isolated, threats stopped",
      "Monthly security report",
      "Remote support, business hours",
    ],
  },
  {
    name: "Protect Plus",
    blurb: "For businesses that can't afford an incident.",
    featured: true,
    features: [
      "Everything in Protect",
      "Priority incident response, including after hours",
      "Quarterly security review with management",
      "Incident reports for insurers and POPIA records",
      "Help completing cyber-insurance questionnaires",
    ],
  },
];

export const planFootnote =
  "Pricing depends on the number of devices and the plan you choose. Book a free check-up for a quote.";
