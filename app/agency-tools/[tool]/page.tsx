
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const toolDetails: Record<
  string,
  { title: string; description: string; placeholder: string }
> = {
  "social-captions": {
    title: "Social Media Caption Generator",
    description: "Create engaging social content for your clients.",
    placeholder: "Example: A website design service for small businesses",
  },
  "ad-copy": {
    title: "Ad Copy Generator",
    description: "Draft persuasive copy for advertising campaigns.",
    placeholder: "Example: An affordable fitness coaching program",
  },
  "seo-meta": {
    title: "SEO Meta Generator",
    description: "Create search-friendly metadata for website pages.",
    placeholder: "Example: A Pune-based web design agency",
  },
  "marketing-email": {
    title: "Marketing Email Writer",
    description: "Write emails for leads and customers.",
    placeholder: "Example: Welcome email for a new marketing client",
  },
};

export default function AgencyToolPage() {
  const params = useParams<{ tool: string }>();
  const tool = params.tool;
  const details = toolDetails[tool];

  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [audience, setAudience] = useState("Small business owners");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!details) {
    return (
      <main className="min-h-screen bg-[#09090b] p-10 text-white">
        <h1 className="text-2xl font-bold">Tool not found</h1>
        <Link href="/agency-tools" className="mt-5 inline-block text-violet-400">
          ← Back to agency tools
        </Link>
      </main>
    );
  }

  async function generateContent() {
    if (!topic.trim()) {
      setError("Please describe the product, service, or campaign.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setResult("");

    try {
      const response = await fetch("/api/agency-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool,
          topic: topic.trim(),
          platform,
          audience: audience.trim(),
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setResult(data.content);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate content. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function saveContent() {
    if (!result.trim()) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("Please sign in before saving content.");
        return;
      }

      const { error: saveError } = await supabase
        .from("saved_content")
        .insert({
          user_id: user.id,
          title: `${details.title} — ${topic.trim()}`,
          topic: topic.trim(),
          format: details.title,
          tone,
          content: result,
        });

      if (saveError) throw saveError;

      setMessage("Content saved to your history.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save content."
      );
    } finally {
      setSaving(false);
    }
  }

  async function copyContent() {
    try {
      await navigator.clipboard.writeText(result);
      setMessage("Content copied to clipboard.");
    } catch {
      setError("Copy failed. Please copy the text manually.");
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-4xl">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold">
            NEXORA<span className="text-violet-400">.</span>
          </Link>

          <Link
            href="/agency-tools"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm hover:bg-white/10"
          >
            ← All tools
          </Link>
        </nav>

        <header className="mb-8 mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            AGENCY WORKSPACE
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            {details.title}
          </h1>
          <p className="mt-4 text-zinc-400">{details.description}</p>
        </header>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void generateContent();
            }}
            className="space-y-6"
          >
            <div>
              <label htmlFor="topic" className="mb-2 block text-sm font-medium">
                What are you promoting?
              </label>
              <textarea
                id="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder={details.placeholder}
                maxLength={2000}
                rows={4}
                required
                className="w-full rounded-xl border border-white/10 bg-black/30 p-4 text-white outline-none placeholder:text-zinc-600 focus:border-violet-500"
              />
              <p className="mt-2 text-right text-xs text-zinc-500">
                {topic.length}/2000
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="platform" className="mb-2 block text-sm">
                  Platform / channel
                </label>
                <select
                  id="platform"
                  value={platform}
                  onChange={(event) => setPlatform(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#151519] p-3 text-white"
                >
                  <option>Instagram</option>
                  <option>LinkedIn</option>
                  <option>Facebook</option>
                  <option>Google Ads</option>
                  <option>Meta Ads</option>
                  <option>Website</option>
                  <option>Email</option>
                </select>
              </div>

              <div>
                <label htmlFor="tone" className="mb-2 block text-sm">
                  Writing tone
                </label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(event) => setTone(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#151519] p-3 text-white"
                >
                  <option>Professional</option>
                  <option>Friendly</option>
                  <option>Persuasive</option>
                  <option>Creative</option>
                  <option>Informative</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="audience" className="mb-2 block text-sm">
                Target audience
              </label>
              <input
                id="audience"
                value={audience}
                onChange={(event) => setAudience(event.target.value)}
                maxLength={300}
                placeholder="Example: Local business owners"
                className="w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {error && (
              <p role="alert" className="break-words rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-violet-600 px-6 py-4 font-semibold transition hover:bg-violet-500 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate with NEXORA AI →"}
            </button>
          </form>
        </section>

        {result && (
          <section className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Your generated content</h2>

            <div className="mt-5 whitespace-pre-wrap break-words rounded-xl bg-black/30 p-5 text-sm leading-7 text-zinc-200">
              {result}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void copyContent()}
                className="rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/10"
              >
                Copy content
              </button>

              <button
                type="button"
                onClick={() => void saveContent()}
                disabled={saving}
                className="rounded-xl bg-violet-600 px-5 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save content"}
              </button>

              <button
                type="button"
                onClick={() => void generateContent()}
                disabled={loading}
                className="rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/10 disabled:opacity-50"
              >
                Regenerate
              </button>
            </div>
          </section>
        )}

        {message && (
          <p role="status" className="mt-4 text-sm text-emerald-300">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
