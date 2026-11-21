import HashLink from "@/components/HashLink";
import ContactForm from "@/components/ContactForm";
import {
  Check,
  Headset,
  Lock,
  Mail,
  Monitor,
  Phone,
  Pin,
  Plus,
  Pulse,
  Refresh,
  Shield,
  ShieldPlain,
  Wifi,
} from "@/components/Icons";
import { planFootnote, plans, site } from "@/lib/site";

const problems = [
  {
    title: "“The Wi-Fi keeps dropping.”",
    body: "Card machines time out, calls break up, and someone ends up restarting the router again, especially after load-shedding.",
  },
  {
    title: "“We don't have an IT person.”",
    body: "When something breaks there's no one to call, and nobody knows who set the network up or what the passwords are.",
  },
  {
    title: "“Are we actually protected?”",
    body: "Ransomware and phishing hit small businesses hardest, and POPIA makes you responsible for your clients' data.",
  },
];

const services = [
  {
    Icon: Shield,
    title: "Firewall & network security",
    body: "A Sophos firewall that blocks threats, filters dangerous websites and keeps your network separate from guests.",
  },
  {
    Icon: Wifi,
    title: "Business Wi-Fi & cabling",
    body: "Reliable coverage across the whole office, separate staff and guest networks, and tidy switching and cabling.",
  },
  {
    Icon: Lock,
    title: "Secure remote access",
    body: "VPN access so staff can work from home or a second branch safely, without exposing your office systems.",
  },
  {
    Icon: Pulse,
    title: "24/7 monitoring & updates",
    body: "We watch your network remotely, apply security updates after hours and get alerted the moment something goes down.",
  },
  {
    Icon: Monitor,
    title: "Device protection",
    body: "Managed antivirus and ransomware protection on every laptop and PC, all visible from one console.",
  },
  {
    Icon: Headset,
    title: "Support when you need it",
    body: "One number to call or WhatsApp. Remote fixes first, and an on-site visit when it's needed.",
  },
];

const steps = [
  {
    title: "Free network check",
    body: "We look at your current setup, internet line and devices, and tell you honestly what needs fixing.",
  },
  {
    title: "Clear, fixed quote",
    body: "One setup price and one monthly fee, in writing. No surprises on the invoice.",
  },
  {
    title: "Install with minimal downtime",
    body: "We set everything up, usually after hours, and hand over a simple document with all your access details.",
  },
  {
    title: "We manage it monthly",
    body: "Monitoring, updates and support are covered, and you get a short monthly report on your network's health.",
  },
];

const sectors = [
  "Medical & dental practices",
  "Accountants & law firms",
  "Estate agents",
  "Small offices & studios",
  "Warehouses & workshops",
  "Multi-branch businesses",
];

