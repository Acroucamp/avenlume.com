import HashLink from "@/components/HashLink";
import ContactForm from "@/components/ContactForm";
import {
  Check,
  Headset,
  Lock,
  Mail,
  Monitor,
  Moon,
  Phone,
  Plus,
  Pulse,
  Report,
  Shield,
  ShieldPlain,
} from "@/components/Icons";
import { planFootnote, plans, site } from "@/lib/site";

const problems = [
  {
    title: "“Attacks happen while we sleep.”",
    body: "Ransomware usually runs at night or over weekends, when nobody is watching the alerts.",
  },
  {
    title: "“Our IT team is already stretched.”",
    body: "Your IT people keep the business running. They don't have time to investigate every security alert.",
  },
  {
    title: "“Could we prove we're protected?”",
    body: "One incident can stop orders and deliveries. POPIA makes you responsible for personal data, and insurers increasingly ask for EDR and monitoring.",
  },
];

const services = [
  {
    Icon: Monitor,
    title: "Endpoint protection (EDR)",
    body: "Cynet's all-in-one platform on every PC, laptop and server, managed from one console.",
  },
  {
    Icon: Pulse,
    title: "24/7 security operations centre",
    body: "Security analysts monitor threats around the clock and respond to them, including at night and over weekends.",
  },
  {
    Icon: Shield,
    title: "Automatic threat response",
    body: "Infected devices are isolated and malicious files stopped before they can spread across your network.",
  },
  {
    Icon: Report,
    title: "Monthly security report",
    body: "A plain-language summary of threats blocked and risks to fix, ready to share with management.",
  },
  {
    Icon: Lock,
    title: "Quick, low-disruption onboarding",
    body: "A lightweight agent on your existing devices. No new hardware, and your team keeps working.",
  },
  {
    Icon: Headset,
    title: "Local, hands-on support",
    body: "A South African contact who understands your environment. Call or WhatsApp, not a ticket queue.",
  },
];

const steps = [
  {
    title: "Free security check-up",
    body: "30 minutes, remote. We review your backups, MFA, device protection and alert monitoring, and give you your top 3 risks and how to fix them.",
  },
  {
    title: "Clear quote, per device",
    body: "One price per device per month, based on the plan you choose. In writing, with no surprises.",
  },
  {
    title: "Onboarding",
    body: "We deploy protection across your PCs, laptops and servers, usually without disrupting work.",
  },
  {
    title: "24/7 protection",
    body: "Monitoring and threat response around the clock, and a monthly report on your security.",
  },
];

const sectors = [
  "Manufacturers & distributors",
  "Multi-site businesses",
  "Accountants & law firms",
  "Medical & dental practices",
  "Financial advisers",
  "Businesses with a small IT team",
];

const faqs = [
  {
    q: "Do I need new hardware?",
    a: "No. Protection runs as a lightweight agent on your existing PCs, laptops and servers, including cloud servers.",
  },
  {
    q: "Will this replace our IT team or IT provider?",
    a: "No. We focus only on security. Your IT team or provider keeps running your IT, and we work alongside them.",
  },
  {
    q: "What happens if an attack starts at 2am?",
    a: "The security operations centre monitors around the clock. Threats are contained automatically, for example by isolating the affected device, and we contact you with what happened and what to do next.",
  },
  {
    q: "What if I want to leave?",
    a: "After the minimum term you can cancel with 30 days' notice. We remove the agents cleanly and hand over your reports and documentation.",
  },
];

