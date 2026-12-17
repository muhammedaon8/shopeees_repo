"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const neon = "#c4ff00";
const dark = "#050505";

export default function SignPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const endpoint = mode === "signin" ? "/api/auth/login" : "/api/auth/signup";
    const body =
      mode === "signin" ? { email, password } : { name, email, password };
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Something went wrong");
        setLoading(false);
        return;
      }
      setMessage(data.message);
      setLoading(false);
      if (mode === "signin") {
        setTimeout(() => {
          router.push("/");
        }, 800);
      }
    } catch {
      setMessage("Network error. Try again.");
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: dark,
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-50%",
          left: "-50%",
          width: "200%",
          height: "200%",
          background: `radial-gradient(circle, rgba(196,255,0,0.06) 0%, transparent 60%)`,
          animation: "rotateBg 20s linear infinite",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <style>{`
        @keyframes rotateBg {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 12px ${neon}40, 0 0 24px ${neon}20; }
          50% { box-shadow: 0 0 24px ${neon}90, 0 0 48px ${neon}40; }
        }
      `}</style>

      <div
        style={{
          width: 380,
          background: "#0a0a0a",
          padding: 40,
          borderRadius: 16,
          border: `1px solid ${neon}30`,
          boxShadow: `0 0 40px ${neon}15`,
          zIndex: 1,
          position: "relative",
          animation: "fadeInUp 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: "-1px",
              color: "#fff",
              textShadow: `0 0 20px ${neon}60`,
            }}
          >
            {mode === "signin" ? "Sign In" : "Create Account"}
          </h1>
          <p
            style={{
              marginTop: 8,
              color: neon,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Your Style. One Click Away.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 26 }}>
          {mode === "signup" && (
            <div style={{ position: "relative" }}>
              <input
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: "#050505",
                  border: `1px solid ${neon}40`,
                  borderRadius: 10,
                  color: "#fff",
                  fontSize: 14,
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "all 0.2s",
                }}
              />
            </div>
          )}
          <div style={{ position: "relative" }}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              style={{
                width: "100%",
                padding: "14px 16px",
                background: "#050505",
                border: `1px solid ${neon}40`,
                borderRadius: 10,
                color: "#fff",
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
                transition: "all 0.2s",
              }}
            />
          </div>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              style={{
                width: "100%",
                padding: "14px 52px 14px 16px",
                background: "#050505",
                border: `1px solid ${neon}40`,
                borderRadius: 10,
                color: "#fff",
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
                transition: "all 0.2s",
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: neon,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "14px",
              background: neon,
              color: "#000",
              border: "none",
              borderRadius: 10,
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: 900,
              fontSize: 15,
              letterSpacing: "1px",
              textTransform: "uppercase",
              boxShadow: `0 0 18px ${neon}50`,
              transition: "all 0.2s",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: 14,
              color: "#ff4d4d",
              fontSize: 12,
              textAlign: "center",
              animation: "fadeInUp 0.3s both",
            }}
          >
            {message}
          </p>
        )}

        <p
          style={{
            marginTop: 22,
            fontSize: 13,
            color: "#888",
            textAlign: "center",
          }}
        >
          {mode === "signin" ? "Don&apos;t have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            style={{
              background: "none",
              border: `1px solid ${neon}`,
              color: neon,
              cursor: "pointer",
              fontWeight: 800,
              fontSize: 12,
              padding: "6px 14px",
              borderRadius: 6,
              marginLeft: 6,
              letterSpacing: "1px",
              transition: "all 0.2s",
            }}
          >
            {mode === "signin" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  );
}
