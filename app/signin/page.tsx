"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useState(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash || "";
      const search = window.location.search || "";
      const params = new URLSearchParams(hash.replace("#", "?") || search);
      const error = params.get("error_description") || params.get("error");
      if (error) {
        setErrorMsg(decodeURIComponent(error.replace(/\+/g, " ")));
      }
    }
  });

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      router.push("/");
      router.refresh();
    } catch (err: any) {
      console.error("Detailed sign-in error:", err);
      setErrorMsg(err.message || JSON.stringify(err) || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message || "Could not start Google Sign In");
    }
  };

  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-center px-6 py-24">
        <div className="brutal-card brutal-shadow-lg w-full max-w-md p-8">
          <span className="brutal-section-label mb-4">Sign In</span>

          <h1 className="brutal-heading text-3xl">Welcome back to ODM</h1>

          <p className="mt-3 font-medium leading-7">
            Sign in to manage your account, subscriptions, and product access.
          </p>

          {errorMsg && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500 text-red-500 rounded text-sm font-semibold">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="brutal-btn brutal-btn-secondary mt-8 w-full py-3 text-sm"
          >
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-4">
            <div className="brutal-divider flex-1" />
            <span className="text-sm font-bold uppercase">or</span>
            <div className="brutal-divider flex-1" />
          </div>

          <form onSubmit={handleSignIn} className="space-y-5">
            <div>
              <label htmlFor="email" className="brutal-label">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="brutal-input mt-2"
              />
            </div>

            <div>
              <label htmlFor="password" className="brutal-label">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="brutal-input mt-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="brutal-btn brutal-btn-primary w-full py-3 text-sm disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="brutal-link">
              Create one
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
