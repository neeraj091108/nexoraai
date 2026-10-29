
import Link from "next/link";

const tools = [
  {
    slug: "social-captions",
    number: "01",
    name: "Social Media Captions",
    description:
      "Create engaging captions, hooks, calls to action, and hashtags.",
    label: "Instagram · LinkedIn · Facebook",
  },
  {
    slug: "ad-copy",
    number: "02",
    name: "Ad Copy Generator",
    description:
      "Create advertising headlines and persuasive campaign copy.",
    label: "Meta Ads · Google Ads",
  },
  {
    slug: "seo-meta",
    number: "03",
    name: "SEO Meta Generator",
    description:
      "Draft page titles, meta descriptions, and target keywords.",
    label: "SEO · Website content",
  },
  {
    slug: "marketing-email",
    number: "04",
    name: "Marketing Email Writer",
    description:
      "Draft promotional emails, welcome messages, and follow-ups.",
    label: "Email · Lead nurturing",
  },
];

export default function AgencyToolsPage() {
  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold">
            NEXORA<span className="text-violet-400">.</span>
          </Link>

          <Link
            href="/dashboard"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm hover:bg-white/10"
          >
            Dashboard
          </Link>
        </nav>

        <header className="mb-10 mt-16 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            NEXORA AI WORKSPACE
          </p>

          <h1 className="mt-4 text-4xl font-bold sm:text-6xl">
            Your agency&apos;s AI toolkit.
          </h1>

          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Create marketing content faster with tools designed for
            digital marketing and web agencies.
          </p>
        </header>

        <section className="grid gap-5 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/agency-tools/${tool.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/[0.06]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-violet-400">
                  TOOL {tool.number}
                </span>
                <span className="text-xl transition group-hover:translate-x-1">
                  →
                </span>
              </div>

              <h2 className="mt-7 text-2xl font-semibold">
                {tool.name}
              </h2>

              <p className="mt-3 leading-7 text-zinc-400">
                {tool.description}
              </p>

              <p className="mt-5 text-xs uppercase tracking-wider text-zinc-500">
                {tool.label}
              </p>
            </Link>
          ))}
        </section>

        <footer className="mt-16 border-t border-white/10 pt-6 text-sm text-zinc-500">
          NEXORA AI · The AI engine for modern businesses.
        </footer>
      </div>
    </main>
  );
}
