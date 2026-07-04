import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { products } from "@/lib/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const screenshots = [
    "Dashboard View",
    "Quotation Editor",
    "Customer Records",
  ];

  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div className="flex flex-col">
              <span className="brutal-section-label mb-6">
                {product.name}
              </span>
              <h1 className="brutal-heading text-4xl sm:text-5xl">
                Professional quotation software for modern businesses.
              </h1>
              <p className="mt-6 leading-7 text-zinc-600 font-medium">
                {product.longDescription}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://github.com/moawizsipra80/AI_Powered_Quotation_Software_Releases/releases/download/v6.4.3/QuotationGenerator_Setup_v5.2.exe"
                  className="brutal-btn brutal-btn-primary px-6 py-3 text-center text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ⬇ Windows (x64)
                </a>
                <a
                  href="https://github.com/moawizsipra80/AI_Powered_Quotation_Software_Releases/releases/download/v6.4.3/QuotationGenerator-macOS.zip"
                  className="brutal-btn brutal-btn-secondary px-6 py-3 text-center text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ⬇ Mac{" "}
                  <span className="brutal-badge ml-1 bg-accent-pink text-xs">
                    Beta
                  </span>
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative flex h-80 items-center justify-center overflow-hidden bg-zinc-950 rounded-xl border border-zinc-200 shadow-md">
              <Image
                src="/qit-logo.png"
                alt="ODM QIT Main Image"
                fill
                className="object-contain p-8"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y-[3px] border-brutal-border bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading
              label="Screenshots"
              title="See ODM QIT in action"
            />
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {screenshots.map((label, i) => (
              <FadeIn key={label} delay={i * 0.1}>
                <div
                  className={`brutal-card brutal-card-hover flex h-48 items-center justify-center font-bold uppercase tracking-wider ${i === 0 ? "bg-accent-mint" : i === 1 ? "bg-accent-yellow" : "bg-accent-pink"}`}
                >
                  {label}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading label="Features" title="Everything you need" />
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {product.features.map((feature, i) => (
              <FadeIn key={feature} delay={i * 0.05}>
                <div className="brutal-card brutal-card-hover flex items-start gap-4 p-6">
                  <span className="brutal-border brutal-shadow-sm bg-primary flex h-10 w-10 shrink-0 items-center justify-center font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="font-bold">{feature}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y-[3px] border-brutal-border bg-accent-yellow/20 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading
              label="Pricing"
              title="Simple monthly subscription"
              description="No hidden fees. Cancel anytime. Automatic monthly renewal keeps your access active."
              centered
            />
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="brutal-card brutal-shadow-lg mx-auto mt-12 max-w-lg p-10 text-center">
              <span className="brutal-badge bg-primary text-white">
                {product.pricing.plan}
              </span>
              <div className="mt-6 flex items-baseline justify-center gap-2">
                <span className="brutal-heading text-5xl text-primary">
                  {product.pricing.price}
                </span>
                <span className="font-bold uppercase">
                  / {product.pricing.period}
                </span>
              </div>
              <ul className="mt-8 space-y-3 text-left">
                {product.pricing.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-bold">
                    <span className="text-primary">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="brutal-btn brutal-btn-primary mt-10 w-full py-3.5 text-sm"
              >
                Subscribe Now →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <div className="brutal-card p-8">
                <h2 className="brutal-heading text-2xl">
                  📦 Installation Guide
                </h2>
                <ol className="mt-6 space-y-3">
                  {[
                    "Download the correct installer for your OS (Windows or Mac Beta).",
                    "Run the installer and follow the on-screen setup steps.",
                    "Sign in with your ODM account to activate your subscription.",
                    "Start creating quotations immediately.",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="brutal-border bg-accent-yellow px-2 py-0.5 text-sm font-bold">
                        {i + 1}
                      </span>
                      <span className="font-medium">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="brutal-card p-8">
                <h2 className="brutal-heading text-2xl">📋 User Guide</h2>
                <ol className="mt-6 space-y-3">
                  {[
                    "Open ODM QIT and sign in with your account.",
                    "Create a new quotation or open an existing one.",
                    "Add customer details, line items, and pricing.",
                    "Save, export, or share your quotation.",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="brutal-border bg-accent-mint px-2 py-0.5 text-sm font-bold">
                        {i + 1}
                      </span>
                      <span className="font-medium">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="border-t-[3px] border-brutal-border bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading label="FAQ" title="Common questions" />
          </FadeIn>
          <div className="mt-10 space-y-4">
            {product.faqs.map((faq, i) => (
              <FadeIn key={faq.question} delay={i * 0.05}>
                <div className="brutal-card p-6">
                  <h3 className="brutal-heading text-lg">{faq.question}</h3>
                  <p className="mt-3 leading-7 font-medium">{faq.answer}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
