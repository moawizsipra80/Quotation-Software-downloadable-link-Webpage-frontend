"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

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

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (error) {
        throw error;
      }

      setSuccessMsg("Registration successful! Check your email for a confirmation link or sign in.");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err: any) {
      console.error("Detailed sign-up error:", err);
      setErrorMsg(err.message || JSON.stringify(err) || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message || "Could not start Google Sign Up");
    }
  };

  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-center px-6 py-24">
        <div className="brutal-card brutal-shadow-lg w-full max-w-md p-8">
          <span className="brutal-section-label mb-4">Sign Up</span>

          <h1 className="brutal-heading text-3xl">Create your ODM account</h1>

          <p className="mt-3 font-medium leading-7">
            Create an account to manage subscriptions, product access, and
            future software downloads.
          </p>

          {errorMsg && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500 text-red-500 rounded text-sm font-semibold">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="mt-4 p-3 bg-green-500/10 border border-green-500 text-green-500 rounded text-sm font-semibold">
              {successMsg}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="brutal-btn brutal-btn-secondary mt-8 w-full py-3 text-sm"
          >
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-4">
            <div className="brutal-divider flex-1" />
            <span className="text-sm font-bold uppercase">or</span>
            <div className="brutal-divider flex-1" />
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label htmlFor="name" className="brutal-label">
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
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
                placeholder="Create a password"
                className="brutal-input mt-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="brutal-btn brutal-btn-primary w-full py-3 text-sm disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium">
            Already have an account?{" "}
            <Link href="/signin" className="brutal-link">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
