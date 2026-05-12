"use client";

import { useState, useMemo } from "react";
import { deleteTransaction, editTransaction } from "@/app/actions/transactions";
import { showToast } from "@/app/components/Toast";

const CATEGORY_ICONS: Record<string, string> = {
  salary:        "💰",
  food:          "🍔",
  rent:          "🏠",
  transport:     "🚗",
  shopping:      "🛍️",
  health:        "💊",
  entertainment: "🎬",
  other:         "📦",
};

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

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

type Transaction = {
  id: string;
  label: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  created_at: string;
};

type EditForm = {
  label: string;
  amount: string;
  type: "income" | "expense";
  category: string;
};

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear,  setSelectedYear]  = useState(now.getFullYear());
  const [deletingId,    setDeletingId]    = useState<string | null>(null);
  const [editingId,     setEditingId]     = useState<string | null>(null);
  const [saving,        setSaving]        = useState(false);
  const [editForm,      setEditForm]      = useState<EditForm>({
    label: "", amount: "", type: "expense", category: "other",
  });

  const filtered = useMemo(() => transactions.filter(t => {
    const d = new Date(t.created_at);
    return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
  }), [transactions, selectedMonth, selectedYear]);

  const totalIncome  = filtered.filter(t => t.type === "income").reduce((s,t) => s + t.amount, 0);
  const totalExpense = filtered.filter(t => t.type === "expense").reduce((s,t) => s + t.amount, 0);
  const savings      = totalIncome - totalExpense;

  const years = [];
  for (let y = 2024; y <= now.getFullYear(); y++) years.push(y);

  function openEdit(t: Transaction) {
    setEditingId(t.id);
    setEditForm({ label: t.label, amount: String(t.amount), type: t.type, category: t.category });
  }

  async function handleEdit() {
    if (!editingId || !editForm.label || !editForm.amount) return;
    setSaving(true);
    try {
      await editTransaction(editingId, {
        label: editForm.label, amount: parseFloat(editForm.amount),
        type: editForm.type, category: editForm.category,
      });
      showToast("Transaction updated!", "success");
      setEditingId(null);
    } catch {
      showToast("Failed to update transaction", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await deleteTransaction(id);
      showToast("Transaction deleted", "success");
    } catch {
      showToast("Failed to delete", "error");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-xl">
            <h2 className="text-base font-semibold text-slate-900 mb-4">Edit Transaction</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500 font-medium">Description</label>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500"
                  value={editForm.label}
                  onChange={e => setEditForm(f => ({ ...f, label: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 font-medium">Amount</label>
                <input
                  type="number"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500"
                  value={editForm.amount}
                  onChange={e => setEditForm(f => ({ ...f, amount: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 font-medium">Type</label>
                <div className="mt-1 flex gap-2">
                  {(["expense", "income"] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setEditForm(f => ({ ...f, type: t }))}
                      className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                        editForm.type === t
                          ? t === "income" ? "bg-emerald-50 border-emerald-400 text-emerald-700" : "bg-red-50 border-red-400 text-red-700"
                          : "border-slate-200 text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {t === "income" ? "↑ Income" : "↓ Expense"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500 font-medium">Category</label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500 bg-white"
                  value={editForm.category}
                  onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))}
                >
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setEditingId(null)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm text-slate-600 hover:bg-slate-50 transition">Cancel</button>
              <button onClick={handleEdit} disabled={saving} className="flex-1 rounded-lg bg-violet-600 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50 transition">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Month Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <select
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white outline-none focus:ring-2 focus:ring-violet-500"
          value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}
        >
          {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
        <select
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white outline-none focus:ring-2 focus:ring-violet-500"
          value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}
        >
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
        <span className="ml-auto flex gap-2 text-xs font-medium">
          <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1">↑ ${totalIncome.toLocaleString()}</span>
          <span className="rounded-full bg-red-50 text-red-600 border border-red-200 px-3 py-1">↓ ${totalExpense.toLocaleString()}</span>
          <span className={`rounded-full px-3 py-1 border ${savings >= 0 ? "bg-violet-50 text-violet-700 border-violet-200" : "bg-orange-50 text-orange-600 border-orange-200"}`}>
            {savings >= 0 ? "+" : ""}${savings.toLocaleString()} saved
          </span>
        </span>
      </div>

      {/* Rows */}
      {filtered.length > 0 ? (
        <ul className="space-y-2">
          {filtered.map(t => (
            <li key={t.id} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 group hover:bg-slate-100 transition">
              <span className="text-base shrink-0">{CATEGORY_ICONS[t.category] ?? "📦"}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">{t.label}</p>
                <p className="text-xs text-slate-400 capitalize">{t.category}</p>
              </div>
              <span className={`text-sm font-semibold shrink-0 ${t.type === "income" ? "text-emerald-600" : "text-red-500"}`}>
                {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString()}
              </span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition shrink-0">
                <button onClick={() => openEdit(t)} className="text-slate-400 hover:text-violet-600 text-xs px-1.5 py-1 rounded hover:bg-violet-50 transition" title="Edit">✏️</button>
                <button onClick={() => handleDelete(t.id)} disabled={deletingId === t.id} className="text-slate-400 hover:text-red-500 text-xs px-1.5 py-1 rounded hover:bg-red-50 transition disabled:opacity-50" title="Delete">
                  {deletingId === t.id ? "..." : "✕"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-400 text-center py-6">No transactions in {MONTHS[selectedMonth]} {selectedYear}</p>
      )}
    </>
  );
}