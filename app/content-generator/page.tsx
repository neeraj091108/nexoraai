
"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

type ContentFormat =
  | "Social media post"
  | "Blog introduction"
  | "Ad copy"
  | "SEO meta description"
  | "Marketing email";

type ContentTone =
  | "Professional"
  | "Friendly"
  | "Persuasive"
  | "Creative"
  | "Casual";

export default function ContentGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState<ContentFormat>("Social media post");
  const [tone, setTone] = useState<ContentTone>("Professional");
  const [keywords, setKeywords] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!topic.trim()) {
      setError("Please enter a topic before generating content.");
      return;
    }

    setLoading(true);
    setError("");
    setGeneratedContent("");

    try {
      const { data: sessionData, error: sessionError } =
  await supabase.auth.getSession();

if (sessionError || !sessionData.session) {
  setError("Please sign in before generating content.");
  return;
}

const {
  data: { session },
  error: tokenError,
} = await supabase.auth.getSession();

if (tokenError || !session?.access_token) {
  setError("Your session has expired. Please sign in again.");
  return;
}

const response = await fetch("/api/generate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    topic: topic.trim(),
    format,
    tone,
    keywords: keywords.trim(),
    accessToken: session.access_token,
  }),
});

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || result.message || "Unable to generate content."
        );
      }

      const content =
        result.content ??
        result.generatedContent ??
        result.text ??
        result.output;

      if (typeof content !== "string" || !content.trim()) {
        throw new Error(
          "The API returned no content. Check the response format in app/api/generate/route.ts."
        );
      }

      setGeneratedContent(content);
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

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generatedContent);
    } catch {
      setError("Copy failed. Please select the generated text and copy it manually.");
    }
  }

  function handleReset() {
    setTopic("");
    setKeywords("");
    setGeneratedContent("");
    setError("");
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
              <p className="text-xs text-[#667085]">The AI engine for modern businesses</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link href="/dashboard" className="text-[#667085] transition hover:text-[#17263D]">
              Dashboard
            </Link>
            <Link href="/content-generator" className="text-[#17263D]">
              Content Generator
            </Link>
            <Link href="/agency-tools" className="text-[#667085] transition hover:text-[#17263D]">
              Agency Tools
            </Link>
            <Link href="/history" className="text-[#667085] transition hover:text-[#17263D]">
              History
            </Link>
          </nav>

          <Link
            href="/dashboard"
            className="rounded-xl border border-[#D8DEE8] px-4 py-2 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D8DEE8] bg-white px-3 py-1.5 text-xs font-semibold text-[#526B8A]">
            <span className="h-2 w-2 rounded-full bg-[#8298B5]" />
            AI-POWERED WORKSPACE
          </div>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#17263D] sm:text-4xl lg:text-5xl">
            Create better content.
            <span className="block text-[#8298B5]">In less time.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
            Generate marketing content for your clients with a simple,
            professional workflow built for modern agencies.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-2xl border border-[#D8DEE8] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8298B5]">
                Content settings
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#17263D]">
                Tell us what you need
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Customize your content before generating it.
              </p>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label htmlFor="topic" className="mb-2 block text-sm font-semibold text-[#2D3542]">
                  Topic or brief <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="topic"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  placeholder="Example: Promote our website design services to small businesses..."
                  rows={5}
                  maxLength={5000}
                  required
                  className="w-full resize-y rounded-xl border border-[#D8DEE8] bg-[#FFFFFF] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#98A2B3] focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15"
                />
                <p className="mt-1 text-right text-xs text-[#667085]">
                  {topic.length}/5000
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="format" className="mb-2 block text-sm font-semibold text-[#2D3542]">
                    Content format
                  </label>
                  <select
                    id="format"
                    value={format}
                    onChange={(event) => setFormat(event.target.value as ContentFormat)}
                    className="w-full rounded-xl border border-[#D8DEE8] bg-white px-3 py-3 text-sm outline-none focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15"
                  >
                    <option>Social media post</option>
                    <option>Blog introduction</option>
                    <option>Ad copy</option>
                    <option>SEO meta description</option>
                    <option>Marketing email</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tone" className="mb-2 block text-sm font-semibold text-[#2D3542]">
                    Writing tone
                  </label>
                  <select
                    id="tone"
                    value={tone}
                    onChange={(event) => setTone(event.target.value as ContentTone)}
                    className="w-full rounded-xl border border-[#D8DEE8] bg-white px-3 py-3 text-sm outline-none focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15"
                  >
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Persuasive</option>
                    <option>Creative</option>
                    <option>Casual</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="keywords" className="mb-2 block text-sm font-semibold text-[#2D3542]">
                  Keywords <span className="font-normal text-[#667085]">(optional)</span>
                </label>
                <input
                  id="keywords"
                  value={keywords}
                  onChange={(event) => setKeywords(event.target.value)}
                  placeholder="SEO, web design, lead generation"
                  maxLength={500}
                  className="w-full rounded-xl border border-[#D8DEE8] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#98A2B3] focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#17263D] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#263C5A] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Generating content...
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">✦</span>
                    Generate content
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-[#667085]">
                Review AI-generated content before publishing it for a client.
              </p>
            </form>
          </section>

          <section className="overflow-hidden rounded-2xl border border-[#D8DEE8] bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-[#D8DEE8] px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8298B5]">
                  Your results
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#17263D]">
                  Generated content
                </h2>
              </div>
              {generatedContent && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-lg border border-[#D8DEE8] px-3 py-2 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
                >
                  Copy text
                </button>
              )}
            </div>

            <div className="min-h-[390px] p-5 sm:p-7">
              {loading ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17263D] text-2xl text-white">
                    ✦
                  </div>
                  <h3 className="font-semibold text-[#17263D]">Creating your content</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#667085]">
                    Your request is being processed. This may take a few seconds.
                  </p>
                </div>
              ) : generatedContent ? (
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E9EDF3] px-3 py-1 text-xs font-semibold text-[#526B8A]">
                      {format}
                    </span>
                    <span className="rounded-full border border-[#D8DEE8] px-3 py-1 text-xs font-medium text-[#667085]">
                      {tone} tone
                    </span>
                  </div>
                  <div className="whitespace-pre-wrap break-words text-sm leading-7 text-[#2D3542]">
                    {generatedContent}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3 border-t border-[#D8DEE8] pt-5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="rounded-xl bg-[#17263D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263C5A]"
                    >
                      Copy content
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-[#D8DEE8] px-4 py-2.5 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
                    >
                      Start new
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D8DEE8] bg-[#F5F7FA] text-2xl text-[#526B8A]">
                    ✦
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#17263D]">
                    Your next great idea starts here
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#667085]">
                    Enter a topic, choose your format and tone, then generate
                    content. Your result will appear here.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#D8DEE8] bg-white p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h3 className="font-bold text-[#17263D]">Need a more specialized tool?</h3>
            <p className="mt-1 text-sm text-[#667085]">
              Explore tools designed for everyday agency workflows.
            </p>
          </div>
          <Link
            href="/agency-tools"
            className="inline-flex items-center justify-center rounded-xl border border-[#D8DEE8] px-5 py-3 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
          >
            Explore agency tools →
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#D8DEE8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-[#667085] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} NEXORA AI. All rights reserved.
          </p>
          <p>Built for modern businesses.</p>
        </div>
      </footer>
    </main>
  );
}
