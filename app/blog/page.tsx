"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { blogPosts as fallbackPosts } from "@/lib/data/blog";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  created_at: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("http://localhost:8000/api/v1/blog");
        if (res.ok) {
          const data = await res.json();
          setPosts(data);
        }
      } catch (err) {
        console.error("Failed to fetch blog posts from backend:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  // If backend returned no posts or was offline, we display the fallback static posts
  const displayedPosts = posts.length > 0 ? posts : [];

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

        {loading ? (
          <div className="mt-14 text-center">
            <p className="font-semibold text-lg animate-pulse">Loading latest articles...</p>
          </div>
        ) : displayedPosts.length === 0 ? (
          <div className="mt-14 text-center">
            <p className="text-muted-foreground">No posts published yet.</p>
          </div>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedPosts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="brutal-card brutal-card-hover block h-full p-8"
                >
                  <span className="brutal-badge sky-blue">
                    Technology
                  </span>
                  <h2 className="brutal-heading mt-5 text-2xl">{post.title}</h2>
                  <p className="mt-2 text-sm font-bold uppercase tracking-wider opacity-60">
                    {new Date(post.created_at).toLocaleDateString()}
                  </p>
                  <p className="mt-4 leading-7 font-medium line-clamp-4">
                    {post.content}
                  </p>
                  <span className="brutal-link mt-6 inline-block text-sm">
                    Read more →
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
