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
  area: "Eastern Cape",
  city: "Graaff-Reinet",
  address: "24 Ziervogel Street, Adendorp, Graaff-Reinet, 6282",
  // vatStatus: "Not VAT-registered",
  tagline: "Managed network & security for small businesses in South Africa.",
  description:
    "Avenlume installs and manages business-grade firewalls, Wi-Fi and secure remote access for small businesses in South Africa – for one monthly fee.",
};

export type Plan = {
  name: string;
  blurb: string;
  price: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Essentials",
    blurb: "Secure the network and keep it running.",
    price: "R3 500",
    features: [
      "Sophos firewall + security licence",
      "24/7 monitoring and alerts",
      "Firmware and security updates",
      "Remote support, business hours",
      "Remote only",
    ],
  },
  {
    name: "Standard",
    blurb: "The whole office network, managed.",
    price: "R6 500",
    featured: true,
    features: [
      "Everything in Essentials",
      "Managed Wi-Fi and switching",
      "Secure VPN for remote staff",
      "Device protection on every PC",
      "2 on-site hours per month",
    ],
  },
  {
    name: "Premium",
    blurb: "For offices that can't afford downtime.",
    price: "R10 500",
    features: [
      "Everything in Standard",
      "Cloud backup of key data",
      "Backup internet failover",
      "Priority response, after-hours for outages",
      "Quarterly security review",
      "4 on-site hours per month",
    ],
  },
];

export const planFootnote =
  "Prices exclude hardware and once-off setup.";
