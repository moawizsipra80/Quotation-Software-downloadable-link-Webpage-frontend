import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import {
  story,
  mission,
  vision,
  values,
  whyOdm,
} from "@/lib/data/company";

const coreSections = [story, mission, vision];

export default function AboutPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn>
          <SectionHeading
            label="About ODM"
            title="Building reliable software solutions for modern businesses."
            description="ODM Software Solutions helps businesses grow through professional web development, mobile app development, AI automation, AI integrations, and subscription-based software products."
          />
        </FadeIn>

        {/* Story, Mission, Vision */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {coreSections.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="brutal-card brutal-card-hover p-8">
                <div
                  className={`brutal-border brutal-shadow-sm ${item.color} mb-5 inline-flex h-14 w-14 items-center justify-center text-2xl`}
                >
                  {item.emoji}
                </div>
                <h2 className="brutal-heading text-2xl">{item.title}</h2>
                <p className="mt-4 leading-7 font-medium">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y-[3px] border-brutal-border bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading
              label="Our Values"
              title="What drives everything we build"
            />
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div className="brutal-card brutal-card-hover p-6">
                  <div
                    className={`brutal-border brutal-shadow-sm ${item.color} mb-4 inline-flex h-12 w-12 items-center justify-center text-xl`}
                  >
                    {item.emoji}
                  </div>
                  <h3 className="brutal-heading text-lg">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 font-medium">
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why ODM */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="brutal-card brutal-shadow-lg bg-primary p-10 text-white">
              <h2 className="brutal-heading text-3xl">Why ODM?</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {whyOdm.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 font-bold">
                    <span className="brutal-border bg-accent-yellow px-2 py-0.5 text-foreground">
                      ✓
                    </span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
