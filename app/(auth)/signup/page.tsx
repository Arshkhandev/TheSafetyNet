"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasIncome, setHasIncome] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    try {
      setLoading(true);

      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, hasIncome }),
      });

      const data = await res.json();

      if (res.ok) {
        document.cookie = "auth=true; path=/";
        window.location.href = "/dashboard";
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      alert("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-violet-100 rounded-3xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">
            Create your account
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Start building your financial safety net
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a strong password"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Income Checkbox */}
          <label className="flex items-start gap-3 text-sm text-gray-600 bg-violet-50/60 rounded-xl p-4 border border-violet-100">
            <input
              type="checkbox"
              className="mt-1 accent-violet-600"
              onChange={(e) => setHasIncome(e.target.checked)}
            />
            <span>
              I currently have an active job or income source
              <span className="block text-xs text-gray-400 mt-1">
                Helps us personalize your safety plan
              </span>
            </span>
          </label>

          {/* Button */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-violet-600 font-medium hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
