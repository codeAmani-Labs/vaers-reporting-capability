"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaqModal } from "./FaqModal";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Start a report" },
  { href: "/ai-use", label: "AI use" },
  { href: "/about", label: "About this demo" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="min-w-0" onClick={() => setMenuOpen(false)}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            CODEAMANI LABS LLC
          </p>
          <p className="serif truncate text-lg leading-tight text-ink">
            Reporting capability demo
          </p>
        </Link>
        <button
          type="button"
          className="rounded-md border border-line px-3 py-2 text-sm font-semibold md:hidden"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Primary"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-line bg-card px-4 py-3 md:static md:flex md:flex-row md:items-center md:gap-4 md:border-0 md:p-0`}
        >
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-2 py-2 text-sm font-semibold ${
                  active ? "bg-sand text-teal-ink" : "text-ink hover:bg-sand/70"
                }`}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            className="rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-ink"
            onClick={() => {
              setMenuOpen(false);
              setFaqOpen(true);
            }}
          >
            FAQ
          </button>
        </nav>
      </div>
      <FaqModal open={faqOpen} onClose={() => setFaqOpen(false)} />
    </header>
  );
}
