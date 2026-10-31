
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type SavedContent = {
  id: string | number;
  topic?: string | null;
  format?: string | null;
  tone?: string | null;
  content?: string | null;
  generated_content?: string | null;
  created_at?: string | null;
};

export default function HistoryPage() {
  const router = useRouter();
  const [items, setItems] = useState<SavedContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SavedContent | null>(null);
  const [copyMessage, setCopyMessage] = useState("");

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!sessionData.session) {
        router.replace("/auth");
        return;
      }

      // Adjust the table name here if your project uses a different one.
      const { data, error: queryError } = await supabase
        .from("generated_content")
        .select("*")
        .order("created_at", { ascending: false });

      if (queryError) throw queryError;

      setItems((data ?? []) as SavedContent[]);
    } catch (err) {
      console.error(
  "History loading failed:",
  JSON.stringify(err, Object.getOwnPropertyNames(err as object), 2)
);
      setError(
        "We couldn't load your saved content. Check the table name and Supabase permissions."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const filteredItems = items.filter((item) => {
    const query = search.toLowerCase().trim();
    if (!query) return true;

    return [
      item.topic,
      item.format,
      item.tone,
      item.content,
      item.generated_content,
    ].some((value) => value?.toLowerCase().includes(query));
  });

  async function copyContent(item: SavedContent) {
    const text = item.content ?? item.generated_content ?? "";

    if (!text) {
      setCopyMessage("This record doesn't contain saved content.");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("Content copied to clipboard.");
    } catch {
      setCopyMessage("Copy failed. Please select the text and copy it manually.");
    }
  }

  async function deleteContent(item: SavedContent) {
    const confirmed = window.confirm(
      "Delete this saved content? This action cannot be undone."
    );

    if (!confirmed) return;

    setError("");

    const { error: deleteError } = await supabase
      .from("generated_content")
      .delete()
      .eq("id", item.id);

    if (deleteError) {
      console.error("Delete failed:", deleteError);
      setError("Could not delete this item. Check your Supabase permissions.");
      return;
    }

    setItems((current) => current.filter((saved) => saved.id !== item.id));

    if (selected?.id === item.id) setSelected(null);
    setCopyMessage("");
  }

  function getContent(item: SavedContent) {
    return item.content ?? item.generated_content ?? "";
  }

  function formatDate(date?: string | null) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#2D3542]">
      <header className="sticky top-0 z-20 border-b border-[#D8DEE8] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17263D] text-lg font-bold text-white">
              N
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-[#17263D]">
                NEXORA<span className="text-[#8298B5]"> AI</span>
              </p>
              <p className="text-xs text-[#667085]">
                The AI engine for modern businesses
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link href="/dashboard" className="text-[#667085] hover:text-[#17263D]">
              Dashboard
            </Link>
            <Link
              href="/content-generator"
              className="text-[#667085] hover:text-[#17263D]"
            >
              Content Generator
            </Link>
            <Link href="/agency-tools" className="text-[#667085] hover:text-[#17263D]">
              Agency Tools
            </Link>
            <Link href="/history" className="text-[#17263D]">
              History
            </Link>
          </nav>

          <Link
            href="/content-generator"
            className="rounded-xl bg-[#17263D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263C5A]"
          >
            + New content
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8298B5]">
            Your workspace
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17263D] sm:text-4xl">
            Content history
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667085] sm:text-base">
            Find, review, and reuse your previously saved AI-generated content.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#D8DEE8] bg-white p-5">
            <p className="text-sm text-[#667085]">Saved items</p>
            <p className="mt-2 text-3xl font-bold text-[#17263D]">
              {loading ? "—" : items.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D8DEE8] bg-white p-5">
            <p className="text-sm text-[#667085]">Search results</p>
            <p className="mt-2 text-3xl font-bold text-[#17263D]">
              {loading ? "—" : filteredItems.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D8DEE8] bg-white p-5">
            <p className="text-sm text-[#667085]">Workspace</p>
            <p className="mt-2 text-xl font-bold text-[#17263D]">My content</p>
            <p className="mt-1 text-xs text-[#667085]">
              Your authenticated account
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-[#D8DEE8] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#D8DEE8] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-[#17263D]">
                Previously generated
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Search by topic, format, tone, or content.
              </p>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <label htmlFor="history-search" className="sr-only">
                Search saved content
              </label>
              <input
                id="history-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your content..."
                className="w-full rounded-xl border border-[#D8DEE8] bg-[#F5F7FA] px-4 py-3 text-sm outline-none transition placeholder:text-[#98A2B3] focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15"
              />
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {error}
                <button
                  type="button"
                  onClick={() => void loadHistory()}
                  className="ml-2 font-semibold underline"
                >
                  Try again
                </button>
              </div>
            )}

            {copyMessage && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-[#D8DEE8] bg-[#F5F7FA] p-3 text-sm text-[#526B8A]"
              >
                {copyMessage}
              </div>
            )}

            {loading ? (
              <div className="space-y-3 py-8">
                {[1, 2, 3].map((number) => (
                  <div
                    key={number}
                    className="h-24 animate-pulse rounded-xl bg-[#F5F7FA]"
                  />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="flex flex-col items-center py-14 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D8DEE8] bg-[#F5F7FA] text-2xl text-[#526B8A]">
                  {search ? "⌕" : "✦"}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#17263D]">
                  {search ? "No matching content" : "Your history is empty"}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#667085]">
                  {search
                    ? "Try another search term to find saved content."
                    : "Generate some content and save it to your history to find it here."}
                </p>
                {!search && (
                  <Link
                    href="/content-generator"
                    className="mt-5 rounded-xl bg-[#17263D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263C5A]"
                  >
                    Create your first content
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const content = getContent(item);

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#D8DEE8] p-4 transition hover:border-[#8298B5] hover:bg-[#FAFBFD] sm:p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap gap-2">
                            <span className="rounded-full bg-[#E9EDF3] px-3 py-1 text-xs font-semibold text-[#526B8A]">
                              {item.format || "Generated content"}
                            </span>
                            {item.tone && (
                              <span className="rounded-full border border-[#D8DEE8] px-3 py-1 text-xs text-[#667085]">
                                {item.tone}
                              </span>
                            )}
                          </div>

                          <h3 className="break-words font-bold text-[#17263D]">
                            {item.topic || "Untitled content"}
                          </h3>

                          <p className="mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm leading-6 text-[#667085]">
                            {content || "No content text is available for this record."}
                          </p>

                          <p className="mt-3 text-xs text-[#8298B5]">
                            {formatDate(item.created_at)}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                          <button
                            type="button"
                            onClick={() => {
                              setSelected(item);
                              setCopyMessage("");
                            }}
                            className="rounded-lg border border-[#D8DEE8] px-3 py-2 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => void copyContent(item)}
                            className="rounded-lg border border-[#D8DEE8] px-3 py-2 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
                          >
                            Copy
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteContent(item)}
                            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17263D]/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-dialog-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D8DEE8] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8298B5]">
                  Saved content
                </p>
                <h2
                  id="history-dialog-title"
                  className="mt-2 break-words text-xl font-bold text-[#17263D]"
                >
                  {selected.topic || "Untitled content"}
                </h2>
                <p className="mt-2 text-xs text-[#667085]">
                  {formatDate(selected.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close content details"
                className="rounded-lg border border-[#D8DEE8] px-3 py-2 text-sm text-[#17263D] hover:bg-[#F5F7FA]"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 whitespace-pre-wrap break-words rounded-xl border border-[#D8DEE8] bg-[#F5F7FA] p-4 text-sm leading-7 text-[#2D3542]">
              {getContent(selected) || "No content text is available."}
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => void copyContent(selected)}
                className="rounded-xl bg-[#17263D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#263C5A]"
              >
                Copy content
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#D8DEE8] px-4 py-2.5 text-sm font-semibold text-[#17263D] hover:bg-[#F5F7FA]"
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}

      <footer className="border-t border-[#D8DEE8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-[#667085] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} NEXORA AI. All rights reserved.</p>
          <p>Built for modern businesses.</p>
        </div>
      </footer>
    </main>
  );
}
