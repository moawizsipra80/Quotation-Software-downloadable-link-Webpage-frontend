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
  meta_title?: string;
  meta_description?: string;
  seo_keywords?: string;
  tags?: string;
  categories?: string;
  featured_image?: string;
  excerpt?: string;
  status: string;
}

interface UserInfo {
  id: string;
  email: string;
  role: string;
}

export default function BlogAdminPortal() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form / Modal States
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Form Fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [seoKeywords, setSeoKeywords] = useState("");
  const [tags, setTags] = useState("");
  const [categories, setCategories] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [status, setStatus] = useState("published");
  const [authorId, setAuthorId] = useState("");

  useEffect(() => {
    async function checkAuthAndFetch() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/signin");
          return;
        }
        // Verify admin role by requesting an admin-only endpoint
        const usersList = await api.get("/admin/users");
        setUsers(usersList);
        await fetchPosts();
      } catch (err: any) {
        setErrorMsg(err.message || "Access denied. Admin role required to manage blogs.");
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
      const payload = {
        title,
        slug,
        content,
        meta_title: metaTitle || null,
        meta_description: metaDescription || null,
        seo_keywords: seoKeywords || null,
        tags: tags || null,
        categories: categories || null,
        featured_image: featuredImage || null,
        excerpt: excerpt || null,
        status,
        published_at: publishDate ? new Date(publishDate).toISOString() : null
      };
      const newPost = await api.post("/blog", payload);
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
    setMetaTitle(post.meta_title || "");
    setMetaDescription(post.meta_description || "");
    setSeoKeywords(post.seo_keywords || "");
    setTags(post.tags || "");
    setCategories(post.categories || "");
    setFeaturedImage(post.featured_image || "");
    setExcerpt(post.excerpt || "");
    setPublishDate(post.published_at ? new Date(post.published_at).toISOString().slice(0, 16) : "");
    setStatus(post.status || "published");
    setAuthorId(post.author_id);
  };

  const handleUpdatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    setFormLoading(true);
    try {
      const payload = {
        title,
        slug,
        content,
        meta_title: metaTitle || null,
        meta_description: metaDescription || null,
        seo_keywords: seoKeywords || null,
        tags: tags || null,
        categories: categories || null,
        featured_image: featuredImage || null,
        excerpt: excerpt || null,
        status,
        published_at: publishDate ? new Date(publishDate).toISOString() : null
      };
      const updated = await api.put(`/blog/${editingPost.id}`, payload);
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
    setMetaTitle("");
    setMetaDescription("");
    setSeoKeywords("");
    setTags("");
    setCategories("");
    setFeaturedImage("");
    setExcerpt("");
    setPublishDate("");
    setStatus("published");
    setAuthorId("");
  };

  const generateSlug = () => {
    const formatted = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setSlug(formatted);
  };

  const insertFormatting = (type: string) => {
    const textarea = document.getElementById("bodyContentTextarea") as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);

    let replacement = "";
    switch (type) {
      case "bold":
        replacement = `**${selectedText || "bold text"}**`;
        break;
      case "italic":
        replacement = `*${selectedText || "italic text"}*`;
        break;
      case "underline":
        replacement = `<u>${selectedText || "underlined text"}</u>`;
        break;
      case "h1":
        replacement = `\n# ${selectedText || "Heading 1"}\n`;
        break;
      case "h2":
        replacement = `\n## ${selectedText || "Heading 2"}\n`;
        break;
      case "h3":
        replacement = `\n### ${selectedText || "Heading 3"}\n`;
        break;
      case "bullet":
        replacement = `\n- ${selectedText || "List item"}\n`;
        break;
      case "number":
        replacement = `\n1. ${selectedText || "List item"}\n`;
        break;
      case "quote":
        replacement = `\n> ${selectedText || "Quote"}\n`;
        break;
      case "code":
        replacement = `\n\`\`\`\n${selectedText || "code block"}\n\`\`\`\n`;
        break;
      case "link":
        const url = prompt("Enter hyperlink URL:", "https://");
        if (url === null) return;
        replacement = `[${selectedText || "link text"}](${url})`;
        break;
      case "image":
        const imgUrl = prompt("Enter image URL:", "https://");
        if (imgUrl === null) return;
        replacement = `![${selectedText || "image description"}](${imgUrl})`;
        break;
      case "table":
        replacement = `\n| Header 1 | Header 2 |\n| -------- | -------- |\n| Cell 1   | Cell 2   |\n`;
        break;
      case "align-left":
        replacement = `\n<div align="left">\n${selectedText || "align left text"}\n</div>\n`;
        break;
      case "align-center":
        replacement = `\n<div align="center">\n${selectedText || "align center text"}\n</div>\n`;
        break;
      case "align-right":
        replacement = `\n<div align="right">\n${selectedText || "align right text"}\n</div>\n`;
        break;
      default:
        return;
    }

    const newValue = text.substring(0, start) + replacement + text.substring(end);
    setContent(newValue);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + replacement.length, start + replacement.length);
    }, 10);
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
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-muted-foreground font-mono">
                          /{post.slug}
                        </span>
                        <span className={`inline-block px-2 py-0.5 text-xs font-bold rounded-full border ${
                          post.status === "published"
                            ? "bg-green-500/10 border-green-500 text-green-600"
                            : "bg-amber-500/10 border-amber-400 text-amber-600"
                        }`}>
                          {post.status}
                        </span>
                      </div>
                      <h3 className="brutal-heading text-xl leading-tight">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {post.excerpt || post.content}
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

      {/* Large Extended Blog Modal Editor */}
      {(isCreateOpen || editingPost) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="brutal-card w-full max-w-4xl bg-background p-6 space-y-6 max-h-[92vh] overflow-y-auto shadow-2xl border-2 border-zinc-300">
            <div className="flex justify-between items-center border-b border-border pb-4">
              <h2 className="brutal-heading text-2xl font-bold">
                {editingPost ? "Edit SEO Blog Post" : "Write Professional Blog Post"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsCreateOpen(false);
                  setEditingPost(null);
                  resetForm();
                }}
                className="text-muted-foreground hover:text-foreground text-2xl font-bold p-1"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
              className="space-y-6"
            >
              {/* Row 1: Title & Slug */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="brutal-label">Article Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onBlur={generateSlug}
                    placeholder="e.g. 10 Tips for Software Development"
                    className="brutal-input mt-2"
                  />
                </div>

                <div>
                  <label className="brutal-label">URL Slug (Auto-generated)</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="e.g. 10-tips-for-software-development"
                    className="brutal-input mt-2 font-mono"
                  />
                </div>
              </div>

              {/* Rich Text Editor Body Content */}
              <div>
                <label className="brutal-label">Body Content (Markdown & HTML supported)</label>
                
                {/* Rich Text Editor Toolbar */}
                <div className="flex flex-wrap gap-1 bg-zinc-100 border border-border border-b-0 rounded-t-lg p-2">
                  <button type="button" onClick={() => insertFormatting("h1")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">H1</button>
                  <button type="button" onClick={() => insertFormatting("h2")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">H2</button>
                  <button type="button" onClick={() => insertFormatting("h3")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">H3</button>
                  <div className="w-[1px] bg-zinc-300 my-1 mx-1" />
                  <button type="button" onClick={() => insertFormatting("bold")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200"><b>B</b></button>
                  <button type="button" onClick={() => insertFormatting("italic")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200"><i>I</i></button>
                  <button type="button" onClick={() => insertFormatting("underline")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200"><u>U</u></button>
                  <div className="w-[1px] bg-zinc-300 my-1 mx-1" />
                  <button type="button" onClick={() => insertFormatting("bullet")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">• Bullet</button>
                  <button type="button" onClick={() => insertFormatting("number")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">1. Num</button>
                  <button type="button" onClick={() => insertFormatting("quote")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">&ldquo; Quote</button>
                  <button type="button" onClick={() => insertFormatting("code")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">Code</button>
                  <button type="button" onClick={() => insertFormatting("table")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">Table</button>
                  <div className="w-[1px] bg-zinc-300 my-1 mx-1" />
                  <button type="button" onClick={() => insertFormatting("link")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">Link</button>
                  <button type="button" onClick={() => insertFormatting("image")} className="px-2.5 py-1 text-xs font-bold border border-zinc-300 bg-white rounded hover:bg-zinc-200">Image</button>
                  <div className="w-[1px] bg-zinc-300 my-1 mx-1" />
                  <button type="button" onClick={() => insertFormatting("align-left")} className="px-2 py-1 text-xs border border-zinc-300 bg-white rounded hover:bg-zinc-200">Left</button>
                  <button type="button" onClick={() => insertFormatting("align-center")} className="px-2 py-1 text-xs border border-zinc-300 bg-white rounded hover:bg-zinc-200">Center</button>
                  <button type="button" onClick={() => insertFormatting("align-right")} className="px-2 py-1 text-xs border border-zinc-300 bg-white rounded hover:bg-zinc-200">Right</button>
                </div>
                
                <textarea
                  id="bodyContentTextarea"
                  required
                  rows={14}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your long-form professional post..."
                  className="brutal-input rounded-t-none border-t-0 font-sans min-h-[300px] overflow-y-auto block w-full resize-y"
                />
              </div>

              {/* Excerpt */}
              <div>
                <label className="brutal-label">Excerpt / Short Description (Shows in article listings)</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Brief summary of the article..."
                  className="brutal-input mt-2"
                />
              </div>

              {/* Row 2: Featured Image & Status */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="brutal-label">Featured Image URL</label>
                  <input
                    type="text"
                    value={featuredImage}
                    onChange={(e) => setFeaturedImage(e.target.value)}
                    placeholder="https://example.com/assets/banner.jpg"
                    className="brutal-input mt-2"
                  />
                </div>

                <div>
                  <label className="brutal-label">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="brutal-input mt-2 bg-white"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Author Selection & Publish Date */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="brutal-label">Author Selection</label>
                  <select
                    value={authorId}
                    onChange={(e) => setAuthorId(e.target.value)}
                    className="brutal-input mt-2 bg-white"
                  >
                    <option value="">Current Authenticated Admin (Default)</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.email} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="brutal-label">Publish Date Override</label>
                  <input
                    type="datetime-local"
                    value={publishDate}
                    onChange={(e) => setPublishDate(e.target.value)}
                    className="brutal-input mt-2"
                  />
                </div>
              </div>

              {/* SEO Box */}
              <div className="border border-border p-4 rounded-xl bg-zinc-50/50 space-y-4">
                <span className="brutal-section-label">SEO Tools</span>
                <h3 className="font-semibold text-sm text-zinc-700">Google Search Engine Optimization Metadata</h3>
                
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <label className="brutal-label">Meta Title</label>
                    <input
                      type="text"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder="Title tag on Google Search"
                      className="brutal-input mt-1 bg-white"
                    />
                  </div>
                  <div>
                    <label className="brutal-label">SEO Keywords</label>
                    <input
                      type="text"
                      value={seoKeywords}
                      onChange={(e) => setSeoKeywords(e.target.value)}
                      placeholder="e.g. software, saas, coding"
                      className="brutal-input mt-1 bg-white"
                    />
                  </div>
                  <div>
                    <label className="brutal-label">URL Tags / Categories</label>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="Tags (comma separated)"
                        className="brutal-input bg-white px-2 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={categories}
                        onChange={(e) => setCategories(e.target.value)}
                        placeholder="Categories (comma separated)"
                        className="brutal-input bg-white px-2 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="brutal-label">Meta Description (150-160 characters recommended)</label>
                  <textarea
                    rows={2}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder="Short meta description description that will display in Google Search Results page snippet..."
                    className="brutal-input mt-1 bg-white"
                  />
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-4 pt-4 border-t border-border">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="brutal-btn brutal-btn-primary flex-1 py-3 text-sm disabled:opacity-50 font-bold"
                >
                  {formLoading ? "Saving Article..." : editingPost ? "Update Post" : "Publish Post"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingPost(null);
                    resetForm();
                  }}
                  className="brutal-btn brutal-btn-secondary flex-1 py-3 text-sm font-semibold"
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
