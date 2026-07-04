import Link from "next/link";

export default function SignUpPage() {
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
              <label htmlFor="name" className="brutal-label">
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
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
                placeholder="Create a password"
                className="brutal-input mt-2"
              />
            </div>

            <button
              type="submit"
              className="brutal-btn brutal-btn-primary w-full py-3 text-sm"
            >
              Create Account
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
