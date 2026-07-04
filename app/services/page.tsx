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

export default function ServicesPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn>
          <SectionHeading
            label="Our Services"
            title="Professional software & AI services for growing businesses."
            description="ODM Software Solutions provides modern digital services that help companies improve operations, build better products, and grow online."
          />
        </FadeIn>

        <div className="mt-16 space-y-12">
          {services.map((service, i) => {
            const Icon = iconMap[service.slug];
            return (
              <FadeIn key={service.slug} delay={i * 0.05}>
                <article
                  id={service.slug}
                  className="brutal-card brutal-shadow-lg overflow-hidden"
                >
                  <div
                    className="border-b border-zinc-200 bg-zinc-50 px-8 py-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-zinc-200 shadow-sm text-zinc-700">
                        {Icon ? (
                          <Icon className="h-5 w-5" />
                        ) : (
                          <span className="text-xl">{service.emoji}</span>
                        )}
                      </div>
                      <h2 className="brutal-heading text-2xl sm:text-3xl text-zinc-900">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                <div className="grid gap-8 p-8 lg:grid-cols-2">
                  <div>
                    <p className="text-lg font-medium leading-8">
                      {service.description}
                    </p>

                    <h3 className="brutal-badge bg-accent-yellow mt-8">
                      Benefits
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {service.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 font-bold"
                        >
                          <span className="text-primary">→</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="brutal-badge bg-accent-mint">Our Process</h3>
                    <ol className="mt-4 space-y-3">
                      {service.process.map((step, idx) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="brutal-border brutal-shadow-sm bg-primary flex h-8 w-8 shrink-0 items-center justify-center text-sm font-bold text-white">
                            {idx + 1}
                          </span>
                          <span className="pt-1 font-bold">{step}</span>
                        </li>
                      ))}
                    </ol>

                    <h3 className="brutal-badge bg-accent-pink mt-8">
                      Technologies
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="brutal-border bg-white px-3 py-1 text-sm font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ); })}
        </div>
      </section>
    </main>
  );
}
