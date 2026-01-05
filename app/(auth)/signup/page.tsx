"use client";

import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasIncome, setHasIncome] = useState(false);

  async function handleSignup() {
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
      alert(data.error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md space-y-4 p-6 border rounded-lg">
        <h1 className="text-2xl font-semibold">Create Account</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            onChange={(e) => setHasIncome(e.target.checked)}
          />
          I have an active job or income source
        </label>

        <button
          onClick={handleSignup}
          className="w-full bg-black text-white py-2"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
