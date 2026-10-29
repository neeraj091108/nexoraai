
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type SavedContent = {
  id: string;
  title: string;
  topic: string;
  format: string;
  tone: string;
  content: string;
  created_at: string;
};

export default function HistoryPage() {
  const router = useRouter();
  const [items, setItems] = useState<SavedContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/auth");
        return;
      }

      const { data, error: historyError } = await supabase
        .from("saved_content")
        .select("id, title, topic, format, tone, content, created_at")
        .order("created_at", { ascending: false });

      if (historyError) throw historyError;

      setItems((data ?? []) as SavedContent[]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load saved content."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  async function deleteContent(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved content?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("saved_content")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      setItems((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete this content."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold">
            NEXORA<span className="text-violet-400">.</span>
          </Link>

          <Link
            href="/dashboard"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:bg-white/10"
          >
            ← Dashboard
          </Link>
        </nav>

        <header className="mb-10 mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Your Workspace
          </p>

          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            Saved Content
          </h1>

          <p className="mt-4 text-zinc-400">
            Revisit your saved marketing content whenever you need it.
          </p>

          <Link
            href="/content-generator"
            className="mt-6 inline-block rounded-full bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
          >
            Create New Content →
          </Link>
        </header>

        {error && (
          <div
            role="alert"
            className="mb-6 break-words rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-10 text-zinc-400">Loading your saved content...</p>
        ) : items.length === 0 ? (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center">
            <h2 className="text-xl font-semibold">Nothing saved yet</h2>
            <p className="mt-3 text-zinc-400">
              Generate some content and select Save Content to see it here.
            </p>
          </section>
        ) : (
          <section className="space-y-5">
            <p className="text-sm text-zinc-500">
              {items.length} saved {items.length === 1 ? "item" : "items"}
            </p>

            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-xl font-semibold">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm text-zinc-400">
                      {item.format} · {item.tone}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Saved{" "}
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void deleteContent(item.id)}
                    disabled={deletingId !== null}
                    className="rounded-lg border border-red-500/30 px-3 py-2 text-sm text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {deletingId === item.id ? "Deleting..." : "Delete"}
                  </button>
                </div>

                <div className="mt-5 whitespace-pre-wrap break-words rounded-xl bg-black/30 p-4 text-sm leading-7 text-zinc-300">
                  {item.content}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(item.content);
                  }}
                  className="mt-4 rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10"
                >
                  Copy Content
                </button>
              </article>
            ))}
          </section>
        )}

        <footer className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
          NEXORA AI · The AI engine for modern businesses.
        </footer>
      </div>
    </main>
  );
}
