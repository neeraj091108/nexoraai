
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const tools = [
  {
    number: "01",
    title: "AI Content Generator",
    description:
      "Create social posts, blog introductions, advertisements, and emails.",
    href: "/content-generator",
    action: "Open Generator",
    status: "Available",
  },
  {
    number: "02",
    title: "AI Marketing Assistant",
    description:
      "Plan campaign ideas and organize your marketing workflow.",
    href: "/content-generator",
    action: "Explore Tool",
    status: "Coming soon",
  },
  {
    number: "03",
    title: "Website Assistant",
    description:
      "Plan website content and explore ideas for your agency clients.",
    href: "/content-generator",
    action: "Explore Tool",
    status: "Coming soon",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        router.replace("/auth");
        return;
      }

      setUser(data.user);
      setChecking(false);
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      if (!session) {
        router.replace("/auth");
        return;
      }

      setUser(session.user);
      setChecking(false);
    });

    checkUser();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router]);

  async function handleLogout() {
    setLoggingOut(true);
    setError("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      setLoggingOut(false);
      return;
    }

    router.replace("/auth");
    router.refresh();
  }

  if (checking || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <p className="text-zinc-400">Loading your workspace...</p>
      </main>
    );
  }

  const username =
    user.user_metadata?.username ||
    user.email?.split("@")[0] ||
    "User";

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
        <Link href="/" className="text-2xl font-bold">
          NEXORA<span className="text-violet-400">.</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-zinc-400 sm:inline">
            @{username}
          </span>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10 disabled:opacity-50"
          >
            {loggingOut ? "Signing out..." : "Log out"}
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
          Your Workspace
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome, {username}.
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          Access your NEXORA AI tools and build smarter marketing
          workflows from one place.
        </p>

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-300">
            {error}
          </p>
        )}

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <article
              key={tool.number}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/50"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-violet-400">
                  TOOL {tool.number}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    tool.status === "Available"
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "bg-white/5 text-zinc-400"
                  }`}
                >
                  {tool.status}
                </span>
              </div>

              <h2 className="mt-7 text-xl font-semibold">
                {tool.title}
              </h2>

              <p className="mt-3 flex-1 leading-7 text-zinc-400">
                {tool.description}
              </p>

              <Link
                href={tool.href}
                className="mt-7 rounded-xl bg-violet-600 px-5 py-3 text-center font-semibold transition hover:bg-violet-500"
              >
                {tool.action} →
              </Link>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-violet-400/20 bg-gradient-to-r from-violet-950/50 to-zinc-950 p-7 sm:p-9">
          <p className="text-sm font-semibold text-violet-300">
            YOUR NEXT STEP
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            Create your first piece of content.
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-zinc-400">
            Generate marketing content and, in our next step,
            save it to your personal history.
          </p>

          <Link
            href="/content-generator"
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-violet-200"
          >
            Start Creating →
          </Link>
        </section>

        <footer className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
          NEXORA AI · The AI engine for modern businesses.
        </footer>
      </div>
    </main>
  );
}
