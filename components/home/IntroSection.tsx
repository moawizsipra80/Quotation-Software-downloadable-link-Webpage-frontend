import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { companyIntro } from "@/lib/data/company";

export default function IntroSection() {
  return (
    <section className="border-y border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeading
            label="Who We Are"
            title={companyIntro.title}
            description={companyIntro.description}
          />
        </FadeIn>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {companyIntro.stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="brutal-card brutal-card-hover p-6 text-center">
                <p className="brutal-heading text-4xl text-primary">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-bold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
