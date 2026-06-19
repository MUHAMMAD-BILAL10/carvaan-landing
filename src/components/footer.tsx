"use client";

import Image from "next/image";

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "mailto:carvaan.admin@gmail.com" },
];

export function Footer() {
  return (
    <footer aria-label="Site footer" className="border-t border-border py-10 md:py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          {/* Logo */}
          <div className="flex items-center gap-0">
            <Image
              src="/carvaan-blue-logo.png"
              alt="Carvaan"
              width={28}
              height={28}
            />
            <span className="font-semibold text-sm tracking-tight -ml-1 text-accent">
              arvaan
            </span>
          </div>

          {/* Links */}
          <nav
            aria-label="Footer links"
            className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2"
          >
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-muted hover:text-foreground transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 md:mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted/50">
            &copy; {new Date().getFullYear()} Carvaan. All rights reserved. Made
            with care for students, by students.
          </p>
        </div>
      </div>
    </footer>
  );
}
