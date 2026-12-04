
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  getBusinessMetrics,
  type DashboardMetrics,
} from "@/lib/business-metrics";

type Period = "7" | "30" | "90";

type UsageSummary = {
  plan: "free" | "pro";
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
};

const periods: Record<
  Period,
  {
    cpl: string;
    cac: string;
    roas: string;
    conversion: string;
    chart: number[];
  }
> = {
  "7": {
    cpl: "₹578",
    cac: "₹3,700",
    roas: "4.1x",
    conversion: "15.6%",
    chart: [28, 35, 30, 46, 42, 61, 74],
  },
  "30": {
    cpl: "₹552",
    cac: "₹3,800",
    roas: "4.2x",
    conversion: "14.5%",
    chart: [30, 38, 34, 46, 43, 55, 49, 64, 59, 72, 67, 84],
  },
  "90": {
    cpl: "₹563",
    cac: "₹3,843",
    roas: "4.0x",
    conversion: "14.7%",
    chart: [24, 32, 29, 40, 37, 49, 46, 58, 53, 69, 64, 81],
  },
};

const channels = [
  {
    name: "Google Ads",
    type: "Paid search",
    spend: "₹28,000",
    leads: 48,
    customers: 8,
    revenue: "₹2.10L",
    width: "82%",
  },
  {
    name: "Meta Ads",
    type: "Paid social",
    spend: "₹24,000",
    leads: 42,
    customers: 5,
    revenue: "₹1.32L",
    width: "68%",
  },
  {
    name: "Organic search",
    type: "SEO",
    spend: "₹8,000",
    leads: 21,
    customers: 4,
    revenue: "₹98,000",
    width: "42%",
  },
  {
    name: "Direct & referrals",
    type: "Other",
    spend: "₹8,400",
    leads: 13,
    customers: 1,
    revenue: "₹42,000",
    width: "24%",
  },
];

const campaigns = [
  {
    name: "Search — High Intent",
    channel: "Google Ads",
    spend: "₹16,000",
    leads: 29,
    customers: 5,
    status: "Active",
  },
  {
    name: "Lead Generation — Core",
    channel: "Meta Ads",
    spend: "₹14,500",
    leads: 25,
    customers: 3,
    status: "Active",
  },
  {
    name: "Brand Search",
    channel: "Google Ads",
    spend: "₹7,000",
    leads: 12,
    customers: 2,
    status: "Active",
  },
];

const funnel = [
  { name: "Website visitors", count: 8420, width: "100%" },
  { name: "New leads", count: 124, width: "68%" },
  { name: "Qualified leads", count: 78, width: "48%" },
  { name: "Sales opportunities", count: 34, width: "30%" },
  { name: "New customers", count: 18, width: "18%" },
];

const navGroups = [
  {
    title: "BUSINESS",
    items: [
      { name: "Overview", href: "/dashboard", icon: "▦" },
      { name: "Leads & sales", href: "/dashboard#leads", icon: "♧" },
      { name: "Campaigns", href: "/dashboard#campaigns", icon: "◉" },
      { name: "Analytics", href: "/dashboard#analytics", icon: "▥" },
    ],
  },
  {
    title: "AI WORKSPACE",
    items: [
      { name: "Content generator", href: "/content-generator", icon: "✳" },
      { name: "Agency tools", href: "/agency-tools", icon: "⌘" },
      { name: "Saved history", href: "/history", icon: "◷" },
      { name: "Pricing", href: "/pricing", icon: "₹" },
    ],
  },
];

function MetricCard({
  label,
  value,
  change,
  icon,
  note,
}: {
  label: string;
  value: string;
  change: string;
  icon: string;
  note: string;
}) {
  return (
    <article className="min-w-0 rounded-2xl border border-[#D8DEE8] bg-white p-4 transition hover:border-[#8298B5] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[#667085]">{label}</p>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9EDF3] text-lg text-[#526B8A]">
          {icon}
        </span>
      </div>

      <p className="mt-5 break-words text-2xl font-semibold tracking-tight text-[#17263D] sm:text-3xl">
        {value}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#E8F4EC] px-2 py-1 text-xs font-semibold text-[#267647]">
          ↗ {change}
        </span>
        <span className="text-xs text-[#8490A1]">vs previous period</span>
      </div>

      <p className="mt-3 text-xs leading-5 text-[#8490A1]">{note}</p>
    </article>
  );
}

