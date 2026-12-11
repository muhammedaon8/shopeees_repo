"use client";

import { useState } from "react";

export default function SignPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const endpoint = mode === "signin" ? "/api/auth/login" : "/api/auth/signup";
    const body =
      mode === "signin" ? { email, password } : { name, email, password };
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Something went wrong");
      return;
    }
    setMessage(data.message);
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ width: 380, background: "#fff", padding: 32, borderRadius: 12, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
        <h1 style={{ marginBottom: 8 }}>{mode === "signin" ? "Sign In" : "Create Account"}</h1>
        <p style={{ color: "#666", marginBottom: 24 }}>
          {mode === "signin" ? "Welcome back to SHOPEEES" : "Join SHOPEEES today"}
        </p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mode === "signup" && (
            <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6 }} />
          )}
          <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6 }} />
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6, width: "100%", boxSizing: "border-box" }}
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} style={{ position: "absolute", right: 8, top: 8, background: "none", border: "none", cursor: "pointer", color: "#666" }}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button type="submit" style={{ padding: 12, background: "#111", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
        {message && <p style={{ marginTop: 16, color: "#c00" }}>{message}</p>}
        <p style={{ marginTop: 16, fontSize: 14 }}>
          {mode === "signin" ? "No account?" : "Already have an account?"}{" "}
          <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} style={{ background: "none", border: "none", color: "#0066cc", cursor: "pointer", fontWeight: 600 }}>
            {mode === "signin" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  );
}
