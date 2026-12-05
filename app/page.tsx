
import Link from "next/link";

const services = [
  {
    number: "01",
    tag: "CONTENT & CAMPAIGNS",
    title: "AI marketing",
    description:
      "Create campaign ideas, social content, and marketing copy without starting from a blank page.",
    href: "/agency-tools/social-captions",
    symbol: "✳",
  },
  {
    number: "02",
    tag: "WORKFLOW AUTOMATION",
    title: "Business automation",
    description:
      "Spend less time on repetitive tasks and more time delivering meaningful work for clients.",
    href: "/agency-tools",
    symbol: "↗",
  },
  {
    number: "03",
    tag: "DIGITAL EXPERIENCES",
    title: "AI-powered websites",
    description:
      "Build a stronger digital presence with thoughtful design and conversion-focused experiences.",
    href: "/agency-tools/seo-meta",
    symbol: "⌘",
  },
];

const capabilities = [
  "Social media captions",
  "Advertising copy",
  "SEO meta descriptions",
  "Marketing emails",
];

const toolLinks = [
  "/agency-tools/social-captions",
  "/agency-tools/ad-copy",
  "/agency-tools/seo-meta",
  "/agency-tools/marketing-email",
];

const toolSymbols = ["✳", "↗", "⌕", "✉"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F7FA] text-[#2D3542]">

      {/* NAVIGATION */}
      <nav className="nexora-reveal relative z-30 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-5 lg:px-12">

        <Link
          href="/"
          className="shrink-0 text-2xl font-bold tracking-[-0.07em]"
        >
          NEXORA<span className="text-[#8298B5]">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 text-sm text-[#667085] md:flex">
          <a href="#services" className="transition hover:text-[#17263D]">
            Solutions
          </a>

          <Link
            href="/agency-tools"
            className="transition hover:text-[#17263D]"
          >
            AI tools
          </Link>

          <a href="#about" className="transition hover:text-[#17263D]">
            About
          </a>

          <Link
            href="/pricing"
            className="transition hover:text-[#17263D]"
          >
            Pricing
          </Link>
        </div>

        {/* Navigation buttons */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <Link
            href="/auth"
            className="hidden rounded-full px-4 py-2.5 text-sm font-medium transition hover:bg-[#E9EDF3] sm:inline-flex"
          >
            Sign in
          </Link>

          <Link
            href="/agency-tools"
            className="rounded-full bg-[#17263D] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#263B59] sm:px-5 sm:text-sm"
          >
            Explore tools <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile menu */}
          <details className="relative md:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-[#D8DEE8] bg-white text-xl text-[#17263D] [&::-webkit-details-marker]:hidden"
            >
              ☰
            </summary>

            <div className="absolute right-0 top-full mt-3 flex w-52 flex-col gap-1 rounded-2xl border border-[#D8DEE8] bg-white p-3 shadow-xl">

              <a
                href="#services"
                className="rounded-xl px-4 py-3 text-sm text-[#526B8A] hover:bg-[#F5F7FA]"
              >
                Solutions
              </a>

              <Link
                href="/agency-tools"
                className="rounded-xl px-4 py-3 text-sm text-[#526B8A] hover:bg-[#F5F7FA]"
              >
                AI tools
              </Link>

              <a
                href="#about"
                className="rounded-xl px-4 py-3 text-sm text-[#526B8A] hover:bg-[#F5F7FA]"
              >
                About
              </a>

              <Link
                href="/pricing"
                className="rounded-xl px-4 py-3 text-sm text-[#526B8A] hover:bg-[#F5F7FA]"
              >
                Pricing
              </Link>

              <Link
                href="/auth"
                className="rounded-xl px-4 py-3 text-sm text-[#526B8A] hover:bg-[#F5F7FA]"
              >
                Sign in
              </Link>

            </div>
          </details>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:gap-14 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:pb-32 lg:pt-28">

        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D8DEE8] opacity-70 blur-3xl" />

        <div className="nexora-reveal nexora-delay-1 relative z-10">

          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D8DEE8] bg-white px-3 py-2 text-[10px] font-medium tracking-wide text-[#526B8A] sm:mb-8 sm:px-4 sm:text-sm">
            <span className="nexora-status-dot h-2 w-2 shrink-0 rounded-full bg-[#8298B5]" />
            THE AI ENGINE FOR MODERN BUSINESSES
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.065em] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5.3rem]">
            Make room for
            <br />
            <span className="nexora-gradient-text font-normal italic">
              better work.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#667085] sm:mt-7 sm:text-lg sm:leading-8">
            Less busywork. More big ideas. NEXORA helps marketing and web
            agencies create content, streamline their work, and move their
            clients forward with AI.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">

            <Link
              href="/agency-tools"
              className="nexora-button inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#17263D] px-7 py-4 text-center text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#263B59]"
            >
              Discover AI tools <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href="/content-generator"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#D8DEE8] bg-white px-7 py-4 text-center text-sm font-semibold text-[#17263D] transition hover:bg-[#E9EDF3]"
            >
              Try the content generator <span aria-hidden="true">✳</span>
            </Link>

          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#667085] sm:text-sm">

            <span className="flex items-center gap-2">
              <span className="text-[#526B8A]">✓</span>
              Built for agencies
            </span>

            <span className="flex items-center gap-2">
              <span className="text-[#526B8A]">✓</span>
              Tools in one workspace
            </span>

          </div>
        </div>

        {/* WORKSPACE PREVIEW */}
        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">

          <div className="absolute -right-5 -top-8 h-36 w-36 rounded-full bg-[#D8DEE8] blur-2xl" />
          <div className="absolute -bottom-8 -left-6 h-36 w-36 rounded-full bg-[#E2E8F0] blur-2xl" />

          <div className="nexora-reveal nexora-delay-2 relative rounded-[1.5rem] border border-[#D8DEE8] bg-white p-3 shadow-[0_30px_90px_-45px_rgba(23,38,61,0.28)] sm:rounded-[2rem] sm:p-6">

            <div className="flex items-center justify-between gap-3 border-b border-[#E9EDF3] pb-5">

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#8298B5] sm:text-xs sm:tracking-[0.18em]">
                  YOUR CREATIVE WORKSPACE
                </p>

                <h2 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">
                  Good ideas, moving.
                </h2>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E9EDF3] text-xl text-[#17263D] sm:h-11 sm:w-11">
                ✳
              </div>

            </div>

            <div className="mt-5 rounded-2xl bg-[#F5F7FA] p-3 sm:p-6">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-sm font-semibold">
                  Create something new
                </span>

                <span className="rounded-full bg-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#17263D]">
                  AI workspace
                </span>

              </div>

              <p className="mt-2 text-sm leading-6 text-[#667085]">
                What would you like to work on today?
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">

                {capabilities.map((capability, index) => (
                  <Link
                    key={capability}
                    href={toolLinks[index]}
                    className="nexora-card group rounded-xl border border-[#D8DEE8] bg-white p-3.5 transition hover:-translate-y-1 hover:shadow-md sm:p-4"
                  >

                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9EDF3] text-sm text-[#17263D]">
                      {toolSymbols[index]}
                    </span>

                    <span className="mt-4 block text-sm font-medium leading-5 text-[#17263D]">
                      {capability}
                    </span>

                    <span className="mt-2 block text-xs text-[#526B8A] transition group-hover:text-[#17263D]">
                      Open tool ↗
                    </span>

                  </Link>
                ))}

              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#D8DEE8] p-3 sm:p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#17263D] text-lg text-white">
                ↗
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  Your next idea starts here.
                </p>

                <p className="mt-1 text-xs leading-5 text-[#667085]">
                  Choose a tool and make your next task easier.
                </p>
              </div>

            </div>

            <p className="mt-4 text-center text-xs text-[#8490A1]">
              A preview of the NEXORA experience
            </p>

          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="border-y border-[#D8DEE8] bg-white">

        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">

          <div className="py-2 sm:border-r sm:border-[#D8DEE8] sm:pr-6">
            <p className="text-sm font-semibold">Create with purpose</p>
            <p className="mt-1 text-sm text-[#667085]">
              Start with a goal, not a blank page.
            </p>
          </div>

          <div className="py-2 sm:border-r sm:border-[#D8DEE8] sm:px-6">
            <p className="text-sm font-semibold">Keep work organized</p>
            <p className="mt-1 text-sm text-[#667085]">
              Keep useful work accessible in your workspace.
            </p>
          </div>

          <div className="py-2 sm:pl-6">
            <p className="text-sm font-semibold">Stay focused on growth</p>
            <p className="mt-1 text-sm text-[#667085]">
              Give your team more room for meaningful work.
            </p>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-28 lg:px-12"
      >

        <div className="grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#526B8A]">
              WHAT WE HELP YOU DO
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl md:text-5xl">
              Thoughtful tools.
              <br />
              <span className="font-normal italic text-[#526B8A]">
                Work that moves.
              </span>
            </h2>
          </div>

          <p className="max-w-lg leading-7 text-[#667085] md:justify-self-end">
            Practical AI tools and digital solutions for the people building
            brands, growing businesses, and serving clients every day.
          </p>

        </div>

        <div className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-3">

          {services.map((service) => (
            <article
              key={service.number}
              className="nexora-card group flex min-h-[270px] flex-col rounded-[1.5rem] border border-[#D8DEE8] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg sm:min-h-[290px] sm:p-8"
            >

              <div className="flex items-start justify-between gap-3">

                <span className="text-[10px] font-medium tracking-[0.12em] text-[#8298B5] sm:text-xs sm:tracking-[0.18em]">
                  {service.number} / {service.tag}
                </span>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E9EDF3] text-xl text-[#17263D]">
                  {service.symbol}
                </span>

              </div>

              <h3 className="mt-8 text-2xl font-semibold tracking-tight sm:mt-10">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#667085]">
                {service.description}
              </p>

              <Link
                href={service.href}
                className="mt-7 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#17263D] transition group-hover:gap-3"
              >
                Explore solution <span aria-hidden="true">→</span>
              </Link>

            </article>
          ))}

        </div>
      </section>

      {/* ABOUT / CTA SECTION */}
      <section
        id="about"
        className="px-4 pb-16 sm:px-8 sm:pb-28"
      >

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] bg-[#17263D] px-5 py-10 text-white sm:rounded-[2rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20">

          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-4 -top-12 h-56 w-56 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute bottom-0 right-20 h-52 w-52 rounded-full bg-[#8298B5]/20 blur-3xl" />

          <div className="relative max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A9B8CC]">
              A BETTER WAY TO GET THINGS DONE
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Let AI handle the busywork.
              <span className="block font-normal italic text-[#A9B8CC]">
                You bring the big ideas.
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-white/75">
              Explore the NEXORA toolkit and find a more focused way to create,
              plan, and work.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/agency-tools"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#F5F7FA] px-7 py-4 text-center text-sm font-semibold text-[#17263D] transition hover:bg-white"
              >
                Explore the toolkit <span aria-hidden="true">↗</span>
              </Link>

              <a
                href="mailto:hello@nexora.ai"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact NEXORA
              </a>

            </div>
          </div>
        </div>
      </section>
  
      
{/* FOOTER */}

<footer className="border-t border-[#D8DEE8] px-4 py-8 sm:px-8 lg:px-12">
  <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-4">

    <Link
      href="/"
      className="text-lg font-bold tracking-[-0.06em]"
    >
      NEXORA<span className="text-[#8298B5]">.</span>
    </Link>

    <p className="text-sm text-[#667085]">
      The AI engine for modern businesses.
    </p>

    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#667085]">
      <Link href="/privacy" className="transition hover:text-[#17263D]">
        Privacy Policy
      </Link>

      <Link href="/terms" className="transition hover:text-[#17263D]">
        Terms of Service
      </Link>

      <a
        href="mailto:support.nexoraaiii@gmail.com"
        className="transition hover:text-[#17263D]"
      >
        Contact
      </a>
    </div>

    <p className="text-xs text-[#8490A1]">
      © {new Date().getFullYear()} NEXORA. All rights reserved.
    </p>

  </div>
</footer>
</main>
  );
}