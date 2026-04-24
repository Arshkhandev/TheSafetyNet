import { createServerSupabase } from "@/app/lib/superbase-server";
import { redirect } from "next/navigation";
import LogoutButton from "@/app/components/LogOutButton";
import AddTransactionModal from "@/app/components/AddTransactionModal";
import SetGoalModal from "@/app/components/SetGoalModal";
import TransactionList from "@/app/components/TransactionList";

export default async function DashboardPage() {
  const supabase = await createServerSupabase();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: goal } = await supabase
    .from("goals")
    .select("*")
    .eq("user_id", user.id)
    .single();

  // All-time balance
  const totalIncome = transactions
    ?.filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0) ?? 0;
  const totalExpense = transactions
    ?.filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0) ?? 0;
  const totalBalance = totalIncome - totalExpense;

  // This month's savings only
  const now = new Date();
  const thisMonthTx = transactions?.filter(t => {
    const d = new Date(t.created_at);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }) ?? [];
  const monthlyIncome  = thisMonthTx.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const monthlyExpense = thisMonthTx.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const monthlySavings = monthlyIncome - monthlyExpense;

  const goalTarget   = goal?.target_amount ?? 5000;
  const goalProgress = goalTarget > 0
    ? Math.min(Math.round((totalBalance / goalTarget) * 100), 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">

      {/* Header */}
      <div className="mb-6 sm:mb-8 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-3xl font-semibold text-gray-900 truncate">
            Welcome, {profile?.full_name || user.email} 👋
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1 truncate">{user.email}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <SetGoalModal />
          <AddTransactionModal />
          <LogoutButton />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard label="Total Balance" value={`$${totalBalance.toLocaleString()}`} />
        <StatCard
          label="This Month's Savings"
          value={`$${monthlySavings.toLocaleString()}`}
          sub="income − expenses this month"
        />
        <StatCard
          label={goal ? `Goal: ${goal.name}` : "Goal Progress"}
          value={`${goalProgress}%`}
          sub={goal ? `Target: $${goalTarget.toLocaleString()}` : undefined}
        />
      </div>

      {/* Transactions */}
      <div className="rounded-xl border bg-white p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-4">Transactions</h4>
        <TransactionList transactions={transactions ?? []} />
      </div>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <p className="text-xs sm:text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-xl sm:text-2xl font-semibold text-gray-900">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}