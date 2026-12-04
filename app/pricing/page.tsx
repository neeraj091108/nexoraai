
"use client";

import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Explore AI tools and simplify your everyday work.",
    generations: "15 AI generations / month",
    features: [
      "AI Content Generator",
      "All Agency Tools",
      "Save generated content",
      "Monthly usage tracking",
      "Community support",
    ],
    button: "Get started free",
    href: "/auth",
    featured: false,
  },
  {
    name: "Pro",
    price: "₹249",
    period: "/ month",
    description: "More AI power for agencies ready to grow.",
    generations: "100 AI generations / month",
    features: [
      "Everything in Free",
      "100 monthly AI generations",
      "Content Generator",
      "All Agency Tools",
      "Save generated content",
      "Priority product updates",
    ],
    button: "Coming soon",
    href: "#",
    featured: true,
  },
];

const faqs = [
  {
    question: "What counts as an AI generation?",
    answer:
      "Each successful AI response from the Content Generator or any Agency Tool counts as one generation. Both sections share the same monthly allowance.",
  },
  {
    question: "What happens when I reach my limit?",
    answer:
      "You can continue using NEXORA AI when your monthly allowance resets. Failed AI generations do not consume your allowance.",
  },
  {
    question: "Can I upgrade to Pro?",
    answer:
      "The Pro plan is currently being prepared. Online payments and account upgrades will be introduced in a future update.",
  },
  {
    question: "Does my usage reset every month?",
    answer:
      "Yes. Your monthly generation allowance resets at the beginning of each calendar month.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#F6F5EF] text-[#263B2C]">
      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          NEXORA<span className="text-[#81966F]">.</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="hidden text-sm font-medium text-[#667565] transition hover:text-[#263B2C] sm:block"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full bg-[#263B2C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#38513D]"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-12 text-center lg:px-10 lg:pt-20">
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-[#DCE3D4] bg-[#EAEDE3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#52694E]">
          <span className="h-2 w-2 rounded-full bg-[#81966F]" />
          Simple and transparent pricing
        </div>

        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          The right tools.
          <br />
          <span className="font-serif italic text-[#81966F]">
            The smarter way to grow.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#758173] sm:text-lg">
          Start free and discover what AI can do for your business.
          Upgrade when you need more power.
        </p>
      </section>

      {/* PRICING CARDS */}
      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-20 md:grid-cols-2 lg:px-10">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-[28px] border p-7 sm:p-9 ${
              plan.featured
                ? "border-[#263B2C] bg-[#263B2C] text-white shadow-2xl shadow-[#263B2C]/10"
                : "border-[#E2E4D9] bg-white text-[#263B2C]"
            }`}
          >
            {plan.featured && (
              <span className="absolute right-7 top-7 rounded-full bg-[#DCE8CF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#38513D]">
                Coming soon
              </span>
            )}

            <p
              className={`text-sm font-semibold uppercase tracking-[0.18em] ${
                plan.featured ? "text-[#C3D4B8]" : "text-[#81966F]"
              }`}
            >
              {plan.name}
            </p>

            <div className="mt-7 flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight">
                {plan.price}
              </span>
              <span
                className={`text-sm ${
                  plan.featured ? "text-[#C3D4B8]" : "text-[#929A8D]"
                }`}
              >
                {plan.period}
              </span>
            </div>

            <p
              className={`mt-4 min-h-12 text-sm leading-6 ${
                plan.featured ? "text-[#D4DFD0]" : "text-[#7A8577]"
              }`}
            >
              {plan.description}
            </p>

            <div
              className={`mt-7 rounded-xl px-4 py-3 text-sm font-semibold ${
                plan.featured
                  ? "bg-[#38513D] text-[#E5EEDF]"
                  : "bg-[#F0F2E9] text-[#52694E]"
              }`}
            >
              {plan.generations}
            </div>

            <div className="my-8 h-px bg-current opacity-10" />

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.15em] opacity-70">
              What's included
            </p>

            <ul className="flex-1 space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#81966F]/15 text-xs font-bold text-[#81966F]">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            {plan.featured ? (
              <button
                type="button"
                disabled
                className="mt-9 w-full cursor-not-allowed rounded-full bg-[#DCE8CF] px-6 py-4 text-sm font-bold text-[#38513D] opacity-80"
              >
                Coming soon
              </button>
            ) : (
              <Link
                href={plan.href}
                className="mt-9 block w-full rounded-full bg-[#263B2C] px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-[#38513D]"
              >
                {plan.button}
              </Link>
            )}
          </div>
        ))}
      </section>

      {/* SHARED ALLOWANCE */}
      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-10">
        <div className="rounded-[28px] border border-[#E2E4D9] bg-[#ECEFE5] p-8 text-center sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#81966F]">
            One workspace. One allowance.
          </p>
          <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
            All your AI tools work together.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#758173]">
            Your Content Generator and Agency Tools share one monthly
            generation allowance. Manage everything from your NEXORA
            dashboard.
          </p>
          <Link
            href="/dashboard"
            className="mt-7 inline-flex rounded-full border border-[#263B2C] px-6 py-3 text-sm font-semibold transition hover:bg-[#263B2C] hover:text-white"
          >
            View your dashboard →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 pb-24 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#81966F]">
            Need to know more?
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E2E4D9] border-y border-[#E2E4D9]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">
                {faq.question}
                <span className="text-xl text-[#81966F] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#758173]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E2E4D9] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row lg:px-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            NEXORA<span className="text-[#81966F]">.</span>
          </Link>
          <p className="text-xs text-[#929A8D]">
            © {new Date().getFullYear()} NEXORA AI. All rights reserved.
          </p>
          <Link
            href="/"
            className="text-xs font-medium text-[#667565] hover:text-[#263B2C]"
          >
            Back to home
          </Link>
        </div>
      </footer>
    </main>
  );
}
