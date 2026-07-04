import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-center px-6 py-24">
        <div className="brutal-card brutal-shadow-lg w-full max-w-md p-8">
          <span className="brutal-section-label mb-4">Sign In</span>

          <h1 className="brutal-heading text-3xl">Welcome back to ODM</h1>

          <p className="mt-3 font-medium leading-7">
            Sign in to manage your account, subscriptions, and product access.
          </p>

          <button
            type="button"
            className="brutal-btn brutal-btn-secondary mt-8 w-full py-3 text-sm"
          >
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-4">
            <div className="brutal-divider flex-1" />
            <span className="text-sm font-bold uppercase">or</span>
            <div className="brutal-divider flex-1" />
          </div>

          <form className="space-y-5">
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
              <label htmlFor="password" className="brutal-label">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                className="brutal-input mt-2"
              />
            </div>

            <button
              type="submit"
              className="brutal-btn brutal-btn-primary w-full py-3 text-sm"
            >
              Sign In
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
