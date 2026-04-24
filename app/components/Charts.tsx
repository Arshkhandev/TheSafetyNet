"use client";

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";

const CATEGORY_COLORS: Record<string, string> = {
  salary:        "#7c3aed",
  food:          "#f59e0b",
  rent:          "#3b82f6",
  transport:     "#10b981",
  shopping:      "#ec4899",
  health:        "#14b8a6",
  entertainment: "#f97316",
  other:         "#94a3b8",
};

type Transaction = {
  amount: number;
  type: "income" | "expense";
  category: string;
  created_at: string;
};

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Charts({ transactions }: { transactions: Transaction[] }) {

  // ✅ SAFE formatter (no TS error)
  const formatter = (value: any) => {
    return [`$${Number(value || 0).toLocaleString()}`, ""];
  };

  const categoryTotals: Record<string, number> = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] ?? 0) + t.amount;
    });

  const pieData = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const now = new Date();
  const barData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const m = d.getMonth();
    const y = d.getFullYear();

    const monthTx = transactions.filter(t => {
      const td = new Date(t.created_at);
      return td.getMonth() === m && td.getFullYear() === y;
    });

    return {
      month:   MONTHS[m],
      Income:  monthTx.filter(t => t.type === "income").reduce((s,t) => s + t.amount, 0),
      Expense: monthTx.filter(t => t.type === "expense").reduce((s,t) => s + t.amount, 0),
    };
  });

  const hasSpending = pieData.length > 0;
  const hasMonthly  = barData.some(d => d.Income > 0 || d.Expense > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

      {/* Pie Chart */}
      <div className="rounded-xl border bg-white p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-4">
          Spending by Category
        </h4>

        {hasSpending ? (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLORS[entry.name] ?? "#94a3b8"}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={formatter}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  fontSize: "12px",
                }}
              />

              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{
                    fontSize: "11px",
                    textTransform: "capitalize",
                    color: "#6b7280"
                  }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-220px">
            <p className="text-sm text-gray-400">No expense data yet</p>
          </div>
        )}
      </div>

      {/* Bar Chart */}
      <div className="rounded-xl border bg-white p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-4">
          Income vs Expenses — Last 6 Months
        </h4>

        {hasMonthly ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barGap={4}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f3f4f6"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) =>
                  `$${v >= 1000 ? `${v / 1000}k` : v}`
                }
              />

              <Tooltip
                formatter={formatter}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  fontSize: "12px",
                }}
              />

              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{
                    fontSize: "11px",
                    color: "#6b7280"
                  }}>
                    {value}
                  </span>
                )}
              />

              <Bar
                dataKey="Income"
                fill="#7c3aed"
                radius={[4,4,0,0]}
                maxBarSize={32}
              />

              <Bar
                dataKey="Expense"
                fill="#fca5a5"
                radius={[4,4,0,0]}
                maxBarSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-220px">
            <p className="text-sm text-gray-400">
              No data yet — add some transactions!
            </p>
          </div>
        )}
      </div>

    </div>
  );
}