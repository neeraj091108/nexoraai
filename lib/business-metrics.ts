
import { supabase } from "@/lib/supabase";

export type DashboardMetrics = {
  leads: number;
  newCustomers: number;
  revenue: number;
  expenses: number;
  adSpend: number;
  qualifiedLeads: number;
  convertedLeads: number;
  costPerLead: number;
  customerAcquisitionCost: number;
  roas: number | null;
  conversionRate: number;
  dailyRevenue: { date: string; amount: number }[];
};

export async function getBusinessMetrics(
  periodDays: number
): Promise<DashboardMetrics> {
  const days = Math.max(1, Math.min(365, Math.floor(periodDays)));
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days + 1);
  startDate.setHours(0, 0, 0, 0);

  const start = startDate.toISOString().slice(0, 10);
  const startTimestamp = startDate.toISOString();

  const [leadsResult, customersResult, transactionsResult, adsResult] =
    await Promise.all([
      supabase
        .from("business_leads")
        .select("id, status, source, created_at")
        .gte("created_at", startTimestamp),

      supabase
        .from("business_customers")
        .select("id, created_at")
        .gte("created_at", startTimestamp),

      supabase
        .from("business_transactions")
        .select("amount, transaction_type, transaction_date")
        .gte("transaction_date", start),

      supabase
        .from("business_ad_spend")
        .select("amount, spend_date")
        .gte("spend_date", start),
    ]);

  if (leadsResult.error) throw leadsResult.error;
  if (customersResult.error) throw customersResult.error;
  if (transactionsResult.error) throw transactionsResult.error;
  if (adsResult.error) throw adsResult.error;

  const leads = leadsResult.data ?? [];
  const customers = customersResult.data ?? [];
  const transactions = transactionsResult.data ?? [];
  const ads = adsResult.data ?? [];

  const sum = (values: number[]) =>
    values.reduce((total, value) => total + value, 0);

  const revenue = sum(
    transactions
      .filter((item) => item.transaction_type === "revenue")
      .map((item) => Number(item.amount))
  );

  const expenses = sum(
    transactions
      .filter((item) => item.transaction_type === "expense")
      .map((item) => Number(item.amount))
  );

  const adSpend = sum(ads.map((item) => Number(item.amount)));

  const qualifiedLeads = leads.filter(
    (item) => item.status === "qualified"
  ).length;

  const convertedLeads = leads.filter(
    (item) => item.status === "converted"
  ).length;

  // Until campaign attribution is recorded, these are estimates,
  // not verified advertising performance metrics.
  const leadsFromAds = leads.filter((item) =>
    ["google ads", "meta ads", "linkedin ads"].includes(
      (item.source ?? "").toLowerCase()
    )
  ).length;

  const costPerLead =
    leadsFromAds > 0 ? adSpend / leadsFromAds : 0;

  const customerAcquisitionCost =
    customers.length > 0
      ? (adSpend + expenses) / customers.length
      : 0;

  const dailyTotals = new Map<string, number>();

  for (const transaction of transactions) {
    if (transaction.transaction_type !== "revenue") continue;

    const date = transaction.transaction_date;
    dailyTotals.set(
      date,
      (dailyTotals.get(date) ?? 0) + Number(transaction.amount)
    );
  }

  const dailyRevenue = Array.from({ length: days }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);
    const key = date.toISOString().slice(0, 10);

    return {
      date: key,
      amount: dailyTotals.get(key) ?? 0,
    };
  });

  return {
    leads: leads.length,
    newCustomers: customers.length,
    revenue,
    expenses,
    adSpend,
    qualifiedLeads,
    convertedLeads,
    costPerLead,
    customerAcquisitionCost,
    // Total revenue is not necessarily ad-attributed revenue.
    // Do not present it as ROAS.
    roas: null,
    conversionRate:
      leads.length > 0 ? (convertedLeads / leads.length) * 100 : 0,
    dailyRevenue,
  };
}
