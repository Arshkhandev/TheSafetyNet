"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/superbase";
import { useRouter } from "next/navigation";
import Link from "next/link";

const brand = "var(--color-brand)";
const brandLight = "color-mix(in srgb, var(--color-brand) 10%, white)";
const brandBorder = "color-mix(in srgb, var(--color-brand) 25%, white)";
const brandShadow = "color-mix(in srgb, var(--color-brand) 8%, transparent)";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [gLoading, setGLoading] = useState(false);

  async function handleSignup() {
    setError("");
    if (!fullName) { setError("Please enter your full name."); return; }
    if (!email)    { setError("Please enter your email address."); return; }
    if (!password) { setError("Please enter a password."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);
    if (error) {
      setError(error.message);
    } else if (data.user) {
      await supabase.from("profiles").upsert({ id: data.user.id, full_name: fullName, email });
      router.push("/dashboard");
    }
  }

  async function handleGoogle() {
    setGLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/api/auth/callback` },
    });
  }

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Good", "Strong"];
  const strengthColor = ["", "#f87171", "#fbbf24", "#34d399"];

  return (
    <div style={{ minHeight: "100vh", background: brandLight, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
      <div style={{ width: "100%", maxWidth: "440px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", borderRadius: "16px", background: brand, marginBottom: "16px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M12 12l9-5M12 12v10M12 12L3 7" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#0f0a1e", letterSpacing: "-0.5px", margin: 0 }}>Create your account</h1>
          <p style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>
            Start saving smarter with{" "}
            <span style={{ color: brand, fontWeight: 500 }}>SafetyNet</span>
          </p>
        </div>

        {/* Card */}
        <div style={{ background: "#fff", borderRadius: "20px", border: `1px solid ${brandBorder}`, boxShadow: `0 1px 3px ${brandShadow}`, padding: "32px" }}>

          {/* Error */}
          {error && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: "12px", padding: "12px 16px", marginBottom: "20px", fontSize: "13px" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: "1px" }}>
                <circle cx="8" cy="8" r="7" stroke="#dc2626" strokeWidth="1.5"/>
                <path d="M8 5v3M8 11v.5" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {error}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Full name */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Full name</label>
              <input
                type="text"
                placeholder="Arsh Khan"
                value={fullName}
                onChange={e => { setFullName(e.target.value); setError(""); }}
                style={{ width: "100%", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#fff", padding: "12px 16px", fontSize: "14px", color: "#0f172a", outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = brand}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(""); }}
                style={{ width: "100%", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#fff", padding: "12px 16px", fontSize: "14px", color: "#0f172a", outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = brand}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"}
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  style={{ width: "100%", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#fff", padding: "12px 40px 12px 16px", fontSize: "14px", color: "#0f172a", outline: "none", boxSizing: "border-box" }}
                  onFocus={e => e.target.style.borderColor = brand}
                  onBlur={e => e.target.style.borderColor = "#e2e8f0"}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 0 }}
                >
                  {showPass ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>

              {/* Strength meter */}
              {password.length > 0 && (
                <div style={{ marginTop: "8px" }}>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                    {[1,2,3].map(i => (
                      <div key={i} style={{ height: "3px", flex: 1, borderRadius: "4px", background: i <= strength ? strengthColor[strength] : "#e2e8f0", transition: "background 0.2s" }}/>
                    ))}
                  </div>
                  <p style={{ fontSize: "11px", fontWeight: 500, color: strengthColor[strength] }}>{strengthLabel[strength]} password</p>
                </div>
              )}
            </div>

            {/* Create account button */}
            <button
              onClick={handleSignup}
              disabled={loading}
              style={{ width: "100%", borderRadius: "12px", background: brand, border: "none", padding: "13px", fontSize: "14px", fontWeight: 600, color: "#fff", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, marginTop: "4px", transition: "opacity 0.15s" }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <svg style={{ animation: "spin 1s linear infinite" }} width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeOpacity="0.3"/>
                    <path d="M12 2a10 10 0 0110 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                  Creating account...
                </span>
              ) : "Create account"}
            </button>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }}/>
              <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: 500 }}>or</span>
              <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }}/>
            </div>

            {/* Google */}
            <button
              onClick={handleGoogle}
              disabled={gLoading}
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#fff", padding: "12px", fontSize: "14px", fontWeight: 500, color: "#374151", cursor: gLoading ? "not-allowed" : "pointer", opacity: gLoading ? 0.6 : 1, transition: "background 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f8fafc"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {gLoading ? "Redirecting..." : "Continue with Google"}
            </button>

          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: "14px", color: "#64748b", marginTop: "24px" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: brand, fontWeight: 500, textDecoration: "none" }}>
            Sign in
          </Link>
        </p>

      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}