export default function DashboardPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [period, setPeriod] = useState<Period>("30");
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [metricsError, setMetricsError] = useState("");
  const [usage, setUsage] = useState<UsageSummary | null>(null);
  const [usageLoading, setUsageLoading] = useState(true);
  const [usageError, setUsageError] = useState("");

  const loadUsage = useCallback(async (userId: string) => {
    setUsageLoading(true);
    setUsageError("");

    try {
      const now = new Date();

      // The quota database uses UTC calendar months.
      const monthStart = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
      )
        .toISOString()
        .slice(0, 10);

      const [subscriptionResult, usageResult] = await Promise.all([
        supabase
          .from("user_subscriptions")
          .select("plan, status")
          .eq("user_id", userId)
          .maybeSingle(),

        supabase
          .from("usage_tracking")
          .select("generations_used")
          .eq("user_id", userId)
          .eq("month_start", monthStart)
          .maybeSingle(),
      ]);

      if (subscriptionResult.error) {
        throw subscriptionResult.error;
      }

      if (usageResult.error) {
        throw usageResult.error;
      }

      const isPro =
        subscriptionResult.data?.plan === "pro" &&
        subscriptionResult.data?.status === "active";

      const limit = isPro ? 100 : 15;
      const used = usageResult.data?.generations_used ?? 0;

      const resetDate = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)
      );

      setUsage({
        plan: isPro ? "pro" : "free",
        used,
        limit,
        remaining: Math.max(0, limit - used),
        resetsAt: resetDate.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }),
      });
    } catch (error) {
      console.error("Failed to load AI usage:", error);
      setUsageError("Could not load your AI usage.");
    } finally {
      setUsageLoading(false);
    }
  }, []);


  // Load business metrics when the reporting period changes.
  useEffect(() => {
    let active = true;

    async function loadMetrics() {
      setMetricsLoading(true);
      setMetricsError("");

      try {
        const result = await getBusinessMetrics(Number(period));

        if (active) {
          setMetrics(result);
        }
      } catch (error) {
        console.error("Failed to load business metrics:", error);

        if (active) {
          setMetricsError(
            "Could not load business data. Check your Supabase tables, permissions, and connection."
          );
        }
      } finally {
        if (active) {
          setMetricsLoading(false);
        }
      }
    }

    loadMetrics();

    return () => {
      active = false;
    };
  }, [period]);

  // Verify the user's Supabase session.
  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error || !data.session) {
        router.replace("/auth");
        return;
      }

      setEmail(data.session.user.email ?? "");
      void loadUsage(data.session.user.id);
      setLoading(false);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      if (!session) {
        router.replace("/auth");
        return;
      }

      setEmail(session.user.email ?? "");
      void loadUsage(session.user.id);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router, loadUsage]);

  async function handleSignOut() {
    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setSigningOut(false);
      window.alert("Unable to sign out. Please try again.");
      return;
    }

    router.replace("/auth");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#D8DEE8] border-t-[#17263D]" />
          <p className="mt-4 text-sm text-[#667085]">
            Preparing your workspace...
          </p>
        </div>
      </main>
    );
  }

  const data = periods[period];

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatNumber = (amount: number) =>
    new Intl.NumberFormat("en-IN").format(amount);

  const liveRevenue = metrics ? formatCurrency(metrics.revenue) : "—";
  const liveLeads = metrics ? formatNumber(metrics.leads) : "—";
  const liveCustomers = metrics
    ? formatNumber(metrics.newCustomers)
    : "—";
  const liveAdSpend = metrics ? formatCurrency(metrics.adSpend) : "—";

  const firstName =
    email.split("@")[0]?.split(/[._-]/)[0] || "there";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F7FA] text-[#2D3542] lg:flex">

      {/* SIDEBAR */}
      <aside className="z-20 flex w-full min-w-0 shrink-0 flex-col bg-[#17263D] text-white lg:sticky lg:top-0 lg:h-screen lg:w-[250px] lg:overflow-y-auto lg:overscroll-contain">

        {/* Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
          <Link href="/" className="text-2xl font-bold tracking-[-0.07em]">
            NEXORA<span className="text-[#A9B8CC]">.</span>
          </Link>

          <span className="rounded-full border border-white/15 px-2 py-1 text-[9px] uppercase tracking-wider text-[#A9B8CC]">
            Analytics
          </span>
        </div>

        {/* Navigation */}
        <div className="px-3 pt-3 sm:pt-5">
          {navGroups.map((group) => (
            <div key={group.title} className="mb-3 lg:mb-6">
              <p className="mb-2 hidden px-3 text-[10px] font-semibold tracking-[0.2em] text-[#A9B8CC] lg:block">
                {group.title}
              </p>

              <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs transition sm:text-sm lg:gap-3 lg:py-3 ${
                      item.name === "Overview"
                        ? "bg-white font-semibold text-[#17263D]"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-base sm:h-8 sm:w-8 sm:text-lg">
                      {item.icon}
                    </span>

                    <span>{item.name}</span>

                    {item.name === "Overview" && (
                      <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-[#8298B5] lg:block" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Sidebar callout - desktop */}
        <div className="mt-auto hidden p-4 lg:block">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <p className="text-xs font-semibold text-[#D8DEE8]">
              Make better decisions.
            </p>

            <p className="mt-2 text-xs leading-5 text-white/55">
              Track your growth and create your next campaign with AI.
            </p>

            <Link
              href="/agency-tools"
              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#A9B8CC]"
            >
              Explore AI tools ↗
            </Link>
          </div>
        </div>

        {/* Account section */}
        <div className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8298B5] text-sm font-bold text-[#17263D]">
              {firstName.slice(0, 1).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-white">Your account</p>
              <p className="truncate text-[11px] text-white/55">{email}</p>
            </div>

            <button
              onClick={handleSignOut}
              disabled={signingOut}
              title="Sign out"
              aria-label="Sign out"
              className="shrink-0 rounded-lg px-2 py-2 text-lg text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-50"
            >
              {signingOut ? "…" : "↪"}
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <section className="min-w-0 w-full flex-1">

        {/* HEADER */}
        <header className="flex flex-col gap-3 border-b border-[#D8DEE8] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div>
            <p className="text-xs text-[#8490A1]">Business / Overview</p>
            <h1 className="mt-1 text-lg font-semibold text-[#17263D]">
              Business performance
            </h1>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-[#8490A1] sm:hidden">
              Reporting period
            </span>

            <select
              aria-label="Reporting period"
              value={period}
              onChange={(event) => setPeriod(event.target.value as Period)}
              className="w-full max-w-[170px] rounded-xl border border-[#D8DEE8] bg-white px-3 py-2.5 text-sm font-medium text-[#17263D] outline-none focus:border-[#8298B5] sm:w-auto"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="mx-auto max-w-[1600px] space-y-6 px-4 py-5 sm:space-y-8 sm:px-8 sm:py-9 lg:px-10">

          {/* DEMO NOTICE */}
          <div className="flex flex-col gap-3 rounded-xl border border-[#D8DEE8] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9EDF3] text-[#526B8A]">
                i
              </span>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#17263D]">
                  Preview dashboard · Demo data
                </p>

                <p className="mt-1 text-xs leading-5 text-[#667085]">
                  Example figures only. Connect your analytics, advertising,
                  and sales data before using these numbers for decisions.
                </p>
              </div>
            </div>

            <span className="w-fit shrink-0 rounded-full bg-[#E9EDF3] px-3 py-1.5 text-xs font-medium text-[#526B8A]">
              Sample workspace
            </span>
          </div>

          {/* AI USAGE */}
          <section className="rounded-2xl border border-[#D8DEE8] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                  AI WORKSPACE
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                  Monthly AI usage
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Your Content Generator and Agency Tools share this allowance.
                </p>
              </div>

              {usage && (
                <span className="rounded-full bg-[#E9EDF3] px-3 py-1.5 text-xs font-semibold uppercase text-[#526B8A]">
                  {usage.plan} plan
                </span>
              )}
            </div>

            {usageLoading ? (
              <p className="mt-6 text-sm text-[#8490A1]">
                Loading your AI usage...
              </p>
            ) : usageError ? (
              <p role="alert" className="mt-6 text-sm text-red-600">
                {usageError}
              </p>
            ) : usage ? (
              <>
                <div className="mt-7 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-3xl font-semibold tracking-tight text-[#17263D]">
                      {usage.used} / {usage.limit}
                    </p>
                    <p className="mt-1 text-xs text-[#8490A1]">
                      Generations used this month
                    </p>
                  </div>

                  <p className="text-sm font-medium text-[#267647]">
                    {usage.remaining} remaining
                  </p>
                </div>

                <div
                  className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#E9EDF3]"
                  role="progressbar"
                  aria-valuenow={usage.used}
                  aria-valuemin={0}
                  aria-valuemax={usage.limit}
                  aria-label="Monthly AI generation usage"
                >
                  <div
                    className="h-full rounded-full bg-[#8298B5] transition-all"
                    style={{
                      width: `${Math.min(
                        (usage.used / usage.limit) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-[#8490A1]">
                  <span>Monthly allowance: {usage.limit}</span>
                  <span>Resets: {usage.resetsAt}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/content-generator"
                    className="rounded-full bg-[#17263D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#263B59]"
                  >
                    Create content
                  </Link>

                  <Link
                    href="/agency-tools"
                    className="rounded-full border border-[#D8DEE8] px-5 py-2.5 text-xs font-semibold text-[#17263D] hover:bg-[#F5F7FA]"
                  >
                    Open agency tools
                  </Link>
                </div>
              </>
            ) : null}
          </section>

          {/* GREETING */}
          <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8298B5] sm:text-[11px] sm:tracking-[0.22em]">
                YOUR BUSINESS AT A GLANCE
              </p>

              <h2 className="mt-3 break-words text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                Welcome back,{" "}
                <span className="text-[#526B8A]">{firstName}.</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#667085]">
                Track growth, understand where your leads come from, and see
                how marketing performance connects to customers and revenue.
              </p>
            </div>

            <Link
              href="/content-generator"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#17263D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263B59] sm:w-fit"
            >
              <span>+</span> Create with AI
            </Link>
          </section>

          {/* TOP METRICS */}
          <section id="analytics" className="scroll-mt-5">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#17263D]">
                  Growth overview
                </h2>

                <p className="mt-1 text-xs text-[#8490A1]">
                  Headline performance for the selected period
                </p>
              </div>

              <span className="text-xs text-[#8490A1]">
                {period === "7"
                  ? "7-day view"
                  : period === "30"
                    ? "30-day view"
                    : "90-day view"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
              <MetricCard
                label="Revenue"
                value={liveRevenue}
                change={metricsLoading ? "Loading" : "Live data"}
                icon="₹"
                note="Recorded revenue transactions"
              />

              <MetricCard
                label="New leads"
                value={liveLeads}
                change={metricsLoading ? "Loading" : "Live data"}
                icon="♧"
                note="Leads created during this period"
              />

              <MetricCard
                label="New customers"
                value={liveCustomers}
                change={metricsLoading ? "Loading" : "Live data"}
                icon="◎"
                note="Customer records created during this period"
              />

              <MetricCard
                label="Advertising spend"
                value={liveAdSpend}
                change={metricsLoading ? "Loading" : "Live data"}
                icon="↗"
                note="Recorded advertising spend"
              />
            </div>
          </section>

          {/* METRICS ERROR */}
          {metricsError && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {metricsError}
            </p>
          )}

          {/* PERFORMANCE AND EFFICIENCY */}
          <section className="grid min-w-0 gap-5 xl:grid-cols-[1.5fr_0.8fr]">

            {/* PERFORMANCE CHART */}
            <article className="min-w-0 rounded-2xl border border-[#D8DEE8] bg-white p-4 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                    PERFORMANCE TREND
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                    Business growth
                  </h2>

                  <p className="mt-1 text-sm text-[#667085]">
                    Illustrative trend across the selected period
                  </p>
                </div>

                <span className="rounded-full border border-[#D8DEE8] px-3 py-1.5 text-xs text-[#526B8A]">
                  {period} days
                </span>
              </div>

              <div className="mt-7">
                <div className="flex justify-between gap-2 text-[9px] text-[#8490A1] sm:text-[10px]">
                  <span>LOWER</span>
                  <span>RELATIVE PERFORMANCE</span>
                  <span>HIGHER</span>
                </div>

                <div className="mt-3 flex h-36 items-end gap-1.5 border-b border-l border-[#E9EDF3] px-2 pb-0 pt-3 sm:h-52 sm:gap-3 sm:px-3">
                  {data.chart.map((height, index) => (
                    <div
                      key={`${period}-${index}`}
                      className="group relative flex h-full min-w-0 flex-1 items-end"
                    >
                      <div
                        title={`Illustrative trend point ${index + 1}`}
                        style={{ height: `${height}%` }}
                        className="w-full rounded-t-md bg-[#8298B5]/75 transition group-hover:bg-[#17263D]"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-[#8490A1]">
                  <span>Period start</span>
                  <span>Period end</span>
                </div>

                <p className="mt-4 text-xs leading-5 text-[#8490A1]">
                  This is a visual demo, not a measured revenue chart. A live
                  version will plot dated data from your connected sources.
                </p>
              </div>
            </article>

            {/* MARKETING EFFICIENCY */}
            <article className="min-w-0 rounded-2xl border border-[#D8DEE8] bg-white p-4 sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                MARKETING EFFICIENCY
              </p>

              <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                Spend & return
              </h2>

              <p className="mt-1 text-sm text-[#667085]">
                Example efficiency metrics
              </p>

              <div className="mt-6 space-y-4 sm:space-y-5">
                <div className="rounded-xl bg-[#F5F7FA] p-4">
                  <p className="text-xs text-[#667085]">
                    Cost per lead (CPL)
                  </p>

                  <p className="mt-2 text-2xl font-semibold text-[#17263D]">
                    {data.cpl}
                  </p>

                  <p className="mt-1 text-xs text-[#8490A1]">
                    Ad spend ÷ leads
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5F7FA] p-4">
                  <p className="text-xs text-[#667085]">
                    Customer acquisition cost
                  </p>

                  <p className="mt-2 text-2xl font-semibold text-[#17263D]">
                    {data.cac}
                  </p>

                  <p className="mt-1 text-xs text-[#8490A1]">
                    Illustrative spend ÷ new customers
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-xl border border-[#D8DEE8] p-3 sm:p-3.5">
                    <p className="text-xs text-[#667085]">ROAS</p>

                    <p className="mt-2 text-xl font-semibold text-[#17263D]">
                      {data.roas}
                    </p>

                    <p className="mt-1 text-[10px] text-[#8490A1]">
                      Revenue ÷ ad spend
                    </p>
                  </div>

                  <div className="min-w-0 rounded-xl border border-[#D8DEE8] p-3 sm:p-3.5">
                    <p className="text-xs text-[#667085]">
                      Lead conversion
                    </p>

                    <p className="mt-2 text-xl font-semibold text-[#17263D]">
                      {data.conversion}
                    </p>

                    <p className="mt-1 text-[10px] text-[#8490A1]">
                      Customers ÷ leads
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </section>

          {/* LEAD FUNNEL */}
          <section
            id="leads"
            className="grid min-w-0 scroll-mt-5 gap-5 xl:grid-cols-[0.9fr_1.1fr]"
          >
            <article className="min-w-0 rounded-2xl border border-[#D8DEE8] bg-white p-4 sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                  SALES FUNNEL
                </p>

                <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                  From visitor to customer
                </h2>

                <p className="mt-1 text-sm text-[#667085]">
                  Find where potential customers drop off.
                </p>
              </div>

              <div className="mt-7 space-y-5">
                {funnel.map((stage, index) => (
                  <div key={stage.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#526B8A] sm:text-sm">
                        {stage.name}
                      </span>

                      <span className="text-sm font-semibold tabular-nums text-[#17263D]">
                        {stage.count.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-[#E9EDF3]">
                      <div
                        style={{ width: stage.width }}
                        className={`h-full rounded-full ${
                          index === funnel.length - 1
                            ? "bg-[#17263D]"
                            : "bg-[#8298B5]"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-[#F5F7FA] p-4">
                <p className="text-sm font-semibold text-[#17263D]">
                  Conversion insight
                </p>

                <p className="mt-1 text-xs leading-5 text-[#667085]">
                  A live funnel can show which stage loses the most prospects,
                  helping you focus on lead quality, follow-up, or sales.
                </p>
              </div>
            </article>

            {/* CHANNELS */}
            <article className="min-w-0 rounded-2xl border border-[#D8DEE8] bg-white p-4 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                    ATTRIBUTION
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                    Where leads come from
                  </h2>

                  <p className="mt-1 text-sm text-[#667085]">
                    Compare sources, customers, and revenue.
                  </p>
                </div>

                <span className="rounded-full bg-[#E9EDF3] px-3 py-1.5 text-xs font-medium text-[#526B8A]">
                  Sample channels
                </span>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[570px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E9EDF3] text-xs text-[#8490A1]">
                      <th className="pb-3 pr-3 font-medium">Channel</th>
                      <th className="pb-3 pr-3 font-medium">Spend</th>
                      <th className="pb-3 pr-3 font-medium">Leads</th>
                      <th className="pb-3 pr-3 font-medium">Customers</th>
                      <th className="pb-3 text-right font-medium">Revenue</th>
                    </tr>
                  </thead>

                  <tbody>
                    {channels.map((channel) => (
                      <tr
                        key={channel.name}
                        className="border-b border-[#E9EDF3] last:border-0"
                      >
                        <td className="py-4 pr-3">
                          <p className="font-medium text-[#17263D]">
                            {channel.name}
                          </p>

                          <p className="mt-1 text-[11px] text-[#8490A1]">
                            {channel.type}
                          </p>

                          <div className="mt-2 h-1 w-20 overflow-hidden rounded-full bg-[#E9EDF3]">
                            <div
                              style={{ width: channel.width }}
                              className="h-full rounded-full bg-[#8298B5]"
                            />
                          </div>
                        </td>

                        <td className="py-4 pr-3 text-[#526B8A]">
                          {channel.spend}
                        </td>

                        <td className="py-4 pr-3 font-medium text-[#17263D]">
                          {channel.leads}
                        </td>

                        <td className="py-4 pr-3 font-medium text-[#17263D]">
                          {channel.customers}
                        </td>

                        <td className="py-4 text-right font-semibold text-[#17263D]">
                          {channel.revenue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#8490A1]">
                Channel attribution must be connected to real campaign,
                analytics, and sales records before these figures are used.
              </p>
            </article>
          </section>

          {/* CAMPAIGN TABLE */}
          <section
            id="campaigns"
            className="scroll-mt-5 rounded-2xl border border-[#D8DEE8] bg-white p-4 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8298B5]">
                  CAMPAIGN PERFORMANCE
                </p>

                <h2 className="mt-2 text-xl font-semibold text-[#17263D]">
                  Marketing campaigns
                </h2>

                <p className="mt-1 text-sm text-[#667085]">
                  Review spend and outcomes by campaign.
                </p>
              </div>

              <span className="rounded-full border border-[#D8DEE8] px-3 py-1.5 text-xs text-[#526B8A]">
                Example report
              </span>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E9EDF3] text-xs text-[#8490A1]">
                    <th className="pb-3 pr-4 font-medium">Campaign</th>
                    <th className="pb-3 pr-4 font-medium">Channel</th>
                    <th className="pb-3 pr-4 font-medium">Spend</th>
                    <th className="pb-3 pr-4 font-medium">Leads</th>
                    <th className="pb-3 pr-4 font-medium">Customers</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {campaigns.map((campaign) => (
                    <tr
                      key={campaign.name}
                      className="border-b border-[#E9EDF3] last:border-0"
                    >
                      <td className="py-4 pr-4 font-medium text-[#17263D]">
                        {campaign.name}
                      </td>

                      <td className="py-4 pr-4 text-[#667085]">
                        {campaign.channel}
                      </td>

                      <td className="py-4 pr-4 text-[#526B8A]">
                        {campaign.spend}
                      </td>

                      <td className="py-4 pr-4 text-[#17263D]">
                        {campaign.leads}
                      </td>

                      <td className="py-4 pr-4 text-[#17263D]">
                        {campaign.customers}
                      </td>

                      <td className="py-4">
                        <span className="rounded-full bg-[#E8F4EC] px-2.5 py-1 text-xs font-medium text-[#267647]">
                          {campaign.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-[11px] text-[#8490A1] sm:hidden">
              Swipe horizontally to view all campaign columns.
            </p>
          </section>

          {/* FINAL SHORTCUT */}
          <section className="flex flex-col justify-between gap-5 rounded-2xl bg-[#17263D] p-5 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A9B8CC]">
                WORK SMARTER WITH AI
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Ready to plan your next campaign?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
                Use your NEXORA AI tools to draft marketing content and
                campaign ideas.
              </p>
            </div>

            <Link
              href="/agency-tools"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#F5F7FA] px-5 py-3 text-sm font-semibold text-[#17263D] transition hover:bg-white sm:w-fit"
            >
              Open AI toolkit ↗
            </Link>
          </section>

          {/* FOOTER */}
          <footer className="flex flex-col justify-between gap-3 border-t border-[#D8DEE8] pt-6 text-xs text-[#8490A1] sm:flex-row">
            <p>
              <span className="font-semibold text-[#526B8A]">NEXORA</span> ·
              The AI engine for modern businesses.
            </p>

            <p>Business analytics preview · Demo data</p>
          </footer>

        </div>
      </section>
    </main>
  );
}
