import Link from "next/link";
import LogoMark from "./LogoMark";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand" style={{ fontSize: 18 }}>
            <LogoMark size={26} />
            Avenlume
          </span>
          <span>{site.tagline}</span>
          <span>
            {site.legalName} · Reg. No. {site.regNumber}
          </span>
        </div>
        <nav aria-label="Legal" className="footer-links">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/paia">PAIA Manual</Link>
          <Link href="/terms">Terms of Use</Link>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </nav>
      </div>
    </footer>
  );
}
