"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

// A link to a section on the homepage (e.g. "/#contact" or "#plans").
// Next.js skips scrolling when the URL already has the same #hash,
// so on the homepage we scroll to the section ourselves every time.
type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function HashLink({ href, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const id = href.split("#")[1];

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (!id || pathname !== "/") return; // other pages: let Next.js navigate to the homepage
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return <Link href={href.startsWith("#") ? `/${href}` : href} onClick={handleClick} {...rest} />;
}
