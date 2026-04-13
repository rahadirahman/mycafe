import { useState, useEffect } from "react";
import { Eye, EyeOff, ShoppingBag, User, Lock } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY USERS — tambah user baru di sini atau lewat halaman Register
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULT_USERS = [
  { username: "admin", password: "admin123" },
  { username: "kasir", password: "kasir123" },
];

function getUsers() {
  try {
    const raw = localStorage.getItem("MYCAFE_users");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS;
  } catch {
    return DEFAULT_USERS;
  }
}

function ha(hex, a) {
  try {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  } catch { return hex; }
}

const PRIMARY = "#f59e0b";
const SECONDARY = "#ea580c";

export default function Login({ onLogin, onGoRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);
  const [success, setSuccess]     = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--p", PRIMARY);
    document.documentElement.style.setProperty("--s", SECONDARY);
    document.documentElement.style.setProperty("--on-p", "#ffffff");
    document.documentElement.style.setProperty("--grad", `linear-gradient(135deg,${PRIMARY},${SECONDARY})`);
    document.documentElement.style.setProperty("--bg-soft", ha(PRIMARY, 0.08));
    document.documentElement.style.setProperty("--p-20", ha(PRIMARY, 0.2));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Username dan password wajib diisi.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      const found = users.find(
        u => u.username === username.trim() && u.password === password
      );
      if (found) {
        setSuccess(true);
        localStorage.setItem("MYCAFE_logged_in", JSON.stringify({ username: found.username }));
        setTimeout(() => {
          onLogin?.(found);
        }, 800);
      } else {
        setError("Username atau password salah.");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f9fafb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1.5rem",
      fontFamily: "system-ui, sans-serif",
    }}>
      <div style={{ width: "100%", maxWidth: 380 }}>

        {/* Logo / Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: 64, height: 64, borderRadius: 20, margin: "0 auto 1rem",
            background: `linear-gradient(135deg,${PRIMARY},${SECONDARY})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 8px 24px ${ha(PRIMARY, 0.35)}`,
          }}>
            <ShoppingBag size={28} color="#fff" />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>
            Kafe Santai
          </h1>
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
            Masuk ke akun kamu
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "#ffffff",
          borderRadius: 24,
          padding: "2rem",
          boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          border: "1px solid #f3f4f6",
        }}>

          {success && (
            <div style={{
              background: "#f0fdf4", border: "1px solid #bbf7d0",
              borderRadius: 12, padding: "12px 16px", marginBottom: 20,
              fontSize: 13, fontWeight: 600, color: "#15803d",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ fontSize: 16 }}>✓</span> Login berhasil! Mengalihkan...
            </div>
          )}

          {error && (
            <div style={{
              background: "#fef2f2", border: "1px solid #fecaca",
              borderRadius: 12, padding: "12px 16px", marginBottom: 20,
              fontSize: 13, fontWeight: 600, color: "#dc2626",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ fontSize: 16 }}>!</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                Username
              </label>
              <div style={{ position: "relative" }}>
                <User size={16} style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  color: username ? PRIMARY : "#9ca3af",
                }} />
                <input
                  type="text"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError(""); }}
                  placeholder="Masukkan username"
                  autoComplete="username"
                  style={{
                    width: "100%", boxSizing: "border-box",
                    padding: "12px 14px 12px 40px",
                    fontSize: 14, fontWeight: 500,
                    border: `2px solid ${username ? PRIMARY : "#e5e7eb"}`,
                    borderRadius: 12, outline: "none",
                    background: username ? ha(PRIMARY, 0.04) : "#f9fafb",
                    color: "#111827", transition: "all 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = PRIMARY}
                  onBlur={e => e.target.style.borderColor = username ? PRIMARY : "#e5e7eb"}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  color: password ? PRIMARY : "#9ca3af",
                }} />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  style={{
                    width: "100%", boxSizing: "border-box",
                    padding: "12px 44px 12px 40px",
                    fontSize: 14, fontWeight: 500,
                    border: `2px solid ${password ? PRIMARY : "#e5e7eb"}`,
                    borderRadius: 12, outline: "none",
                    background: password ? ha(PRIMARY, 0.04) : "#f9fafb",
                    color: "#111827", transition: "all 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = PRIMARY}
                  onBlur={e => e.target.style.borderColor = password ? PRIMARY : "#e5e7eb"}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", padding: 0,
                    color: "#9ca3af", display: "flex", alignItems: "center",
                  }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              style={{
                width: "100%", padding: "14px",
                borderRadius: 14, border: "none", cursor: loading || success ? "not-allowed" : "pointer",
                background: loading || success ? "#d1d5db" : `linear-gradient(135deg,${PRIMARY},${SECONDARY})`,
                color: "#fff", fontSize: 15, fontWeight: 800,
                letterSpacing: 0.3, transition: "all 0.2s",
                transform: loading ? "none" : "scale(1)",
              }}
              onMouseEnter={e => { if (!loading && !success) e.target.style.opacity = "0.92"; }}
              onMouseLeave={e => { e.target.style.opacity = "1"; }}
            >
              {loading ? "Memverifikasi..." : success ? "Berhasil!" : "Masuk"}
            </button>
          </form>

          {/* Go to Register */}
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span style={{ fontSize: 13, color: "#6b7280" }}>Belum punya akun? </span>
            <button
              onClick={onGoRegister}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 800, color: PRIMARY, padding: 0,
              }}
            >
              Daftar sekarang
            </button>
          </div>
        </div>

        {/* Demo hint */}
        <div style={{
          marginTop: 16, padding: "12px 16px",
          background: ha(PRIMARY, 0.08), borderRadius: 12,
          border: `1px solid ${ha(PRIMARY, 0.2)}`,
        }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#92400e" }}>Demo akun:</p>
          <p style={{ margin: "4px 0 0", fontSize: 12, color: "#b45309" }}>
            username: <b>admin</b> / password: <b>admin123</b>
          </p>
        </div>
      </div>
    </div>
  );
}