
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "AI Marketing",
    description:
      "Create campaigns, content, and marketing workflows with less manual work.",
  },
  {
    number: "02",
    title: "Business Automation",
    description:
      "Automate repetitive tasks so your team can focus on growing your business.",
  },
  {
    number: "03",
    title: "AI Websites",
    description:
      "Build a stronger online presence with modern, conversion-focused websites.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          NEXORA<span className="text-violet-400">.</span>
        </Link>

        <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#about" className="hover:text-white">About</a>
        </div>

        <a
          href="mailto:hello@nexora.ai"
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-violet-200"
        >
          Let&apos;s Talk ↗
        </a>
        <Link
  href="/dashboard"
  className="rounded-full border border-violet-400/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500/20"
>
  Dashboard →
</Link>
      </nav>

      <section className="relative mx-auto max-w-7xl overflow-hidden px-6 pb-28 pt-24 md:pb-36 md:pt-36">
        <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            AI-powered growth for modern businesses
          </div>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
            Work smarter.
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Grow faster.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
            NEXORA helps digital marketing and web agencies simplify
            workflows, automate repetitive tasks, and unlock new
            opportunities with AI.
          </p>


<div className="mt-10 flex flex-col gap-4 sm:flex-row">
  <a
    href="#services"
    className="rounded-full bg-violet-500 px-7 py-4 text-center font-semibold hover:bg-violet-400"
  >
    Explore Solutions →
  </a>

  <Link
    href="/content-generator"
    className="rounded-full bg-white px-7 py-4 text-center font-semibold text-black hover:bg-violet-200"
  >
    AI Content Generator ✨
  </Link>

  <a
    href="mailto:hello@nexora.ai"
    className="rounded-full border border-white/15 px-7 py-4 text-center font-semibold hover:bg-white/5"
  >
    Book a Free Consultation
  </a>
</div>


          <p className="mt-6 text-sm text-zinc-500">
            Built for ambitious agencies and growing businesses.
          </p>
        </div>
      </section>

      <section id="services" className="border-t border-white/10 bg-[#0d0d10]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            What we do
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
            Less busywork. More breakthrough.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            Practical digital services designed to help businesses work
            efficiently and grow with confidence.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-violet-400/50"
              >
                <p className="text-sm text-violet-400">{service.number}</p>
                <h3 className="mt-8 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-400">
                  {service.description}
                </p>
                <a
                  href="mailto:hello@nexora.ai"
                  className="mt-8 inline-block text-sm font-medium text-white hover:text-violet-300"
                >
                  Learn more ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/50 to-zinc-950 p-8 md:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
            Your next chapter starts here
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold md:text-5xl">
            Let AI handle the repetitive. You focus on the extraordinary.
          </h2>
          <a
            href="mailto:hello@nexora.ai"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-semibold text-black hover:bg-violet-200"
          >
            Start a Conversation →
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} NEXORA. All rights reserved.</p>
          <p>The AI engine for modern businesses.</p>
        </div>
      </footer>
    </main>
  );
}
