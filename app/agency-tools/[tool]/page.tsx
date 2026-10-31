
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const toolDetails: Record<
  string,
  {
    title: string;
    description: string;
    placeholder: string;
    format: string;
  }
> = {
  "social-captions": {
    title: "Social Media Caption Generator",
    description: "Create engaging social content for your clients.",
    placeholder: "Example: A website design service for small businesses",
    format: "Social media post",
  },
  "ad-copy": {
    title: "Ad Copy Generator",
    description: "Draft persuasive copy for advertising campaigns.",
    placeholder: "Example: An affordable fitness coaching program",
    format: "Ad copy",
  },
  "seo-meta": {
    title: "SEO Meta Generator",
    description: "Create search-friendly metadata for website pages.",
    placeholder: "Example: A Pune-based web design agency",
    format: "SEO meta description",
  },
  "marketing-email": {
    title: "Marketing Email Writer",
    description: "Write emails for leads and customers.",
    placeholder: "Example: Welcome email for a new marketing client",
    format: "Marketing email",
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
      <main className="min-h-screen bg-[#F5F7FA] p-8 text-[#17263D]">
        <h1 className="text-2xl font-bold">Tool not found</h1>
        <Link
          href="/agency-tools"
          className="mt-5 inline-block text-[#526D91] hover:underline"
        >
          ← Back to agency tools
        </Link>
      </main>
    );
  }

  
async function generateContent() {
  setLoading(true);
  setError("");
  setMessage("");

  try {
    if (!topic.trim()) {
      throw new Error("Please enter a topic first.");
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
      throw new Error("Please sign in before generating content.");
    }

    const response = await fetch("/api/agency-tools", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tool,
        topic: topic.trim(),
        platform,
        audience: audience.trim(),
        tone,
        accessToken: session.access_token,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Content generation failed.");
    }

    setResult(data.content);
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again.";

    setError(errorMessage);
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
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session?.user) {
        setError("Please sign in before saving content.");
        return;
      }

      const { error: saveError } = await supabase
        .from("generated_content")
        .insert({
          user_id: session.user.id,
          topic: topic.trim(),
          format: details.format,
          tone,
          content: result,
        });

      if (saveError) throw saveError;

      setMessage("Content saved successfully. You can find it in History.");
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
      setError("");
    } catch {
      setError("Copy failed. Please copy the text manually.");
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-[#D8DEE8] bg-white px-4 py-3.5 text-[#2D3542] outline-none transition placeholder:text-[#98A2B3] focus:border-[#8298B5] focus:ring-4 focus:ring-[#8298B5]/15";

  return (
    <main className="min-h-screen bg-[#F5F7FA] px-5 py-8 text-[#2D3542] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8DEE8] pb-6">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-[#17263D]"
          >
            NEXORA<span className="text-[#8298B5]">.</span>
            <span className="ml-2 text-xs font-medium tracking-[0.2em] text-[#667085]">
              AI
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/history"
              className="rounded-full px-4 py-2.5 text-sm text-[#526071] transition hover:bg-white hover:text-[#17263D]"
            >
              History
            </Link>
            <Link
              href="/agency-tools"
              className="rounded-full border border-[#D8DEE8] bg-white px-4 py-2.5 text-sm font-medium text-[#17263D] transition hover:border-[#8298B5]"
            >
              ← All tools
            </Link>
          </div>
        </nav>

        {/* Page heading */}
        <header className="mb-8 mt-12 sm:mt-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8DEE8] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#526D91]">
            <span className="h-2 w-2 rounded-full bg-[#8298B5]" />
            Agency workspace
          </div>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#17263D] sm:text-5xl">
            {details.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
            {details.description} Create polished, client-ready content with
            NEXORA AI.
          </p>
        </header>

        {/* Generator form */}
        <section className="rounded-2xl border border-[#D8DEE8] bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2F7] text-xl text-[#526D91]">
              ✦
            </div>
            <div>
              <h2 className="font-semibold text-[#17263D]">
                Create your content
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Add your details and customise the output.
              </p>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void generateContent();
            }}
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="topic"
                className="mb-2 block text-sm font-medium text-[#344054]"
              >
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
                className={`${fieldClass} resize-y leading-6`}
              />
              <p className="mt-2 text-right text-xs text-[#667085]">
                {topic.length}/2000 characters
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="platform"
                  className="mb-2 block text-sm font-medium text-[#344054]"
                >
                  Platform / channel
                </label>
                <select
                  id="platform"
                  value={platform}
                  onChange={(event) => setPlatform(event.target.value)}
                  className={fieldClass}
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
                <label
                  htmlFor="tone"
                  className="mb-2 block text-sm font-medium text-[#344054]"
                >
                  Writing tone
                </label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(event) => setTone(event.target.value)}
                  className={fieldClass}
                >
                  <option>Professional</option>
                  <option>Friendly</option>
                  <option>Persuasive</option>
                  <option>Creative</option>
                  <option>Informative</option>
                  <option>Casual</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="audience"
                className="mb-2 block text-sm font-medium text-[#344054]"
              >
                Target audience
              </label>
              <input
                id="audience"
                value={audience}
                onChange={(event) => setAudience(event.target.value)}
                maxLength={300}
                placeholder="Example: Local business owners"
                className={fieldClass}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#17263D] px-6 py-4 font-semibold text-white transition hover:bg-[#263C5A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Generating content..." : "Generate with NEXORA AI →"}
            </button>

            <p className="text-center text-xs text-[#667085]">
              Review generated content before publishing it for your clients.
            </p>
          </form>
        </section>

        {/* Generated content */}
        {result && (
          <section className="mt-8 rounded-2xl border border-[#D8DEE8] bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#526D91]">
                  Generation complete
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                  Your generated content
                </h2>
              </div>
              <span className="rounded-full border border-[#D8DEE8] bg-[#F5F7FA] px-3 py-1.5 text-xs text-[#526071]">
                {tone}
              </span>
            </div>

            <div className="mt-5 whitespace-pre-wrap break-words rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-5 text-sm leading-7 text-[#344054] sm:p-6">
              {result}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void copyContent()}
                className="rounded-xl border border-[#D8DEE8] bg-white px-5 py-3 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA]"
              >
                Copy content
              </button>

              <button
                type="button"
                onClick={() => void saveContent()}
                disabled={saving}
                className="rounded-xl bg-[#17263D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263C5A] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save to history"}
              </button>

              <button
                type="button"
                onClick={() => void generateContent()}
                disabled={loading}
                className="rounded-xl border border-[#D8DEE8] bg-white px-5 py-3 text-sm font-semibold text-[#17263D] transition hover:bg-[#F5F7FA] disabled:opacity-60"
              >
                {loading ? "Generating..." : "Regenerate"}
              </button>
            </div>
          </section>
        )}

        {message && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-[#D8DEE8] bg-white p-4 text-sm text-[#344054]"
          >
            {message}
          </p>
        )}

        <footer className="mt-14 border-t border-[#D8DEE8] py-6 text-center text-xs text-[#667085]">
          NEXORA AI · The AI engine for modern businesses
        </footer>
      </div>
    </main>
  );
}
