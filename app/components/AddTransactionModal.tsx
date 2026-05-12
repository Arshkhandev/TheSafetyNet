"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/superbase";
import { useRouter } from "next/navigation";
import { showToast } from "@/app/components/Toast";

const CATEGORIES = [
  { value: "salary",        label: "💰 Salary" },
  { value: "food",          label: "🍔 Food" },
  { value: "rent",          label: "🏠 Rent" },
  { value: "transport",     label: "🚗 Transport" },
  { value: "shopping",      label: "🛍️ Shopping" },
  { value: "health",        label: "💊 Health" },
  { value: "entertainment", label: "🎬 Entertainment" },
  { value: "other",         label: "📦 Other" },
];

export default function AddTransactionModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    label: "", amount: "", type: "expense" as "income" | "expense", category: "other",
  });

  async function handleSubmit() {
    if (!form.label || !form.amount) return;
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase.from("transactions").insert({
        user_id:  user.id,
        label:    form.label,
        amount:   parseFloat(form.amount),
        type:     form.type,
        category: form.category,
      });

      if (error) throw error;
      showToast("Transaction added! 🎉", "success");
      setForm({ label: "", amount: "", type: "expense", category: "other" });
      setOpen(false);
      router.refresh();
    } catch {
      showToast("Failed to add transaction", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-violet-600 px-3 py-2 text-xs sm:text-sm font-medium text-white hover:bg-violet-500 transition"
      >
        + Add
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#1a0533] border border-violet-800 p-6 shadow-2xl">
            <h2 className="text-base font-semibold text-white mb-4">Add Transaction</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-violet-300 font-medium">Description</label>
                <input
                  className="mt-1 w-full rounded-lg border border-violet-700 bg-[#2a0f47] px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-violet-400"
                  placeholder="e.g. Groceries, Rent..."
                  value={form.label}
                  onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-xs text-violet-300 font-medium">Amount</label>
                <input
                  type="number"
                  className="mt-1 w-full rounded-lg border border-violet-700 bg-[#2a0f47] px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-violet-400"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-xs text-violet-300 font-medium">Type</label>
                <div className="mt-1 flex gap-2">
                  {(["expense", "income"] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setForm(f => ({ ...f, type: t }))}
                      className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                        form.type === t
                          ? t === "income"
                            ? "bg-green-900 border-green-500 text-green-300"
                            : "bg-red-900 border-red-500 text-red-300"
                          : "border-violet-700 text-violet-400 hover:bg-violet-900"
                      }`}
                    >
                      {t === "income" ? "↑ Income" : "↓ Expense"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-violet-300 font-medium">Category</label>
                <select
                  className="mt-1 w-full rounded-lg border border-violet-700 bg-[#2a0f47] px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-violet-500"
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                >
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-violet-700 py-2 text-sm text-violet-300 hover:bg-violet-900 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 rounded-lg bg-violet-600 py-2 text-sm font-medium text-white hover:bg-violet-500 disabled:opacity-50 transition"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}