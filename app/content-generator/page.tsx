
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const formats = [
  "Social media post",
  "Blog introduction",
  "Advertisement",
  "Email",
];

const tones = [
  "Professional",
  "Friendly",
  "Persuasive",
  "Creative",
];

function createDemoContent(
  topic: string,
  format: string,
  tone: string
): string {
  const business = topic.trim();

  if (format === "Social media post") {
    return `🚀 Ready to grow your business?

Discover how ${business} can help you take the next step.

Whether you're looking to improve results, save time, or reach more customers, the right strategy makes a difference.

✨ Start exploring new possibilities today!

#BusinessGrowth #Marketing #${business.replace(/[^a-zA-Z0-9]/g, "")}`;
  }

  if (format === "Blog introduction") {
    return `Introduction: ${business}

In today's competitive market, ${business} can play an important role in helping businesses reach their goals. Understanding the right strategies, common challenges, and available opportunities can help you make better decisions.

In this article, we'll explore the key things to know about ${business}, practical approaches to consider, and ways to move forward.

Writing tone: ${tone}`;
  }

  if (format === "Advertisement") {
    return `DISCOVER A BETTER WAY WITH ${business.toUpperCase()}

Looking for a smarter way to reach your goals?

Explore the possibilities with ${business} and discover an approach designed around your needs.

✨ Learn more today and take your next step!

Call to action: Get started today.`;
  }

  return `Subject: Let's talk about ${business}

Hi there,

I wanted to share an opportunity related to ${business} that may be worth exploring.

Our goal is to help you find practical solutions, improve your workflow, and make progress toward your business objectives.

Would you be available for a quick conversation to discuss your needs and the next steps?

Looking forward to hearing from you.

Best regards,
Your Team`;
}

export default function ContentGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState("Social media post");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [demoNotice, setDemoNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
const [savedMessage, setSavedMessage] = useState("");
  const [copied, setCopied] = useState(false);
  

  async function generateContent() {
    if (!topic.trim()) {
      setError("Please enter a topic before generating content.");
      setResult("");
      return;
    }

    setLoading(true);
setError("");
setDemoNotice("");
setResult("");
setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: topic.trim(),
          format,
          tone,
        }),
      });

      const data: {
        content?: string;
        error?: string;
      } = await response.json();

     if (
  !response.ok &&
  (
    response.status === 429 ||
    /insufficient_quota|quota|rate limit/i.test(data.error || "")
  )
) {
  setResult(createDemoContent(topic, format, tone));
  setDemoNotice(
    "Demo Mode: This is sample content, not live AI output. Add API credits later to enable live generation."
  );
  return;
}

if (!response.ok) {
  throw new Error(
    data.error || "Unable to generate content. Please try again."
  );
}
      if (!data.content?.trim()) {
        throw new Error("The AI returned an empty response. Please try again.");
      }

      setResult(data.content);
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

  
async function saveContent() {
  if (!result.trim()) {
    setError("Generate some content before saving.");
    return;
  }

  setSaving(true);
  setError("");
  setSavedMessage("");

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
        title: `${format} — ${topic.trim()}`,
        topic: topic.trim(),
        format,
        tone,
        content: result,
      });

    if (saveError) {
      throw saveError;
    }

    setSavedMessage("Content saved successfully!");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Could not save your content. Please try again."
    );
  } finally {
    setSaving(false);
  }
}

  async function copyContent() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      setError("Could not copy automatically. Please select and copy the text.");
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="text-sm text-zinc-400 transition hover:text-white"
        >
          &larr; Back to home
        </Link>

        <header className="mb-10 mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            NEXORA AI STUDIO
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            AI Content Generator
          </h1>

          <p className="mt-4 max-w-2xl text-zinc-400">
            Create original marketing content for your business, clients,
            campaigns, and social media using AI.
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-2xl sm:p-8">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="topic"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                Topic or business
              </label>

              <textarea
                id="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="Example: SEO services for small businesses"
                maxLength={2000}
                rows={4}
                disabled={loading}
                className="w-full resize-y rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60"
              />

              <p className="mt-2 text-right text-xs text-zinc-500">
                {topic.length}/2000 characters
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="format"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Content format
                </label>

                <select
                  id="format"
                  value={format}
                  onChange={(event) => setFormat(event.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-violet-500 disabled:opacity-60"
                >
                  {formats.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="tone"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Writing tone
                </label>

                <select
                  id="tone"
                  value={tone}
                  onChange={(event) => setTone(event.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-violet-500 disabled:opacity-60"
                >
                  {tones.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={generateContent}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Generating with AI...
                </>
              ) : (
                "Generate AI Content"
              )}
            </button>

            <p className="text-center text-xs text-zinc-500">
              AI-generated content should be reviewed before publishing.
            </p>
          </div>
        </section>

           {demoNotice && (
  <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
    {demoNotice}
  </div>
)}
        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
          >
            <p className="font-semibold">Generation failed</p>
            <p className="mt-1 break-words">{error}</p>
          </div>
        )}

        {result && (
          <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-violet-400">
                  GENERATION COMPLETE
                </p>
                <h2 className="mt-1 text-2xl font-semibold">
                  Your content
                </h2>
              </div>

              <button
                type="button"
                onClick={copyContent}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium transition hover:border-violet-500 hover:bg-zinc-800"
              >
                
<div className="mt-4 flex flex-wrap gap-3">
  <button
    type="button"
    onClick={saveContent}
    disabled={saving}
    className="rounded-xl bg-violet-600 px-5 py-3 font-semibold transition hover:bg-violet-500 disabled:opacity-50"
  >
    {saving ? "Saving..." : "Save Content"}
  </button>

  <Link
    href="/history"
    className="rounded-xl border border-white/15 px-5 py-3 font-semibold transition hover:bg-white/10"
  >
    View Saved History →
  </Link>
</div>

{savedMessage && (
  <p role="status" className="mt-3 text-sm text-emerald-300">
    {savedMessage}
  </p>
)}

                {copied ? "Copied!" : "Copy content"}
              </button>
            </div>

            <div className="whitespace-pre-wrap break-words rounded-xl bg-zinc-950 p-5 leading-7 text-zinc-200">
              {result}
            </div>
          </section>
          
        )}

        <footer className="mt-12 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
          Powered by NEXORA AI
        </footer>
      </div>
    </main>
  );
}
