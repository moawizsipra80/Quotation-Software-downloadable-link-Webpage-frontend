import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { blogPosts } from "@/lib/data/blog";

export default function BlogPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn>
          <SectionHeading
            label="Blog"
            title="Insights about software, AI, automation & business growth."
            description="Read professional articles from ODM Software Solutions about modern technology, business automation, software products, and digital growth."
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="brutal-card brutal-card-hover block h-full p-8"
              >
                <span className={`brutal-badge ${post.color}`}>
                  {post.category}
                </span>
                <h2 className="brutal-heading mt-5 text-2xl">{post.title}</h2>
                <p className="mt-2 text-sm font-bold uppercase tracking-wider opacity-60">
                  {post.date}
                </p>
                <p className="mt-4 leading-7 font-medium">{post.excerpt}</p>
                <span className="brutal-link mt-6 inline-block text-sm">
                  Read more →
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
