"use client";

import Link from "next/link";
import { useState } from "react";
import LogoMark from "./LogoMark";
import HashLink from "./HashLink";
import { Close, Menu } from "./Icons";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#plans", label: "Plans" },
  { href: "/#how", label: "How it works" },
  { href: "/#about", label: "About" },
  { href: "/solutions", label: "Sophos solutions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav" aria-label="Main">
          <Link href="/" className="brand" onClick={close}>
            <LogoMark size={34} />
            <span>Avenlume</span>
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close size={22} /> : <Menu size={22} />}
          </button>
          <div id="nav-links" className={`nav-links${open ? " open" : ""}`}>
            {links.map((l) => (
              <HashLink key={l.href} href={l.href} onClick={close}>
                {l.label}
              </HashLink>
            ))}
            <HashLink href="/#contact" className="btn btn-primary btn-sm" onClick={close}>
              Book a free network check
            </HashLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
