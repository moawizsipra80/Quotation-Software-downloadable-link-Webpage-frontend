"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

export default function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center">
      <FadeIn>
        <span className="brutal-section-label mb-6">
          ODM Software Solutions
        </span>
      </FadeIn>

      <FadeIn delay={0.1}>
        <h1 className="brutal-heading max-w-4xl text-5xl sm:text-7xl tracking-tight">
          Modern Software Solutions for{" "}
          <span className="inline-block bg-primary text-white rounded-xl px-4 py-1 shadow-sm font-semibold">
            Growing Businesses
          </span>
        </h1>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="mt-8 max-w-2xl text-lg font-medium leading-8">
          We build professional websites, mobile apps, AI integrations, and
          subscription-based software products that help businesses work faster
          and grow smarter.
        </p>
      </FadeIn>

      <FadeIn delay={0.3}>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/products"
            className="brutal-btn brutal-btn-primary px-8 py-3.5 text-sm"
          >
            Explore Products
          </Link>
          <Link
            href="/contact"
            className="brutal-btn brutal-btn-secondary px-8 py-3.5 text-sm"
          >
            Contact Us
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
