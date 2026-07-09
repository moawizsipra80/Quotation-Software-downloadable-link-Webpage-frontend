import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { products } from "@/lib/data/products";

export default function ProductsSection() {
  const featured = products[0];

  return (
    <section className="border-y-[3px] border-brutal-border bg-accent-yellow/20 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeading
            label="Featured Product"
            title="Software built for real business workflows"
            description="Subscription-based products designed to solve everyday business problems."
          />
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="brutal-card brutal-shadow-lg mt-14 grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="relative flex h-64 items-center justify-center lg:h-80 overflow-hidden bg-zinc-950 rounded-xl border border-zinc-200">
              <Image
                src="/qit-logo.png"
                alt="ODM QIT Product Image"
                fill
                className="object-contain p-6"
              />
            </div>

            <div className="p-8 lg:p-10">
              <span className="brutal-badge bg-primary text-white">
                Monthly Subscription
              </span>

              <h3 className="brutal-heading mt-4 text-3xl">{featured.name}</h3>
              <p className="mt-4 leading-7 font-medium">
                {featured.description}
              </p>

              <ul className="mt-6 space-y-2">
                {featured.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 font-bold text-zinc-900">
                    <span className="text-primary">✓</span> {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="brutal-heading text-4xl text-primary">
                  {featured.pricing.price}
                </span>
                <span className="font-bold uppercase">
                  / {featured.pricing.period}
                </span>
              </div>

              <Link
                href={`/products/${featured.slug}`}
                className="brutal-btn brutal-btn-primary mt-8 px-8 py-3 text-sm"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
