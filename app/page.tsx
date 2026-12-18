
"use client";

import Link from "next/link";

const services = [
  { icon: "✳", title: "AI Business Strategy", desc: "Understand your market, identify opportunities and create a business growth strategy.", tag: "INTELLIGENCE" },
  { icon: "⌘", title: "Website Creation", desc: "Build your digital presence with professional websites and conversion-focused landing pages.", tag: "WEB PRESENCE" },
  { icon: "◈", title: "Social Media Management", desc: "Plan, create, organise and manage content across your social media channels.", tag: "MARKETING" },
  { icon: "↗", title: "Advertisement Management", desc: "Create campaigns, analyse performance and optimise advertising with your approval.", tag: "ADVERTISING" },
  { icon: "◎", title: "SEO & Search Growth", desc: "Improve your search visibility through content, keyword and SEO recommendations.", tag: "VISIBILITY" },
  { icon: "✎", title: "AI Content Creation", desc: "Generate posts, blogs, emails, advertisements and brand-specific content.", tag: "CREATION" },
  { icon: "♙", title: "Lead Generation", desc: "Find opportunities, organise prospects and build a stronger customer pipeline.", tag: "CUSTOMERS" },
  { icon: "◇", title: "Customer Management", desc: "Keep customer information, interactions and follow-ups organised.", tag: "RELATIONSHIPS" },
  { icon: "ϟ", title: "Business Automation", desc: "Automate repetitive digital tasks and connect your everyday workflows.", tag: "AUTOMATION" },
  { icon: "▥", title: "Analytics & Reporting", desc: "Understand reach, engagement, leads, campaign results and business performance.", tag: "ANALYTICS" },
];

const steps = [
  { n: "01", title: "Introduce your business", desc: "Tell NEXORA what you sell, who your customers are, what makes your brand different and what you want to achieve." },
  { n: "02", title: "AI learns your business", desc: "NEXORA uses your business profile, goals and preferences to develop relevant strategies and recommendations." },
  { n: "03", title: "Build your digital presence", desc: "Get help with your website, brand content, marketing, customer acquisition and online operations." },
  { n: "04", title: "Grow with intelligence", desc: "Monitor performance, receive insights and continuously improve your digital business with AI assistance." },
];

const audiences = [
  ["01", "Startups", "Build your brand and establish your online presence from day one."],
  ["02", "Small Businesses", "Get access to digital business capabilities without building a large team."],
  ["03", "E-commerce Brands", "Improve product marketing, customer acquisition and online growth."],
  ["04", "Marketing Agencies", "Organise workflows and accelerate digital marketing operations."],
  ["05", "Service Businesses", "Reach more customers, generate leads and manage your digital presence."],
  ["06", "Growing Companies", "Bring more of your digital operations into one intelligent workspace."],
];

const faqs = [
  ["What exactly is NEXORA AI?", "NEXORA AI is designed to be an AI-powered business growth and digital operations platform. You provide your business information, and NEXORA helps with your online presence, marketing, automation, customer acquisition and business insights."],
  ["Do I need technical knowledge?", "No. The goal is to make digital business management accessible through a straightforward interface and an AI assistant that understands your business."],
  ["Can NEXORA run advertisements?", "NEXORA is designed to help create, manage and optimise advertising campaigns. Actual publishing and spending should require your permission and the necessary advertising platform connections."],
  ["Will AI manage everything automatically?", "Routine tasks can be automated where integrations and permissions allow. Important actions, such as launching campaigns or changing advertising budgets, should remain under your control."],
  ["What businesses can use NEXORA?", "Startups, small businesses, online stores, service providers, marketing agencies and established companies can all benefit from the platform."],
  ["How do I get started?", "Create an account, introduce your business and start building your business profile. NEXORA's business onboarding experience will guide the process."],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-cyan-400 sm:text-xs">
      <span className="h-px w-8 bg-cyan-400" />
      {children}
    </div>
  );
}

