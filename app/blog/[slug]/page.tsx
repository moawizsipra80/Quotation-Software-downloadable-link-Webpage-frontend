"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/ui/FadeIn";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  created_at: string;
}

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = use(params);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<boolean>(false);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`http://localhost:8000/api/v1/blog/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
        } else {
          setErrorMsg(true);
        }
      } catch (err) {
        console.error("Failed to fetch blog post:", err);
        setErrorMsg(true);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold animate-pulse">Loading article...</p>
      </div>
    );
  }

  if (errorMsg || !post) {
    return notFound();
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
          <span className="brutal-badge sky-blue">Technology</span>
          <h1 className="brutal-heading mt-6 text-4xl sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm font-bold uppercase tracking-wider opacity-60">
            {new Date(post.created_at).toLocaleDateString()}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="brutal-card brutal-shadow-lg mt-10 p-8">
            <p className="text-lg font-medium leading-8 whitespace-pre-wrap">{post.content}</p>
          </div>
        </FadeIn>
      </article>
    </main>
  );
}