// Structured data so search engines understand the business, its services and the FAQ.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/avenlume-logo.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      telephone: site.phoneHref,
      areaServed: { "@type": "Country", name: "South Africa" },
      knowsAbout: [
        "Managed cybersecurity",
        "Managed detection and response (MDR)",
        "Endpoint detection and response (EDR)",
        "Ransomware protection",
        "POPIA",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Managed security services",
        itemListElement: services.map((sv) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: sv.title, description: sv.body },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-ZA",
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="dot" />
              Managed cybersecurity · {site.area}
            </p>
            <h1>24/7 ransomware protection, without hiring a security team.</h1>
            <p className="hero-sub">
              Avenlume protects your PCs, laptops and servers with managed detection and response. You keep
              running your business and your IT. We make sure someone is watching for attacks, day and night.
            </p>
            <div className="hero-actions">
              <HashLink href="#contact" className="btn btn-primary">
                Book a free security check-up
              </HashLink>
              <HashLink href="#plans" className="btn btn-ghost-dark">
                See our plans
              </HashLink>
            </div>
            <p className="hero-note">Free 30-minute remote check-up. No obligation.</p>
          </div>

          <div className="status" aria-label="Example of the security view we monitor">
            <div className="status-head">
              <strong>Your business · Security status</strong>
              <span>Example view</span>
            </div>
            <ul className="status-list">
              <li className="status-row">
                <span>
                  <Monitor size={18} color="#C9D2E3" />
                  PCs &amp; laptops
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Protected
                </span>
              </li>
              <li className="status-row">
                <span>
                  <ShieldPlain size={18} color="#C9D2E3" />
                  Servers
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Protected
                </span>
              </li>
              <li className="status-row">
                <span>
                  <Moon size={18} color="#C9D2E3" />
                  24/7 SOC monitoring
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Watching
                </span>
              </li>
              <li className="status-row">
                <span>
                  <Shield size={18} color="#C9D2E3" />
                  Suspicious file, 02:14
                </span>
                <span className="status-warn">
                  <span className="dot" style={{ background: "#F5B83D" }} />
                  Quarantined
                </span>
              </li>
            </ul>
            <p className="status-foot">
              Threats are contained automatically, and we follow up with you in plain language.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust" aria-label="Why Avenlume">
        <ul>
          {[
            "24/7 security operations centre",
            "Automatic threat response",
            "Local, South African support",
            "POPIA-aware",
          ].map((t) => (
            <li key={t}>
              <Check size={20} color="var(--accent)" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* PROBLEMS */}
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Sound familiar?</p>
            <h2>Most businesses have antivirus. Few have anyone watching.</h2>
          </div>
          <div className="cards">
            {problems.map((p) => (
              <div className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section" style={{ paddingTop: 64 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our managed security services</p>
            <h2>Managed detection and response (MDR) for South African businesses, powered by Cynet.</h2>
          </div>
          <div className="cards">
            {services.map(({ Icon, title, body }) => (
              <div className="card wide" key={title}>
                <div className="icon-tile">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="section section-white">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Protected in four steps.</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Plans</p>
            <h2>Managed security plans, priced per device.</h2>
            <p className="lead">
              You pay a monthly fee for each PC, laptop and server we protect. No hardware to buy.
            </p>
          </div>
          <div className="plans">
            {plans.map((p) => (
              <div className={`plan${p.featured ? " featured" : ""}`} key={p.name}>
                {p.featured && <span className="badge">Recommended</span>}
                <div>
                  <h3>{p.name}</h3>
                  <p className="plan-blurb">{p.blurb}</p>
                </div>
                <ul>
                  {p.features.map((f) => (
                    <li className="check-item" key={f}>
                      <Check size={20} />
                      {f}
                    </li>
                  ))}
                </ul>
                <HashLink href="#contact" className={`btn ${p.featured ? "btn-primary" : "btn-outline"}`}>
                  Get a quote
                </HashLink>
              </div>
            ))}
          </div>
          <p className="footnote">{planFootnote}</p>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="section section-white" style={{ padding: "80px 0" }}>
        <div className="container split">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Who we help</p>
            <h2>Cybersecurity for businesses without a security team.</h2>
          </div>
          <ul className="chips">
            {sectors.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container about">
          <div className="about-copy">
            <p className="eyebrow">About Avenlume</p>
            <h2 className="h2">Security run by people who know infrastructure.</h2>
            <p className="lead">
              Avenlume is a small, hands-on team with real-world experience running enterprise networks, servers and multi-site infrastructure. We know what downtime costs and how small IT teams work. You deal directly with the engineer who set up your protection, someone who knows your environment and picks up the phone, not a call centre.
            </p>
            <ul>
              {[
                `Registered South African company: ${site.legalName}`,
                "Your accounts and passwords stay in your name, always",
              ].map((t) => (
                <li className="check-item" key={t}>
                  <Check size={20} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-white">
        <div className="container">
          <div className="faq">
            <h2 className="h2" style={{ marginBottom: 24 }}>
              Common questions
            </h2>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Plus size={20} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section section-dark">
        <div className="container contact">
          <div className="contact-copy">
            <h2>Book your free security check-up.</h2>
            <p>Tell us a bit about your business and we&apos;ll get back to you within one business day.</p>
            <ul className="contact-lines">
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail size={20} />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`}>
                  <Phone size={20} />
                  {site.phoneDisplay} · Call
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.phoneHref.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone size={20} />
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}