function Orb({ small = false }: { small?: boolean }) {
  return (
    <div className={`orb ${small ? "orb-small" : ""}`}>
      <div className="orb-glow" />
      <div className="orb-ring orb-ring-one" />
      <div className="orb-ring orb-ring-two" />
      <div className="orb-ring orb-ring-three" />
      <div className="orb-core">
        <div className="orb-highlight" />
        <div className="orb-shape" />
      </div>
      <div className="orb-particle particle-one" />
      <div className="orb-particle particle-two" />
      <div className="orb-particle particle-three" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="nexora min-h-screen overflow-hidden bg-[#070B17] text-white">

      {/* NAVIGATION */}
      <nav className="site-nav sticky top-0 z-50 border-b border-white/[0.07] bg-[#070B17]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-12">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="logo-symbol">N</span>
            <span className="text-xl font-black tracking-[0.14em]">NEXORA<span className="text-cyan-400">.</span></span>
          </Link>

          <div className="hidden items-center gap-7 text-xs font-medium text-slate-400 lg:flex">
            <a href="#platform" className="nav-link">Platform</a>
            <a href="#solutions" className="nav-link">Solutions</a>
            <a href="#how" className="nav-link">How it works</a>
            <a href="#about" className="nav-link">About</a>
            <Link href="/pricing" className="nav-link">Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/auth" className="hidden text-sm text-slate-300 hover:text-white sm:block">Log in</Link>
            <Link href="/auth" className="glow-button rounded-lg px-5 py-2.5 text-xs font-bold text-white">
              Get started <span className="ml-1">↗</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section relative flex min-h-[720px] items-center">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-light hero-light-one" />
        <div className="hero-light hero-light-two" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-28">
          <div className="reveal">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">THE INTELLIGENCE BEHIND YOUR BUSINESS</span>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
              YOUR BUSINESS.
              <br />
              <span className="gradient-text">REIMAGINED</span>
              <br />
              BY INTELLIGENCE.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Meet your AI-powered business partner. From building your online presence to managing marketing, advertising and digital operations, NEXORA brings everything together in one intelligent platform.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/auth" className="glow-button inline-flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-sm font-bold text-white">
                Start for free <span>↗</span>
              </Link>
              <a href="#how" className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08]">
                <span className="text-cyan-400">▷</span> Discover NEXORA
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-slate-500">
              <span>✦ One connected platform</span>
              <span>✦ AI-powered operations</span>
              <span>✦ You stay in control</span>
            </div>
          </div>

          <div className="relative flex min-h-[480px] items-center justify-center">
            <Orb />

            <div className="floating-card card-top">
              <span className="text-[10px] tracking-widest text-cyan-300">NEXORA INTELLIGENCE</span>
              <p className="mt-2 text-lg font-bold">Business AI</p>
              <p className="mt-1 text-xs text-slate-400">Understanding your goals</p>
              <div className="mt-3 h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
              </div>
            </div>

            <div className="floating-card card-left">
              <div className="text-xs text-slate-400">DIGITAL PRESENCE</div>
              <div className="mt-2 text-2xl font-bold text-cyan-300">∞</div>
              <div className="text-[10px] text-slate-400">Connected operations</div>
            </div>

            <div className="floating-card card-right">
              <div className="text-xs text-slate-400">AI AUTOMATION</div>
              <div className="mt-2 text-2xl font-bold text-violet-300">24/7</div>
              <div className="text-[10px] text-slate-400">Where supported</div>
            </div>

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] text-cyan-300/70">
              ◇ INTELLIGENCE CORE ◇
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      </section>

      {/* BRAND STATEMENT */}
      <section className="border-b border-white/[0.07] bg-[#0A1020] px-5 py-7">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 text-center text-[10px] font-bold tracking-[0.19em] text-slate-500 sm:text-xs">
          <span>BUSINESS INTELLIGENCE</span>
          <span className="text-cyan-400">✳</span>
          <span>DIGITAL OPERATIONS</span>
          <span className="text-violet-400">✳</span>
          <span>MARKETING AUTOMATION</span>
          <span className="text-cyan-400">✳</span>
          <span>BUSINESS GROWTH</span>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section-pad relative">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div className="reveal">
              <SectionLabel>THE PROBLEM</SectionLabel>
              <h2 className="section-heading">
                YOUR BUSINESS IS ONE.
                <br />
                <span className="muted-gradient">YOUR TOOLS ARE EVERYWHERE.</span>
              </h2>
              <p className="mt-7 max-w-xl leading-8 text-slate-400">
                Building a business online often means managing multiple platforms, hiring different specialists, switching between tools and spending hours coordinating everything.
              </p>
              <p className="mt-4 max-w-xl leading-8 text-slate-400">
                Marketing, websites, advertising, content and customers shouldn't feel like separate businesses. They should work together.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["01", "Too many platforms", "Disconnected digital tools"],
                ["02", "Time-consuming work", "Repetitive everyday tasks"],
                ["03", "Expensive operations", "Multiple services and teams"],
                ["04", "Scattered information", "No central business view"],
              ].map(([n, title, desc]) => (
                <div key={n} className="glass-card rounded-2xl p-5 transition hover:-translate-y-1">
                  <div className="text-xs font-bold text-cyan-400">{n}</div>
                  <h3 className="mt-7 text-base font-bold">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="about" className="relative overflow-hidden bg-[#0B1223] py-24 sm:py-32">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-12">
          <div className="flex min-h-[360px] items-center justify-center">
            <Orb small />
          </div>

          <div className="reveal">
            <SectionLabel>INTRODUCING NEXORA AI</SectionLabel>
            <h2 className="section-heading">
              NOT JUST ANOTHER TOOL.
              <br />
              <span className="gradient-text">YOUR AI BUSINESS PARTNER.</span>
            </h2>
            <p className="mt-7 leading-8 text-slate-400">
              NEXORA starts by understanding your business. You provide your products, services, audience, goals, brand identity and operations. The AI uses that context to help you make better decisions and manage your digital presence.
            </p>
            <p className="mt-5 leading-8 text-slate-400">
              Instead of working with disconnected tools, you get a central AI assistant designed around your business.
            </p>

            <div className="mt-8 space-y-4">
              {["One central business profile", "An AI assistant with business context", "Connected digital workflows", "Human approval for important actions"].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs text-cyan-300">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="section-pad">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>HOW NEXORA WORKS</SectionLabel>
            <h2 className="section-heading">
              FROM BUSINESS IDEA
              <br />
              <span className="gradient-text">TO DIGITAL EXECUTION.</span>
            </h2>
            <p className="mt-6 leading-7 text-slate-400">
              A simple starting point. An intelligent system that grows with your business.
            </p>
          </div>

          <div className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(step => (
              <div key={step.n} className="glass-card group rounded-2xl p-7 transition hover:-translate-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black text-white/10">{step.n}</span>
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
                </div>
                <h3 className="mt-9 text-lg font-bold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{step.desc}</p>
                <div className="mt-7 h-px w-full bg-gradient-to-r from-cyan-400/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="relative bg-[#0A1020] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionLabel>THE NEXORA ECOSYSTEM</SectionLabel>
              <h2 className="section-heading">
                EVERYTHING YOUR
                <br />
                <span className="gradient-text">BUSINESS NEEDS ONLINE.</span>
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-400">
              A connected collection of AI-powered capabilities, designed to support the complete digital side of your business.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <article key={service.title} className="service-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10192B] p-7 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40">
                <div className="service-glow" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/[0.08] text-2xl text-cyan-300 transition group-hover:scale-110">
                      {service.icon}
                    </span>
                    <span className="text-[9px] font-bold tracking-[0.16em] text-slate-500">{service.tag}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold">{service.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-400">{service.desc}</p>
                  <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                    <span>CAPABILITY 0{i + 1}</span>
                    <span className="text-cyan-400 transition group-hover:translate-x-1">↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI COMMAND CENTRE */}
      <section className="section-pad relative overflow-hidden">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>YOUR CENTRAL INTELLIGENCE</SectionLabel>
            <h2 className="section-heading">
              MEET YOUR
              <br />
              <span className="gradient-text">AI COMMAND CENTRE.</span>
            </h2>
            <p className="mt-6 leading-7 text-slate-400">
              One place to communicate with your AI, understand your business and coordinate your digital operations.
            </p>
          </div>

          <div className="command-window mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#0B1324] shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="logo-symbol !h-8 !w-8 !text-sm">N</span>
                <div>
                  <p className="text-sm font-bold">NEXORA AI</p>
                  <p className="text-[10px] text-cyan-300">BUSINESS ASSISTANT</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-300">● CONCEPT PREVIEW</span>
            </div>

            <div className="grid min-h-[420px] md:grid-cols-[200px_1fr]">
              <aside className="hidden border-r border-white/[0.07] p-4 md:block">
                <p className="mb-5 text-[9px] tracking-widest text-slate-500">YOUR BUSINESS</p>
                {["Overview", "AI Assistant", "Marketing", "Website", "Advertising", "Customers", "Analytics", "Settings"].map((item, i) => (
                  <div key={item} className={`mb-2 rounded-lg px-3 py-2.5 text-xs ${i === 1 ? "bg-cyan-400/10 text-cyan-300" : "text-slate-500"}`}>
                    {["◫", "✳", "◈", "⌘", "↗", "♙", "▥", "⚙"][i]}　{item}
                  </div>
                ))}
              </aside>

              <div className="flex flex-col p-5 sm:p-8">
                <div>
                  <p className="text-xs text-cyan-300">YOUR AI BUSINESS PARTNER</p>
                  <h3 className="mt-3 text-2xl font-bold">Let's grow your business.</h3>
                  <p className="mt-2 text-sm text-slate-400">Your business context. Your goals. One intelligent assistant.</p>
                </div>

                <div className="mt-8 self-start rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                    <span>✳</span> NEXORA AI
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">
                    I can help you develop your marketing strategy, build your online presence, organise your leads and understand your business performance. What would you like to work on?
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Create a marketing plan", "Improve my website", "Generate leads", "Analyse performance"].map(item => (
                    <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-2 text-[10px] text-cyan-200">{item} ↗</span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111C30] p-3">
                  <span className="text-xs text-slate-500">Ask anything about your business...</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600">↑</span>
                </div>
                <p className="mt-3 text-center text-[9px] text-slate-600">Illustrative interface preview · Not a live AI conversation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTOMATION */}
      <section className="relative overflow-hidden bg-[#0A1020] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-12">
          <div>
            <SectionLabel>INTELLIGENCE MEETS EXECUTION</SectionLabel>
            <h2 className="section-heading">
              AI DOES THE WORK.
              <br />
              <span className="gradient-text">YOU STAY IN CONTROL.</span>
            </h2>
            <p className="mt-7 leading-8 text-slate-400">
              NEXORA is designed around a hybrid AI model. It can automate routine work, monitor operations and recommend improvements, while keeping you in control of important business decisions.
            </p>
            <Link href="/auth" className="glow-button mt-9 inline-flex rounded-xl px-7 py-4 text-sm font-bold">
              Experience NEXORA ↗
            </Link>
          </div>

          <div className="space-y-4">
            {[
              ["01", "AUTOMATED ROUTINE TASKS", "Organise content, prepare reports and manage repetitive workflows where supported.", "cyan"],
              ["02", "INTELLIGENT RECOMMENDATIONS", "Identify opportunities and suggest better ways to grow your business.", "violet"],
              ["03", "APPROVAL-BASED EXECUTION", "Review important actions such as ad launches, publishing and budget changes before they happen.", "cyan"],
            ].map(([n, title, desc, color]) => (
              <div key={n} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${color === "cyan" ? "border-cyan-400/30 text-cyan-300" : "border-violet-400/30 text-violet-300"}`}>{n}</span>
                  <div>
                    <h3 className="text-xs font-bold tracking-wider">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <SectionLabel>BUILT FOR AMBITION</SectionLabel>
            <h2 className="section-heading">
              WHATEVER YOU BUILD.
              <br />
              <span className="gradient-text">BUILD IT WITH INTELLIGENCE.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-400">
              Whether you're starting from zero or managing an established company, NEXORA is designed to support your digital business journey.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(([n, title, desc]) => (
              <div key={n} className="glass-card rounded-2xl p-6 transition hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400">{n}</span>
                  <span className="text-lg text-violet-300">◇</span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NEXORA */}
      <section className="bg-[#0A1020] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-12">
          <div>
            <SectionLabel>WHY NEXORA</SectionLabel>
            <h2 className="section-heading">
              LESS COMPLEXITY.
              <br />
              <span className="gradient-text">MORE INTELLIGENCE.</span>
            </h2>
            <p className="mt-7 max-w-xl leading-8 text-slate-400">
              Your business information, digital strategy and operations should work together. NEXORA aims to make that possible through a single AI-powered environment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["01", "Connected", "A unified business workspace"],
              ["02", "Contextual", "AI that understands your business"],
              ["03", "Intelligent", "Insights and recommendations"],
              ["04", "Controlled", "You approve important actions"],
            ].map(([n, title, desc]) => (
              <div key={n} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <p className="text-xs text-cyan-400">{n}</p>
                <h3 className="mt-7 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="section-pad">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <SectionLabel>GET STARTED WITH NEXORA</SectionLabel>
            <h2 className="section-heading">
              YOUR GROWTH.
              <br />
              <span className="gradient-text">YOUR CHOICE.</span>
            </h2>
            <p className="mt-6 text-slate-400">Explore the plans designed for your business journey.</p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
            <div className="glass-card rounded-2xl p-8">
              <p className="text-xs font-bold tracking-widest text-slate-400">FREE PLAN</p>
              <h3 className="mt-5 text-4xl font-black">₹0</h3>
              <p className="mt-3 text-sm text-slate-400">Start exploring NEXORA and its available tools.</p>
              <Link href="/auth" className="mt-8 block rounded-xl border border-white/15 py-3 text-center text-sm font-bold hover:bg-white/[0.06]">
                Start for free →
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-[#14243C] to-[#17152F] p-8 shadow-[0_0_45px_rgba(34,211,238,0.08)]">
              <span className="absolute right-5 top-5 rounded-full bg-cyan-400/15 px-3 py-1 text-[9px] font-bold tracking-widest text-cyan-300">PRO</span>
              <p className="text-xs font-bold tracking-widest text-cyan-300">PRO PLAN</p>
              <h3 className="mt-5 text-4xl font-black">Explore Pro</h3>
              <p className="mt-3 text-sm text-slate-400">Discover additional capabilities for your business.</p>
              <Link href="/pricing" className="mt-8 block rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3 text-center text-sm font-bold text-white">
                Explore Pro plans →
              </Link>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-slate-600">See the pricing page for current plan details and availability.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0A1020] py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="text-center">
            <SectionLabel>QUESTIONS & ANSWERS</SectionLabel>
            <h2 className="section-heading">GET TO KNOW <span className="gradient-text">NEXORA.</span></h2>
          </div>

          <div className="mt-12 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="faq-item group rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                  {question}
                  <span className="text-xl text-cyan-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-28 text-center sm:py-36">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="relative mx-auto max-w-4xl">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-3xl text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.15)]">✳</div>
          <SectionLabel>THE NEXT ERA STARTS HERE</SectionLabel>
          <h2 className="text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl">
            YOUR BUSINESS DESERVES
            <br />
            <span className="gradient-text">AN INTELLIGENT FUTURE.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl leading-8 text-slate-400">
            Stop thinking about disconnected tools. Start building a business powered by intelligence.
          </p>
          <Link href="/auth" className="glow-button mt-10 inline-flex items-center gap-3 rounded-xl px-9 py-4 text-sm font-bold text-white">
            Start your NEXORA journey <span>↗</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#050914] px-5 py-12 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-2">
                <span className="logo-symbol">N</span>
                <span className="text-xl font-black tracking-widest">NEXORA.</span>
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-500">
                The AI engine for modern businesses. One intelligence for your digital world.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-white">PLATFORM</h3>
              <div className="mt-5 space-y-3 text-sm text-slate-500">
                <a className="block hover:text-cyan-300" href="#solutions">Solutions</a>
                <a className="block hover:text-cyan-300" href="#how">How it works</a>
                <Link className="block hover:text-cyan-300" href="/agency-tools">AI Tools</Link>
                <Link className="block hover:text-cyan-300" href="/pricing">Pricing</Link>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-white">GET STARTED</h3>
              <div className="mt-5 space-y-3 text-sm text-slate-500">
                <Link className="block hover:text-cyan-300" href="/auth">Create account</Link>
                <Link className="block hover:text-cyan-300" href="/auth">Sign in</Link>
                <a className="block hover:text-cyan-300" href="mailto:support.nexoraaiii@gmail.com">Contact support</a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-white">OUR VISION</h3>
              <p className="mt-5 text-sm leading-7 text-slate-500">
                Making intelligent digital business management accessible to businesses of every size.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-slate-600 sm:flex-row">
            <p>© {new Date().getFullYear()} NEXORA AI. All rights reserved.</p>
            <p>Built for the future of business.</p>
          </div>
        </div>
      </footer>

      {/* ANIMATIONS AND DESIGN SYSTEM */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        .nexora { font-family: Arial, Helvetica, sans-serif; }
        .section-pad { padding: 105px 20px; }
        .section-heading {
          font-size: clamp(34px, 4.3vw, 56px);
          font-weight: 900;
          line-height: 1.12;
          letter-spacing: -0.055em;
        }
        .gradient-text {
          background: linear-gradient(100deg, #65E8F9 0%, #728DFF 48%, #C084FC 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .muted-gradient {
          background: linear-gradient(100deg, #8295B5, #A9AFC8);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .logo-symbol {
          display: flex;
          height: 38px;
          width: 38px;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: linear-gradient(135deg, #22D3EE, #6366F1, #A855F7);
          font-size: 21px;
          font-weight: 900;
          color: white;
          box-shadow: 0 0 24px #6366F144;
        }
        .glow-button {
          background: linear-gradient(110deg, #087DCA, #5365E8 55%, #9333EA);
          box-shadow: 0 8px 30px #4F65D52B;
          transition: transform .3s, box-shadow .3s;
        }
        .glow-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 38px #4F65D566;
        }
        .nav-link { transition: color .2s; }
        .nav-link:hover { color: #67E8F9; }
        .hero-section { background: radial-gradient(ellipse at 75% 45%, #16264B 0%, #0A1022 36%, #070B17 75%); }
        .hero-grid {
          background-image: linear-gradient(#8AA8FF0A 1px, transparent 1px), linear-gradient(90deg, #8AA8FF0A 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }
        .hero-light {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
        }
        .hero-light-one { top: 10%; right: 10%; background: #3155C833; animation: ambient 9s ease-in-out infinite alternate; }
        .hero-light-two { bottom: 5%; left: 15%; background: #7527A522; animation: ambient 12s ease-in-out infinite alternate-reverse; }
        .orb {
          position: relative;
          display: flex;
          height: 400px;
          width: 400px;
          align-items: center;
          justify-content: center;
          animation: float 6s ease-in-out infinite;
        }
        .orb-small { transform: scale(.83); }
        .orb-glow {
          position: absolute;
          inset: 15%;
          border-radius: 50%;
          background: linear-gradient(135deg, #06B6D4, #635BFF, #A855F7);
          filter: blur(65px);
          opacity: .55;
          animation: pulse 5s ease-in-out infinite;
        }
        .orb-ring {
          position: absolute;
          border: 1px solid #83DDFD38;
          border-radius: 50%;
        }
        .orb-ring-one { inset: 5%; transform: rotateX(65deg) rotate(-25deg); animation: orbit 14s linear infinite; }
        .orb-ring-two { inset: 13%; transform: rotateY(65deg) rotate(35deg); border-color: #A78BFA55; animation: orbit-reverse 18s linear infinite; }
        .orb-ring-three { inset: 22%; transform: rotateX(75deg) rotate(70deg); animation: orbit 20s linear infinite; }
        .orb-core {
          position: relative;
          height: 195px;
          width: 195px;
          overflow: hidden;
          border: 1px solid #C4F4FF80;
          border-radius: 44% 56% 52% 48%;
          background: linear-gradient(140deg, #B5F9FF 0%, #22B8E8 20%, #4259DB 55%, #A44CE5 85%, #DBB4FF 100%);
          box-shadow: inset -25px -25px 50px #160F6D88, inset 18px 15px 45px #FFFFFF90, 0 0 65px #4B8AFF66;
          animation: morph 9s ease-in-out infinite;
        }
        .orb-highlight {
          position: absolute;
          top: 12%;
          left: 15%;
          height: 65px;
          width: 100px;
          border-radius: 50%;
          background: #FFFFFFA8;
          filter: blur(17px);
          transform: rotate(-30deg);
        }
        .orb-shape {
          position: absolute;
          inset: 22%;
          border: 1px solid #FFFFFF80;
          border-radius: 40% 60% 60% 40%;
          transform: rotate(45deg);
          box-shadow: 0 0 30px #C7EFFF55;
        }
        .orb-particle {
          position: absolute;
          height: 7px;
          width: 7px;
          border-radius: 50%;
          background: #8CF5FF;
          box-shadow: 0 0 16px 4px #60D8FF88;
        }
        .particle-one { top: 12%; left: 30%; }
        .particle-two { bottom: 18%; right: 12%; background: #C4A5FF; }
        .particle-three { top: 40%; right: 2%; height: 5px; width: 5px; }
        .floating-card {
          position: absolute;
          z-index: 2;
          border: 1px solid #FFFFFF1B;
          border-radius: 15px;
          background: #101C34D9;
          padding: 15px 18px;
          box-shadow: 0 15px 50px #00000040;
          backdrop-filter: blur(18px);
          animation: cardfloat 5s ease-in-out infinite;
        }
        .card-top { top: 5%; left: -2%; }
        .card-left { bottom: 12%; left: 0; animation-delay: -2s; }
        .card-right { right: -1%; bottom: 22%; animation-delay: -3.5s; }
        .glass-card {
          border: 1px solid #FFFFFF12;
          background: linear-gradient(145deg, #FFFFFF09, #FFFFFF03);
          backdrop-filter: blur(12px);
        }
        .service-glow {
          position: absolute;
          top: -100px;
          right: -100px;
          height: 200px;
          width: 200px;
          border-radius: 50%;
          background: #22D3EE;
          filter: blur(90px);
          opacity: 0;
          transition: opacity .5s;
        }
        .service-card:hover .service-glow { opacity: .13; }
        .reveal { animation: reveal .9s ease both; }
        .faq-item summary::-webkit-details-marker { display: none; }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
        @keyframes cardfloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @keyframes pulse { 0%,100% { opacity: .4; transform: scale(.9); } 50% { opacity: .8; transform: scale(1.12); } }
        @keyframes orbit { from { transform: rotateX(65deg) rotate(0deg); } to { transform: rotateX(65deg) rotate(360deg); } }
        @keyframes orbit-reverse { from { transform: rotateY(65deg) rotate(360deg); } to { transform: rotateY(65deg) rotate(0deg); } }
        @keyframes morph { 0%,100% { border-radius: 44% 56% 52% 48%; } 50% { border-radius: 55% 45% 43% 57%; } }
        @keyframes ambient { from { transform: translate(0,0) scale(1); } to { transform: translate(50px,30px) scale(1.2); } }
        @keyframes reveal { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .section-pad { padding: 75px 20px; }
          .orb { transform: scale(.78); margin: -35px 0; }
          .orb-small { transform: scale(.7); }
          .floating-card { padding: 11px 12px; }
          .card-top { left: 0; }
          .card-right { right: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
