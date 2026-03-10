"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Programmes", href: "/programs" },
  { label: "Services", href: "/services" },
  { label: "À propos", href: "/about" },
  { label: "Témoignages", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-muted bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/images/marisika-logo.png"
            alt="MARISIKA Lab's"
            width={52}
            height={52}
            className="rounded-full object-cover"
            priority
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-lg font-bold text-brand-primary tracking-wide">MARISIKA</span>
            <span className="text-xs font-semibold text-brand-accent -mt-0.5 tracking-widest uppercase">Lab&rsquo;S</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {/* Desktop links */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-accent focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  pathname === link.href
                    ? "text-brand-accent"
                    : "text-brand-dark"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative flex size-10 items-center justify-center rounded-lg text-brand-dark md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className="sr-only">{open ? "Fermer" : "Menu"}</span>
            <div className="flex h-5 w-5 flex-col justify-center gap-1">
              <span className={`block h-0.5 w-5 bg-current transition-all ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`block h-0.5 w-5 bg-current transition-all ${open ? "-translate-y-1 -rotate-45" : ""}`} />
            </div>
          </button>

          {/* CTA button */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            Réserver une visite
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden ${open ? "block" : "hidden"}`}
        aria-hidden={!open}
      >
        <div className="flex flex-col gap-1 border-t border-brand-muted px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                pathname === link.href
                  ? "bg-brand-muted text-brand-accent"
                  : "text-brand-dark hover:bg-brand-muted hover:text-brand-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
