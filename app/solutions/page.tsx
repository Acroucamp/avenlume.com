import type { Metadata } from "next";
import HashLink from "@/components/HashLink";

export const metadata: Metadata = {
  title: "Sophos solutions",
  description:
    "Explore the Sophos security products Avenlume installs and manages: firewalls, endpoint protection, email security and more.",
};

// Sophos Site-in-a-Box. The partner_referral_id links any leads to Avenlume.
const SOPHOS_SIAB_URL =
  "https://www.sophos.com/en-us/site-in-a-box?partner_referral_id=001aJ000018aBGBQA2";

export default function SolutionsPage() {
  return (
    <>
      <section className="hero" style={{ padding: "64px 0 56px" }}>
        <div className="container solutions-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760, flex: "1 1 520px", minWidth: 0 }}>
          <p className="hero-eyebrow">
            <span className="dot" />
            Powered by Sophos
          </p>
          <h1 style={{ fontSize: "clamp(34px, 4.6vw, 48px)" }}>
            The security behind every Avenlume network.
          </h1>
          <p className="hero-sub">
            We install and manage Sophos firewalls, endpoint protection and more. Browse the full range
            below, then talk to us about what fits your office. We&apos;ll size it, set it up and look
            after it for you.
          </p>
          <div className="hero-actions">
            <HashLink href="/#contact" className="btn btn-primary">
              Book a free network check
            </HashLink>
            <HashLink href="/#plans" className="btn btn-ghost-dark">
              See monthly plans
            </HashLink>
          </div>
          </div>
          <img
            className="partner-badge"
            src="/sophos-msp-partner.png"
            width={200}
            height={200}
            alt="Sophos MSP Partner"
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="siab-frame">
            <iframe
              src={SOPHOS_SIAB_URL}
              title="Sophos products and solutions"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="footnote">
            Product information on this page is provided by Sophos. Sophos and its product names are
            trademarks of Sophos Ltd.
          </p>
        </div>
      </section>
    </>
  );
}