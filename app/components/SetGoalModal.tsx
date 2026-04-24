"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";

export default function SetGoalModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleSubmit = async () => {
    if (!name || !target) return;
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    // Delete old goal and insert new one
    await supabase.from("goals").delete().eq("user_id", user?.id);
    await supabase.from("goals").insert({
      user_id: user?.id,
      name,
      target_amount: parseFloat(target),
    });

    setName("");
    setTarget("");
    setLoading(false);
    setOpen(false);
    router.refresh();
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:opacity-90 transition whitespace-nowrap"
        style={{ backgroundColor: "#7c3aed" }}
      >
        Set Goal
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-999 flex items-end sm:items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="w-full sm:w-420px bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden">

            {/* Drag bar — mobile only */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div className="w-10 h-1.5 rounded-full bg-gray-200" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-4 pb-2">
              <h2 className="text-base font-semibold text-gray-900">
                Set Savings Goal
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="px-6 pb-6 pt-2 space-y-4">

              {/* Goal Name */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block uppercase tracking-wide">
                  Goal Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Emergency Fund, House, Car..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ color: "#111827" }}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition"
                />
              </div>

              {/* Target Amount */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block uppercase tracking-wide">
                  Target Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    style={{ color: "#111827" }}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-8 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Info note */}
              <p className="text-xs text-gray-400">
                Setting a new goal will replace your current one.
              </p>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !name || !target}
                  style={{ backgroundColor: "#7c3aed" }}
                  className="flex-1 rounded-xl py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-40 transition"
                >
                  {loading ? "Saving..." : "Save Goal"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}