const faqs = [
  {
    q: "Do I have to buy new hardware?",
    a: "Usually you'll need a business firewall. Everything else we reuse where it's safe to. You can pay for hardware upfront or spread it over your plan.",
  },
  {
    q: "Do you work with my current internet provider?",
    a: "Yes. We work with any fibre or LTE line, and can add a second line as automatic backup.",
  },
  {
    q: "What about load-shedding?",
    a: "We can size a small UPS for your network equipment so the internet stays up, and the network recovers cleanly when power returns.",
  },
  {
    q: "What if I want to leave?",
    a: "After the minimum term you can cancel with [30] days' notice. Everything is in your name, and we hand over all access and documentation.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="dot" />
              Managed IT &amp; network security · {site.city}, South Africa
            </p>
            <h1>Your office network, secured and looked after. One monthly fee.</h1>
            <p className="hero-sub">
              Avenlume installs and manages business-grade firewalls, Wi-Fi and secure remote access for
              small businesses, so outages, slow internet and cyber threats stop being your problem.
            </p>
            <div className="hero-actions">
              <HashLink href="#contact" className="btn btn-primary">
                Book a free network check
              </HashLink>
              <HashLink href="#plans" className="btn btn-ghost-dark">
                See monthly plans
              </HashLink>
            </div>
            <p className="hero-note">Free 30-minute on-site or remote check. No obligation.</p>
          </div>

          <div className="status" aria-label="Example of the network health view we monitor">
            <div className="status-head">
              <strong>Your office · Network health</strong>
              <span>Example view</span>
            </div>
            <ul className="status-list">
              <li className="status-row">
                <span>
                  <ShieldPlain size={18} color="#C9D2E3" />
                  Firewall
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Protected
                </span>
              </li>
              <li className="status-row">
                <span>
                  <Wifi size={18} color="#C9D2E3" />
                  Wi-Fi · staff &amp; guest
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Online
                </span>
              </li>
              <li className="status-row">
                <span>
                  <Lock size={18} color="#C9D2E3" />
                  Remote access (VPN)
                </span>
                <span className="status-ok">
                  <span className="dot" style={{ background: "#34D399" }} />
                  Secure
                </span>
              </li>
              <li className="status-row">
                <span>
                  <Refresh size={18} color="#C9D2E3" />
                  Firmware &amp; updates
                </span>
                <span className="status-warn">
                  <span className="dot" style={{ background: "#F5B83D" }} />
                  Scheduled tonight
                </span>
              </li>
            </ul>
            <p className="status-foot">
              We watch this for you 24/7 and fix issues, often before you notice them.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust" aria-label="Why Avenlume">
        <ul>
          {[
            "Business-grade Sophos security",
            "Fixed monthly pricing",
            "Local, South African support",
            "POPIA-aware setup",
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
            <h2>Most small offices run on a home router and hope.</h2>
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
            <p className="eyebrow">What we manage</p>
            <h2>Everything between your internet line and your team&apos;s devices.</h2>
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
            <h2>From messy to managed in four steps.</h2>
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
            <p className="eyebrow">Monthly plans</p>
            <h2>Simple plans for offices of 5 to 30 people.</h2>
            <p className="lead">
              Every plan includes a once-off setup. Hardware can be bought outright or spread over your plan.
            </p>
          </div>
          <div className="plans">
            {plans.map((p) => (
              <div className={`plan${p.featured ? " featured" : ""}`} key={p.name}>
                {p.featured && <span className="badge">Most popular</span>}
                <div>
                  <h3>{p.name}</h3>
                  <p className="plan-blurb">{p.blurb}</p>
                </div>
                <p className="plan-price">
                  <strong>{p.price}</strong>
                  <span>/ month</span>
                </p>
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
            <h2>Built for small teams without an IT department.</h2>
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
          {/* Replace this placeholder with <Image src="/ashley.jpg" ... /> once you have a photo */}
          {/* <div className="about-photo" role="img" aria-label="Photo placeholder">
            [Your photo – on site with a rack or firewall works well]
          </div> */}
          <div className="about-copy">
            <p className="eyebrow">About Avenlume</p>
            <h2 className="h2">You deal directly with the person who builds your network.</h2>
            <p className="lead">
              Avenlume is a small, hands-on team with real-world experience in enterprise firewalls, VPNs and network design. We stay small on purpose: you deal directly with the engineer who designed and installed your network, someone who knows your setup and picks up the phone, not a call centre.
            </p>
            <ul>
              {[
                // "[Sophos Firewall certified – add once complete]",
                `Registered South African company: ${site.legalName}`,
                "Your accounts and passwords stay in your name, always",
              ].map((t) => (
                <li className="check-item" key={t}>
                  <Check size={20} />
                  {t}
                </li>
              ))}
                <li className="trust-badge">
              <img src="/sophos-msp-partner-sm.png" width={70} height={70} alt="Sophos MSP Partner" />
              </li>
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
            <h2>Book your free network check.</h2>
            <p>Tell us a bit about your office and we&apos;ll get back to you within one business day.</p>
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
              <li>
                <span>
                  {/* <Pin size={20} /> */}
                  {/* Serving {site.area} */}
                </span>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}