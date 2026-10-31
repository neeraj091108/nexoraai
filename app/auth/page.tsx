
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();

    if (mode === "signup") {
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanUsername)) {
        setError(
          "Username must be 3–20 characters and use only letters, numbers, or underscores."
        );
        return;
      }

      if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error: signupError } =
          await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: {
              data: {
                username: cleanUsername,
              },
            },
          });

        if (signupError) throw signupError;

        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage(
            "Your registration was submitted. Check your email for a verification link, then sign in."
          );
          setMode("signin");
          setPassword("");
          setConfirmPassword("");
        }
      } else {
        const { error: signinError } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

        if (signinError) throw signinError;

        router.replace("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function changeMode(nextMode: "signup" | "signin") {
    setMode(nextMode);
    setError("");
    setMessage("");
    setPassword("");
    setConfirmPassword("");
  }

  const inputClass =
    "w-full rounded-xl border border-[#D8DEE8] bg-[#F8FAFC] px-4 py-3.5 text-sm text-[#17263D] placeholder:text-[#98A2B3] outline-none transition duration-200 focus:border-[#8298B5] focus:bg-white focus:ring-4 focus:ring-[#8298B5]/15 disabled:opacity-60";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F7FA] px-5 py-12 text-[#2D3542]">

      {/* Decorative background */}
      <div className="nexora-orb pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D8DEE8] opacity-70 blur-3xl" />
      <div className="nexora-orb pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#E2E8F0] opacity-80 blur-3xl" />

      <div className="nexora-reveal relative z-10 w-full max-w-md">

        {/* Brand */}
        <Link
          href="/"
          className="inline-block text-3xl font-bold tracking-[-0.07em] text-[#17263D] transition hover:opacity-75"
        >
          NEXORA<span className="text-[#8298B5]">.</span>
        </Link>

        <div className="mt-8 rounded-[2rem] border border-[#D8DEE8] bg-white/95 p-7 shadow-[0_30px_90px_-40px_rgba(23,38,61,0.25)] backdrop-blur-xl sm:p-9">

          {/* Heading */}
          <div className="mb-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8DEE8] bg-[#F5F7FA] px-3 py-2 text-xs font-semibold tracking-wide text-[#526B8A]">
              <span className="nexora-status-dot h-2 w-2 rounded-full bg-[#8298B5]" />
              NEXORA AI STUDIO
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[#17263D]">
              {mode === "signup"
                ? "Create your account."
                : "Welcome back."}
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#667085]">
              {mode === "signup"
                ? "Join NEXORA and start building smarter with AI."
                : "Sign in to continue to your NEXORA workspace."}
            </p>
          </div>

          {/* Signup / Signin tabs */}
          <div className="grid grid-cols-2 rounded-xl border border-[#D8DEE8] bg-[#F5F7FA] p-1">
            <button
              type="button"
              onClick={() => changeMode("signup")}
              className={`nexora-button rounded-lg py-3 text-sm font-semibold transition ${
                mode === "signup"
                  ? "bg-[#17263D] text-white shadow-sm"
                  : "text-[#667085] hover:bg-white hover:text-[#17263D]"
              }`}
            >
              Sign Up
            </button>

            <button
              type="button"
              onClick={() => changeMode("signin")}
              className={`nexora-button rounded-lg py-3 text-sm font-semibold transition ${
                mode === "signin"
                  ? "bg-[#17263D] text-white shadow-sm"
                  : "text-[#667085] hover:bg-white hover:text-[#17263D]"
              }`}
            >
              Sign In
            </button>
          </div>

          {/* Authentication form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-semibold text-[#344054]"
                >
                  Username
                </label>

                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="e.g. neeraj_01"
                  minLength={3}
                  maxLength={20}
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#344054]"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#344054]"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                autoComplete={
                  mode === "signup"
                    ? "new-password"
                    : "current-password"
                }
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                minLength={8}
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-[#344054]"
                >
                  Confirm password
                </label>

                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Enter your password again"
                  minLength={8}
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            )}

            {/* Error */}
            {error && (
              <p
                role="alert"
                className="break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {/* Success */}
            {message && (
              <p
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-700"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="nexora-button w-full rounded-xl bg-[#17263D] px-5 py-4 font-semibold text-white shadow-sm hover:bg-[#263B59] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : mode === "signup"
                  ? "Create Account →"
                  : "Sign In →"}
            </button>
          </form>

          {/* Switch mode */}
          <p className="mt-7 text-center text-sm text-[#667085]">
            {mode === "signup"
              ? "Already have an account?"
              : "New to NEXORA?"}{" "}
            <button
              type="button"
              onClick={() =>
                changeMode(mode === "signup" ? "signin" : "signup")
              }
              className="font-semibold text-[#526B8A] transition hover:text-[#17263D]"
            >
              {mode === "signup"
                ? "Sign in"
                : "Create an account"}
            </button>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#8490A1]">
          NEXORA AI · The AI engine for modern businesses.
        </p>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-[#667085] transition hover:text-[#17263D]"
          >
            ← Back to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
