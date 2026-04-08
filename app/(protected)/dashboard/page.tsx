"use client";

import Reveal from "../../components/Reveal";
import BackgroundBlobs from "../../components/BackgroundBlobs";
export default function DashboardPreview() {
  return (
    
    <Reveal>
      <div className="relative mx-auto mt-16 w-full max-w-5xl">

        {/* Card */}
        <div
          className="rounded-2xl border border-gray-200 bg-white
                     shadow-xl overflow-hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>

            <p className="text-sm font-medium text-gray-700">
              theSafetyNet Dashboard
            </p>

            <div className="h-3 w-20 rounded bg-gray-200" />
          </div>

          {/* Body */}
          <div className="grid grid-cols-1 md:grid-cols-4">

            {/* Sidebar */}
            <aside className="hidden md:block border-r bg-gray-50 p-5 space-y-4">
              {["Dashboard", "Savings", "Goals", "Settings"].map((item, i) => (
                <div
                  key={i}
                  className={`rounded-md px-3 py-2 text-sm ${
                    i === 0
                      ? " bg-(--brand) font-medium"
                      : "text-gray-600"
                  }`}
                >
                  {item}
                </div>
              ))}
            </aside>
        

            {/* Main Content */}
            <div className="md:col-span-3 p-6 space-y-6">

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard label="Total Balance" value="$5,650" />
                <StatCard label="Monthly Savings" value="$260" />
                <StatCard label="Goal Progress" value="72%" />
              </div>

              {/* Transactions */}
              <div className="rounded-xl border p-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">
                  Recent Activity
                </h4>

                <ul className="space-y-3">
                  {[
                    ["Salary credited", "+ $2,000"],
                    ["Savings deposit", "- $400"],
                    ["Emergency withdrawal", "- $150"],
                  ].map(([label, amount], i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-600">{label}</span>
                      <span className="font-medium text-gray-800">
                        {amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Small Reusable Card ---------- */
function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border bg-gray-50 p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-gray-900">
        {value}
      </p>
    </div>
  );
}
