import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { products } from "@/lib/data/products";

export default function ProductsPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn>
          <SectionHeading
            label="Our Products"
            title="Subscription-based software built for real business needs."
            description="ODM Software Solutions builds reliable software products that help companies improve operations, save time, and manage work more professionally."
          />
        </FadeIn>

        <div className="mt-14 grid gap-8">
          {products.map((product, i) => (
            <FadeIn key={product.slug} delay={i * 0.1}>
              <div className="brutal-card brutal-shadow-lg grid gap-8 lg:grid-cols-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative flex h-64 items-center justify-center bg-zinc-950 rounded-xl border border-zinc-200 lg:h-auto overflow-hidden min-h-[300px]"
                >
                  <Image
                    src="/qit-logo.png"
                    alt={`${product.name} Product Image`}
                    fill
                    className="object-contain p-8"
                  />
                </Link>

                <div className="p-8">
                  <h2 className="brutal-heading text-3xl">{product.name}</h2>
                  <p className="mt-4 leading-7 font-medium">
                    {product.description}
                  </p>

                  <h3 className="brutal-badge bg-accent-mint mt-8">Features</h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 font-bold text-zinc-900">
                        <span className="text-primary">✓</span> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="brutal-card mt-8 bg-accent-yellow/30 p-6">
                    <h3 className="brutal-heading text-xl">
                      {product.pricing.plan} Plan
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="brutal-heading text-4xl text-primary">
                        {product.pricing.price}
                      </span>
                      <span className="font-bold uppercase">
                        / {product.pricing.period}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-1">
                      {product.pricing.features.map((f) => (
                        <li key={f} className="text-sm font-bold">
                          • {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="brutal-btn brutal-btn-primary mt-8 px-8 py-3 text-sm"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
