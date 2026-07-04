import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/ui/FadeIn";
import { blogPosts } from "@/lib/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen text-foreground">
      <article className="mx-auto max-w-4xl px-6 py-24">
        <FadeIn>
          <Link
            href="/blog"
            className="brutal-link mb-8 inline-block text-sm font-bold uppercase tracking-wider"
          >
            ← Back to Blog
          </Link>
        </FadeIn>

        <FadeIn delay={0.1}>
          <span className={`brutal-badge ${post.color}`}>{post.category}</span>
          <h1 className="brutal-heading mt-6 text-4xl sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm font-bold uppercase tracking-wider opacity-60">
            {post.date}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="brutal-card brutal-shadow-lg mt-10 p-8">
            <p className="text-lg font-medium leading-8">{post.content}</p>
          </div>
        </FadeIn>
      </article>
    </main>
  );
}
