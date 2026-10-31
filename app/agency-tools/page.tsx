
import Link from "next/link";

const tools = [
  {
    slug: "social-captions",
    number: "01",
    icon: "✳",
    name: "Social Media Captions",
    description:
      "Create platform-ready captions, scroll-stopping hooks, hashtags, and calls to action.",
    label: "INSTAGRAM · LINKEDIN · FACEBOOK",
    category: "CONTENT",
  },
  {
    slug: "ad-copy",
    number: "02",
    icon: "↗",
    name: "Ad Copy Generator",
    description:
      "Write persuasive ad headlines and campaign copy designed to help improve conversions.",
    label: "META ADS · GOOGLE ADS",
    category: "ADVERTISING",
  },
  {
    slug: "seo-meta",
    number: "03",
    icon: "⌕",
    name: "SEO Meta Generator",
    description:
      "Generate search-friendly page titles, meta descriptions, and keyword ideas.",
    label: "SEO · WEBSITE CONTENT",
    category: "SEO",
  },
  {
    slug: "marketing-email",
    number: "04",
    icon: "✉",
    name: "Marketing Email Writer",
    description:
      "Draft promotional emails, welcome sequences, subject lines, and lead follow-ups.",
    label: "EMAIL · LEAD NURTURING",
    category: "EMAIL",
  },
];

export default function AgencyToolsPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#2D3542]">
      <header className="sticky top-0 z-20 border-b border-[#D8DEE8] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17263D] text-lg font-bold text-white">
              N
            </span>
            <span>
              <span className="block text-lg font-bold tracking-tight text-[#17263D]">
                NEXORA<span className="text-[#8298B5]"> AI</span>
              </span>
              <span className="block text-xs text-[#667085]">
                The AI engine for modern businesses
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link href="/dashboard" className="text-[#667085] transition hover:text-[#17263D]">
              Dashboard
            </Link>
            <Link href="/content-generator" className="text-[#667085] transition hover:text-[#17263D]">
              Content Generator
            </Link>
            <Link href="/history" className="text-[#667085] transition hover:text-[#17263D]">
              History
            </Link>
          </nav>

          <Link
            href="/content-generator"
            className="rounded-xl bg-[#17263D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263C5A]"
          >
            Create content <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-10 overflow-hidden rounded-3xl bg-[#17263D] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D8DEE8]">
              <span className="h-2 w-2 rounded-full bg-[#8298B5]" />
              NEXORA AI WORKSPACE
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
              Your agency.
              <br />
              <span className="text-[#A9B8CC]">Powered by AI.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#D8DEE8] sm:text-lg sm:leading-8">
              Spend less time on repetitive marketing tasks. Create campaign
              copy, SEO content, captions, and emails from one workspace.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#tools"
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#17263D] transition hover:bg-[#E9EDF3]"
              >
                Explore tools ↓
              </a>
              <Link
                href="/dashboard"
                className="rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Open dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8298B5]">
              YOUR TOOLKIT
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17263D] sm:text-3xl">
              Built for agency workflows
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">
              Choose a tool to get started with your next marketing task.
            </p>
          </div>
          <p className="text-sm font-medium text-[#667085]">
            <span className="font-bold text-[#17263D]">04</span> tools available
          </p>
        </div>

        <section id="tools" className="grid scroll-mt-24 gap-5 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/agency-tools/${tool.slug}`}
              className="group rounded-2xl border border-[#D8DEE8] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#8298B5] hover:shadow-lg hover:shadow-[#17263D]/5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8DEE8] bg-[#F5F7FA] text-2xl text-[#526B8A] transition group-hover:bg-[#E9EDF3]">
                  {tool.icon}
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#8298B5]">
                  {tool.number}
                </span>
              </div>

              <div className="mt-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8298B5]">
                  {tool.category}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#17263D] transition group-hover:text-[#526B8A] sm:text-2xl">
                  {tool.name}
                </h3>
                <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-[#667085]">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E9EDF3] pt-5">
                <span className="text-[10px] font-semibold tracking-[0.1em] text-[#8298B5]">
                  {tool.label}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8DEE8] text-[#17263D] transition group-hover:border-[#17263D] group-hover:bg-[#17263D] group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-[#D8DEE8] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8298B5]">
                READY TO CREATE?
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#17263D] sm:text-2xl">
                Turn your next idea into content.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#667085]">
                Start with the general content generator and save your work to History.
              </p>
            </div>
            <Link
              href="/content-generator"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17263D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263C5A]"
            >
              Open content generator <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </section>

      <footer className="border-t border-[#D8DEE8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-[#667085] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} NEXORA AI. All rights reserved.</p>
          <p>Built for modern businesses.</p>
        </div>
      </footer>
    </main>
  );
}
