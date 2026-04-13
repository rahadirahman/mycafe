import { useState } from "react";
import {
  LayoutDashboard, UtensilsCrossed, QrCode, LogOut,
  ShoppingBag, Menu, X, ChevronRight, Users, TrendingUp
} from "lucide-react";
import Dashboard from "./../admin/Dashboard";
import KelolMenu from "./../admin/Kelolamenu";
import GenerateQR from "./../admin/Genereteqr";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "menu", label: "Kelola Menu", icon: UtensilsCrossed },
  { id: "qr", label: "Generate QR", icon: QrCode },
];

export default function AdminLayout({ onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = (() => {
    try { return JSON.parse(localStorage.getItem("MYCAFE_logged_in")) || { username: "Admin" }; }
    catch { return { username: "Admin" }; }
  })();

  const renderPage = () => {
    if (activePage === "dashboard") return <Dashboard />;
    if (activePage === "menu") return <KelolMenu />;
    if (activePage === "qr") return <GenerateQR />;
    return null;
  };

  const pageTitle = NAV.find(n => n.id === activePage)?.label ?? "";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }} />
      )}

      {/* SIDEBAR */}
      <aside style={{
        width: 240, flexShrink: 0,
        background: "linear-gradient(180deg, #1e1b4b 0%, #312e81 60%, #4c1d95 100%)",
        display: "flex", flexDirection: "column",
        position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50,
        transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s ease",
        boxShadow: "4px 0 24px rgba(0,0,0,0.15)",
      }}
        className="lg-sidebar">

        {/* Brand */}
        <div style={{ padding: "1.5rem 1.25rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "linear-gradient(135deg,#f59e0b,#ea580c)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <ShoppingBag size={20} color="#fff" />
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: "#fff" }}>Kafe Santai</p>
              <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Admin Panel</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "linear-gradient(135deg,#f59e0b,#ea580c)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 800, color: "#fff", flexShrink: 0,
            }}>
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user.username}
              </p>
              <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.45)" }}>Administrator</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "1rem 0.75rem", overflowY: "auto" }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: 1.5, textTransform: "uppercase", padding: "0 0.5rem", marginBottom: 8 }}>
            Menu Utama
          </p>
          {NAV.map(item => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button key={item.id}
                onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
                  background: isActive ? "rgba(255,255,255,0.15)" : "transparent",
                  color: isActive ? "#fff" : "rgba(255,255,255,0.6)",
                  fontSize: 14, fontWeight: isActive ? 700 : 500,
                  marginBottom: 2, textAlign: "left", transition: "all 0.15s",
                  borderLeft: isActive ? "3px solid #f59e0b" : "3px solid transparent",
                }}>
                <Icon size={18} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={14} />}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button onClick={onLogout}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: "rgba(239,68,68,0.15)", color: "#fca5a5",
              fontSize: 14, fontWeight: 600, transition: "all 0.15s",
            }}>
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, marginLeft: 0 }}>

        {/* Topbar */}
        <header style={{
          height: 60, background: "#fff", borderBottom: "1px solid #e5e7eb",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 1.25rem", position: "sticky", top: 0, zIndex: 30,
          boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setSidebarOpen(v => !v)}
              style={{
                width: 36, height: 36, borderRadius: 8, border: "1px solid #e5e7eb",
                background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}>
              {sidebarOpen ? <X size={18} color="#374151" /> : <Menu size={18} color="#374151" />}
            </button>
            <div>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#111827" }}>{pageTitle}</p>
              <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>Kafe Santai · Admin</p>
            </div>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg,#f59e0b,#ea580c)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 800, color: "#fff",
          }}>
            {user.username.charAt(0).toUpperCase()}
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: "1.5rem 1.25rem", overflowY: "auto" }}>
          {renderPage()}
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .lg-sidebar { transform: translateX(0) !important; position: fixed !important; }
          main { margin-left: 240px !important; }
        }
      `}</style>
    </div>
  );
}