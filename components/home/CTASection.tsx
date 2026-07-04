"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

export default function CTASection() {
  return (
    <section className="border-y-[3px] border-brutal-border bg-primary py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left">
        <FadeIn>
          <div>
            <h2 className="brutal-heading text-2xl text-white sm:text-3xl">
              Ready to build something bold?
            </h2>
            <p className="mt-2 font-medium text-white/80">
              Let&apos;s turn your idea into software that works. Get in touch
              today.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="brutal-btn brutal-btn-accent shrink-0 px-8 py-3.5 text-sm"
            >
              Get Started →
            </Link>
            <Link
              href="/products"
              className="brutal-btn brutal-btn-secondary shrink-0 px-8 py-3.5 text-sm"
            >
              View Products
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
