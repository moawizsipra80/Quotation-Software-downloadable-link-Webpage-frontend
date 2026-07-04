import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { testimonials } from "@/lib/data/company";

export default function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeading
            label="Testimonials"
            title="What our clients say"
            description="Real feedback from businesses we've helped grow with software and AI."
            centered
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.author} delay={i * 0.1}>
              <div className="brutal-card brutal-card-hover flex h-full flex-col p-8">
                <div
                  className={`brutal-border brutal-shadow-sm ${t.color} mb-5 inline-block px-3 py-1 text-2xl`}
                >
                  &ldquo;
                </div>

                <p className="flex-1 leading-7 font-medium italic">
                  {t.quote}
                </p>

                <div className="brutal-divider mt-6" />

                <div className="mt-4">
                  <p className="font-bold">{t.author}</p>
                  <p className="text-sm font-medium uppercase tracking-wider opacity-70">
                    {t.role}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
