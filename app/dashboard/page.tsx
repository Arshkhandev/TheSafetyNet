"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const spendingData = [
  { name: "Housing", value: 1200, color: "#f472b6" },
  { name: "Food", value: 450, color: "#fb923c" },
  { name: "Transport", value: 180, color: "#a78bfa" },
  { name: "Savings", value: 400, color: "#34d399" },
  { name: "Entertainment", value: 220, color: "#60a5fa" },
  { name: "Others", value: 150, color: "#f9a8d4" },
];

const totalSpending = spendingData.reduce((sum, d) => sum + d.value, 0);

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div
        style={{
          background: "white",
          border: "1px solid #fce7f3",
          borderRadius: "12px",
          padding: "10px 16px",
          boxShadow: "0 4px 24px rgba(244,114,182,0.15)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <p style={{ margin: 0, fontWeight: 600, color: "#1e1e2e", fontSize: 14 }}>
          {item.name}
        </p>
        <p style={{ margin: 0, color: item.payload.color, fontWeight: 700, fontSize: 16 }}>
          ${item.value.toLocaleString()}
        </p>
        <p style={{ margin: 0, color: "#9ca3af", fontSize: 12 }}>
          {((item.value / totalSpending) * 100).toFixed(1)}% of total
        </p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({
  activeIndex,
  onHover,
}: {
  activeIndex: number | null;
  onHover: (i: number | null) => void;
}) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 20px", paddingLeft: 8 }}>
    {spendingData.map((entry, i) => (
      <div
        key={entry.name}
        onMouseEnter={() => onHover(i)}
        onMouseLeave={() => onHover(null)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
          opacity: activeIndex === null || activeIndex === i ? 1 : 0.4,
          transition: "opacity 0.2s",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: entry.color,
            flexShrink: 0,
          }}
        />
        <span style={{ fontSize: 13, color: "#6b7280", fontFamily: "'DM Sans', sans-serif" }}>
          {entry.name}
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#1e1e2e",
            marginLeft: "auto",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          ${entry.value}
        </span>
      </div>
    ))}
  </div>
);

export default function DashboardPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fff0f9 0%, #f5f0ff 50%, #f0f7ff 100%)",
        fontFamily: "'DM Sans', sans-serif",
        padding: "32px 40px",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1e1e2e", margin: "0 0 28px 0" }}>
        Dashboard
      </h1>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 28 }}>
        {[
          { label: "Total Balance", value: "$5,650", sub: "+8.2% this month", positive: true },
          { label: "Monthly Savings", value: "$260", sub: "of $350 goal", positive: true },
          { label: "Goal Progress", value: "72%", sub: "Emergency Fund", positive: null },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "white",
              borderRadius: 16,
              padding: "22px 24px",
              boxShadow: "0 2px 20px rgba(244,114,182,0.08)",
              border: "1px solid rgba(244,114,182,0.1)",
            }}
          >
            <p style={{ margin: "0 0 6px", fontSize: 13, color: "#9ca3af", fontWeight: 500 }}>
              {stat.label}
            </p>
            <p style={{ margin: "0 0 4px", fontSize: 28, fontWeight: 700, color: "#1e1e2e" }}>
              {stat.value}
            </p>
            <p style={{ margin: 0, fontSize: 12, color: stat.positive ? "#10b981" : "#9ca3af" }}>
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
        {/* Pie Chart Card */}
        <div
          style={{
            background: "white",
            borderRadius: 20,
            padding: "28px",
            boxShadow: "0 2px 20px rgba(244,114,182,0.08)",
            border: "1px solid rgba(244,114,182,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 24,
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1e1e2e" }}>
                Spending Breakdown
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "#9ca3af" }}>
                This month · ${totalSpending.toLocaleString()} total
              </p>
            </div>
            <span
              style={{
                background: "#fdf2f8",
                color: "#ec4899",
                fontSize: 12,
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 20,
                border: "1px solid #fce7f3",
              }}
            >
              March 2026
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {/* Donut Pie */}
            <div style={{ position: "relative", width: 200, height: 200, flexShrink: 0 }}>
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={spendingData}
                    cx={95}
                    cy={95}
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    stroke="none"
                  >
                    {spendingData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.35}
                        style={{ transition: "opacity 0.2s", cursor: "pointer" }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                {activeIndex !== null ? (
                  <>
                    <p style={{ margin: 0, fontSize: 11, color: "#9ca3af", fontWeight: 500 }}>
                      {spendingData[activeIndex].name}
                    </p>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1e1e2e" }}>
                      ${spendingData[activeIndex].value}
                    </p>
                  </>
                ) : (
                  <>
                    <p style={{ margin: 0, fontSize: 11, color: "#9ca3af", fontWeight: 500 }}>Total</p>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1e1e2e" }}>
                      ${totalSpending.toLocaleString()}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Legend */}
            <div style={{ flex: 1 }}>
              <CustomLegend activeIndex={activeIndex} onHover={setActiveIndex} />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          style={{
            background: "white",
            borderRadius: 20,
            padding: "28px",
            boxShadow: "0 2px 20px rgba(244,114,182,0.08)",
            border: "1px solid rgba(244,114,182,0.1)",
          }}
        >
          <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "#1e1e2e" }}>
            Recent Activity
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "Salary credited", amount: "+$2,000", positive: true, icon: "💰", date: "Today" },
              { label: "Savings deposit", amount: "-$400", positive: false, icon: "🏦", date: "Today" },
              { label: "Emergency withdrawal", amount: "-$150", positive: false, icon: "⚠️", date: "Yesterday" },
              { label: "Grocery shopping", amount: "-$85", positive: false, icon: "🛒", date: "Mar 27" },
              { label: "Freelance income", amount: "+$500", positive: true, icon: "💼", date: "Mar 26" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: "1px solid #fdf2f8",
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "#fdf2f8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 17,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1e1e2e" }}>
                    {item.label}
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{item.date}</p>
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: item.positive ? "#10b981" : "#f43f5e",
                  }}
                >
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}