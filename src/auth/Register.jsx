import { useState, useEffect } from "react";
import { Eye, EyeOff, ShoppingBag, User, Lock, ArrowLeft, Check } from "lucide-react";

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

function saveUsers(users) {
  try {
    localStorage.setItem("MYCAFE_users", JSON.stringify(users));
  } catch {}
}

function ha(hex, a) {
  try {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  } catch { return hex; }
}

const PRIMARY = "#f59e0b";
const SECONDARY = "#ea580c";

export default function Register({ onGoLogin, onRegisterSuccess }) {
  const [username, setUsername]   = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [showPass, setShowPass]   = useState(false);
  const [showConf, setShowConf]   = useState(false);
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);
  const [success, setSuccess]     = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--p", PRIMARY);
    document.documentElement.style.setProperty("--s", SECONDARY);
    document.documentElement.style.setProperty("--on-p", "#ffffff");
    document.documentElement.style.setProperty("--grad", `linear-gradient(135deg,${PRIMARY},${SECONDARY})`);
  }, []);

  const passwordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    return score;
  };

  const strengthLabel = ["", "Lemah", "Cukup", "Kuat", "Sangat Kuat"];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#22c55e", "#16a34a"];
  const strength = passwordStrength();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) { setError("Username wajib diisi."); return; }
    if (username.trim().length < 3) { setError("Username minimal 3 karakter."); return; }
    if (!password) { setError("Password wajib diisi."); return; }
    if (password.length < 6) { setError("Password minimal 6 karakter."); return; }
    if (password !== confirm) { setError("Konfirmasi password tidak cocok."); return; }

    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      const exists = users.find(u => u.username === username.trim());
      if (exists) {
        setError("Username sudah digunakan. Coba username lain.");
        setLoading(false);
        return;
      }
      const newUsers = [...users, { username: username.trim(), password }];
      saveUsers(newUsers);
      setSuccess(true);
      setTimeout(() => {
        onRegisterSuccess?.({ username: username.trim() });
        onGoLogin?.();
      }, 1200);
    }, 600);
  };

  const fieldStyle = (val) => ({
    width: "100%", boxSizing: "border-box",
    padding: "12px 14px 12px 40px",
    fontSize: 14, fontWeight: 500,
    border: `2px solid ${val ? PRIMARY : "#e5e7eb"}`,
    borderRadius: 12, outline: "none",
    background: val ? ha(PRIMARY, 0.04) : "#f9fafb",
    color: "#111827", transition: "all 0.2s",
  });

  const iconStyle = (val) => ({
    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
    color: val ? PRIMARY : "#9ca3af",
  });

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

        {/* Header */}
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
            Buat Akun
          </h1>
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
            Daftar untuk mengakses Kafe Santai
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
              <Check size={16} /> Akun berhasil dibuat! Mengalihkan ke login...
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
                <User size={16} style={iconStyle(username)} />
                <input
                  type="text"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError(""); }}
                  placeholder="Minimal 3 karakter"
                  autoComplete="username"
                  style={fieldStyle(username)}
                  onFocus={e => e.target.style.borderColor = PRIMARY}
                  onBlur={e => e.target.style.borderColor = username ? PRIMARY : "#e5e7eb"}
                />
              </div>
              {username && username.trim().length < 3 && (
                <p style={{ fontSize: 11, color: "#f59e0b", marginTop: 4, fontWeight: 600 }}>
                  Username terlalu pendek
                </p>
              )}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={iconStyle(password)} />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  placeholder="Minimal 6 karakter"
                  autoComplete="new-password"
                  style={{ ...fieldStyle(password), paddingRight: 44 }}
                  onFocus={e => e.target.style.borderColor = PRIMARY}
                  onBlur={e => e.target.style.borderColor = password ? PRIMARY : "#e5e7eb"}
                />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", padding: 0,
                    color: "#9ca3af", display: "flex", alignItems: "center",
                  }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Password strength bar */}
              {password && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} style={{
                        flex: 1, height: 4, borderRadius: 4,
                        background: i <= strength ? strengthColor[strength] : "#e5e7eb",
                        transition: "background 0.3s",
                      }} />
                    ))}
                  </div>
                  <p style={{ fontSize: 11, fontWeight: 600, color: strengthColor[strength], margin: 0 }}>
                    Kekuatan: {strengthLabel[strength]}
                  </p>
                </div>
              )}
            </div>

            {/* Konfirmasi Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                Konfirmasi Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={iconStyle(confirm)} />
                <input
                  type={showConf ? "text" : "password"}
                  value={confirm}
                  onChange={e => { setConfirm(e.target.value); setError(""); }}
                  placeholder="Ulangi password"
                  autoComplete="new-password"
                  style={{
                    ...fieldStyle(confirm),
                    paddingRight: 44,
                    borderColor: confirm && confirm !== password ? "#ef4444" : confirm ? "#22c55e" : "#e5e7eb",
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = confirm && confirm !== password ? "#ef4444" : PRIMARY;
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = confirm && confirm !== password ? "#ef4444" : confirm ? "#22c55e" : "#e5e7eb";
                  }}
                />
                <button type="button" onClick={() => setShowConf(v => !v)}
                  style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", padding: 0,
                    color: "#9ca3af", display: "flex", alignItems: "center",
                  }}>
                  {showConf ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {confirm && confirm !== password && (
                <p style={{ fontSize: 11, color: "#ef4444", marginTop: 4, fontWeight: 600 }}>
                  Password tidak cocok
                </p>
              )}
              {confirm && confirm === password && (
                <p style={{ fontSize: 11, color: "#22c55e", marginTop: 4, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                  <Check size={11} /> Password cocok
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              style={{
                width: "100%", padding: "14px",
                borderRadius: 14, border: "none",
                cursor: loading || success ? "not-allowed" : "pointer",
                background: loading || success ? "#d1d5db" : `linear-gradient(135deg,${PRIMARY},${SECONDARY})`,
                color: "#fff", fontSize: 15, fontWeight: 800,
                letterSpacing: 0.3, transition: "all 0.2s",
              }}
              onMouseEnter={e => { if (!loading && !success) e.target.style.opacity = "0.92"; }}
              onMouseLeave={e => { e.target.style.opacity = "1"; }}
            >
              {loading ? "Mendaftarkan..." : success ? "Berhasil!" : "Daftar Sekarang"}
            </button>
          </form>

          {/* Go to Login */}
          <div style={{ textAlign: "center", marginTop: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <ArrowLeft size={13} color="#6b7280" />
            <span style={{ fontSize: 13, color: "#6b7280" }}>Sudah punya akun? </span>
            <button
              onClick={onGoLogin}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 800, color: PRIMARY, padding: 0,
              }}
            >
              Masuk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}