import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { contactInfo, socialLinks } from "@/lib/data/contact";

export default function ContactPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn>
          <SectionHeading
            label="Contact Us"
            title="Let's discuss how ODM can help your business grow."
            description="Have a project, product idea, or software requirement? Send us a message and our team will get back to you."
          />
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <form className="brutal-card brutal-shadow-lg p-8">
              <div className="grid gap-6">
                <div>
                  <label htmlFor="name" className="brutal-label">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    className="brutal-input mt-2"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="brutal-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="brutal-input mt-2"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="brutal-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us about your project"
                    className="brutal-input mt-2 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="brutal-btn brutal-btn-primary px-6 py-3 text-sm"
                >
                  Send Message →
                </button>
              </div>
            </form>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.15}>
              <div className="brutal-card bg-accent-yellow/40 p-8">
                <h2 className="brutal-heading text-2xl">Contact Details</h2>
                <div className="mt-6 space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-zinc-100 p-2 text-zinc-600">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615m19.5 0v3c0 .21-.03.412-.087.602" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Email Address</p>
                      <p className="mt-1 font-semibold text-zinc-900">{contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-zinc-100 p-2 text-zinc-600">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.122-4.1-6.924-6.924l1.293-.97a1.125 1.125 0 00.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Phone Number</p>
                      <p className="mt-1 font-semibold text-zinc-900">{contactInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-zinc-100 p-2 text-zinc-600">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Business Hours</p>
                      <p className="mt-1 font-semibold text-zinc-900">{contactInfo.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="brutal-border brutal-shadow flex h-64 items-center justify-center bg-accent-mint/40 font-bold uppercase tracking-wider">
                Google Map Placeholder
              </div>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div className="brutal-card p-8">
                <h2 className="brutal-heading text-2xl">Social Media</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="brutal-btn brutal-btn-secondary px-4 py-2 text-xs"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  );
}
