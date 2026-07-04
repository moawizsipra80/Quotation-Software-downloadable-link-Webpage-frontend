import Link from "next/link";
import Image from "next/image";
import MobileNav from "./MobileNav";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-1.5 font-semibold tracking-tight transition hover:opacity-80"
        >
          <Image
            src="/odm-logo.jpg"
            alt="ODM Logo"
            width={40}
            height={40}
            className="rounded-lg object-contain"
          />
          <span>
            ODM <span className="text-zinc-600 font-medium">Software</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/signin"
            className="brutal-btn brutal-btn-primary hidden px-4 py-2 text-sm md:inline-flex"
          >
            Sign In
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
