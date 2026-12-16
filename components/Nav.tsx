"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  { href: "/work", label: "Obra" },
  { href: "/biography", label: "Biografía" },
  { href: "/contact", label: "Contacto" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="header">
      <Link href="/" className="header-name">
        {site.artistName}
      </Link>
      <nav className="nav" aria-label="Principal">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
