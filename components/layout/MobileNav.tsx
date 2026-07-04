"use client";

import { useState } from "react";
import Link from "next/link";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="brutal-border brutal-shadow-sm bg-white px-3 py-2 font-bold uppercase"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <nav className="brutal-border brutal-shadow absolute left-0 right-0 top-16 z-40 border-t-0 bg-accent-yellow p-4">
          <div className="flex flex-col gap-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="brutal-border bg-white px-4 py-3 text-sm font-bold uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className="brutal-btn brutal-btn-primary mt-2 py-3 text-sm"
            >
              Sign In
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
