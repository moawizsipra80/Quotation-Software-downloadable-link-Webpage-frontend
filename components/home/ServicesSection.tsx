import Link from "next/link";
import { Bot, Brain, Code, Smartphone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { services } from "@/lib/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "ai-automation": Bot,
  "ai-integration": Brain,
  "web-development": Code,
  "mobile-apps": Smartphone,
};

export default function ServicesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeading
            label="Our Services"
            title="Everything you need to grow digitally"
            description="From AI automation to mobile apps — we cover the full stack of modern business technology."
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.slug];
            return (
              <FadeIn key={service.slug} delay={i * 0.08}>
                <div className="brutal-card brutal-card-hover h-full p-8">
                  <div
                    className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 border border-zinc-200/80 shadow-sm"
                  >
                    {Icon ? (
                      <Icon className="h-6 w-6 text-zinc-700" />
                    ) : (
                      <span className="text-xl">{service.emoji}</span>
                    )}
                  </div>

                  <h3 className="brutal-heading text-xl">{service.title}</h3>
                  <p className="mt-3 leading-7 font-medium text-zinc-600">{service.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="brutal-btn brutal-btn-secondary px-8 py-3 text-sm"
            >
              View All Services →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
