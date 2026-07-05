"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { api } from "../../../lib/api";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  author_id: string;
  published_at?: string;
  created_at: string;
}

export default function BlogAdminPortal() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form / Modal States
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Form Fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    async function checkAuthAndFetch() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/signin");
          return;
        }
        await fetchPosts();
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to load blogs. Ensure you are logged in as an administrator.");
        setLoading(false);
      }
    }
    checkAuthAndFetch();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await api.get("/blog");
      setPosts(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Access denied. Admin role required to manage blogs.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const newPost = await api.post("/blog", { title, slug, content });
      setPosts([newPost, ...posts]);
      setIsCreateOpen(false);
      resetForm();
    } catch (err: any) {
      alert(err.message || "Failed to create post");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setSlug(post.slug);
    setContent(post.content);
  };

  const handleUpdatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    setFormLoading(true);
    try {
      const updated = await api.put(`/blog/${editingPost.id}`, { title, slug, content });
      setPosts(posts.map(p => p.id === editingPost.id ? updated : p));
      setEditingPost(null);
      resetForm();
    } catch (err: any) {
      alert(err.message || "Failed to update post");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeletePost = async (id: number) => {
    if (!confirm("Are you sure you want to delete this blog post?")) {
      return;
    }

    try {
      await api.delete(`/blog/${id}`);
      setPosts(posts.filter(p => p.id !== id));
    } catch (err: any) {
      alert(err.message || "Failed to delete post");
    }
  };

  const resetForm = () => {
    setTitle("");
    setSlug("");
    setContent("");
  };

  const generateSlug = () => {
    const formatted = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setSlug(formatted);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold animate-pulse">Loading blog directory...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen text-foreground px-6 py-24 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8 border-b border-border pb-6">
          <div>
            <span className="brutal-section-label mb-2">Publishing</span>
            <h1 className="brutal-heading text-4xl">Blog Manager</h1>
            <p className="text-muted-foreground mt-2">Write, publish, edit, and delete official articles.</p>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => router.push("/admin")}
              className="brutal-btn brutal-btn-secondary px-5 py-2.5 text-sm"
            >
              Back to Admin Panel
            </button>
            <button
              onClick={() => {
                resetForm();
                setIsCreateOpen(true);
              }}
              className="brutal-btn brutal-btn-primary px-5 py-2.5 text-sm"
            >
              Write New Post
            </button>
          </div>
        </div>

        {errorMsg ? (
          <div className="brutal-card p-8 text-center max-w-2xl mx-auto my-12">
            <h2 className="brutal-heading text-2xl text-red-500 mb-4">Access Restricted</h2>
            <p className="mb-6 font-medium">{errorMsg}</p>
            <button onClick={() => router.push("/")} className="brutal-btn brutal-btn-primary px-6 py-3">
              Return Home
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.length === 0 ? (
              <div className="brutal-card p-12 text-center">
                <p className="text-muted-foreground font-medium">No blog posts found. Write one to get started!</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <div key={post.id} className="brutal-card p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-muted-foreground font-mono">
                        /{post.slug}
                      </span>
                      <h3 className="brutal-heading text-xl leading-tight">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {post.content}
                      </p>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-border">
                      <button
                        onClick={() => handleEditPost(post)}
                        className="brutal-btn brutal-btn-secondary px-3 py-1.5 text-xs flex-1"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="brutal-btn brutal-btn-accent hover:bg-red-500/10 hover:text-red-500 hover:border-red-500 px-3 py-1.5 text-xs flex-1"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {(isCreateOpen || editingPost) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="brutal-card w-full max-w-2xl bg-background p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            <h2 className="brutal-heading text-2xl">
              {editingPost ? "Edit Blog Post" : "Create Blog Post"}
            </h2>

            <form
              onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
              className="space-y-4"
            >
              <div>
                <label className="brutal-label">Article Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={generateSlug}
                  placeholder="Enter a title"
                  className="brutal-input mt-2"
                />
              </div>

              <div>
                <label className="brutal-label">URL Slug</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="enter-url-slug"
                  className="brutal-input mt-2 font-mono"
                />
              </div>

              <div>
                <label className="brutal-label">Body Content</label>
                <textarea
                  required
                  rows={8}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write post content here (markdown or plain text)..."
                  className="brutal-input mt-2 font-sans"
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-border">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="brutal-btn brutal-btn-primary flex-1 py-3 text-sm disabled:opacity-50"
                >
                  {formLoading ? "Saving..." : "Publish Post"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingPost(null);
                    resetForm();
                  }}
                  className="brutal-btn brutal-btn-secondary flex-1 py-3 text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
