import { useState } from "react";
import {
  UtensilsCrossed, QrCode, ShoppingBag, TrendingUp,
  Users, Clock, Star, ArrowUpRight
} from "lucide-react";

const STATS = [
  { label: "Total Menu", value: "13", icon: UtensilsCrossed, color: "#f59e0b", bg: "#fef3c7", delta: "+2 bulan ini" },
  { label: "Meja Aktif", value: "8", icon: QrCode, color: "#6366f1", bg: "#ede9fe", delta: "dari 10 meja" },
  { label: "Pesanan Hari Ini", value: "47", icon: ShoppingBag, color: "#10b981", bg: "#d1fae5", delta: "+12% vs kemarin" },
  { label: "Pendapatan", value: "Rp 2,4jt", icon: TrendingUp, color: "#ef4444", bg: "#fee2e2", delta: "hari ini" },
];

const RECENT_ORDERS = [
  { id: "ORD-047", meja: 3, items: "Es Kopi Susu, Nasi Goreng", total: 57000, status: "Selesai", time: "14:32" },
  { id: "ORD-046", meja: 7, items: "Matcha Latte x2, Tiramisu", total: 91000, status: "Diproses", time: "14:28" },
  { id: "ORD-045", meja: 1, items: "Ayam Bakar, Teh Tarik", total: 55000, status: "Selesai", time: "14:15" },
  { id: "ORD-044", meja: 5, items: "Kentang Goreng x2, Es Coklat", total: 58000, status: "Selesai", time: "14:01" },
  { id: "ORD-043", meja: 2, items: "Nasi Goreng Spesial", total: 35000, status: "Menunggu", time: "13:55" },
];

const TOP_MENU = [
  { name: "Es Kopi Susu", sold: 128, revenue: 2816000 },
  { name: "Nasi Goreng Spesial", sold: 95, revenue: 3325000 },
  { name: "Matcha Latte", sold: 87, revenue: 2436000 },
  { name: "Ayam Bakar", sold: 64, revenue: 2560000 },
  { name: "Kentang Goreng", sold: 59, revenue: 1180000 },
];

function statusStyle(s) {
  if (s === "Selesai") return { background: "#d1fae5", color: "#065f46" };
  if (s === "Diproses") return { background: "#fef3c7", color: "#92400e" };
  return { background: "#e0e7ff", color: "#3730a3" };
}

export default function Dashboard() {
  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111827" }}>
          Selamat datang kembali! 👋
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 14, color: "#6b7280" }}>
          Ini ringkasan aktivitas Kafe Santai hari ini.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        {STATS.map(s => (
          <div key={s.label} style={{
            background: "#fff", borderRadius: 16, padding: "1.25rem",
            border: "1px solid #f3f4f6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={20} color={s.color} />
              </div>
              <ArrowUpRight size={16} color="#9ca3af" />
            </div>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#111827" }}>{s.value}</p>
            <p style={{ margin: "2px 0 0", fontSize: 13, fontWeight: 600, color: "#6b7280" }}>{s.label}</p>
            <p style={{ margin: "6px 0 0", fontSize: 11, color: s.color, fontWeight: 600 }}>{s.delta}</p>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>

        {/* Recent Orders */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #f3f4f6", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ padding: "1.25rem 1.25rem 1rem", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#111827" }}>Pesanan Terbaru</p>
            <span style={{ fontSize: 11, color: "#6366f1", fontWeight: 700 }}>Hari ini</span>
          </div>
          {RECENT_ORDERS.map((o, i) => (
            <div key={o.id} style={{
              padding: "12px 1.25rem",
              borderBottom: i < RECENT_ORDERS.length - 1 ? "1px solid #f9fafb" : "none",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 800, color: "#374151",
              }}>
                {o.meja}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#111827" }}>{o.id}</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {o.items}
                </p>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#111827" }}>
                  Rp{o.total.toLocaleString("id-ID")}
                </p>
                <span style={{
                  display: "inline-block", marginTop: 3,
                  fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                  ...statusStyle(o.status),
                }}>
                  {o.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Top Menu */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #f3f4f6", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ padding: "1.25rem 1.25rem 1rem", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#111827" }}>Menu Terlaris</p>
            <span style={{ fontSize: 11, color: "#f59e0b", fontWeight: 700 }}>Bulan ini</span>
          </div>
          {TOP_MENU.map((m, i) => {
            const maxSold = TOP_MENU[0].sold;
            const pct = Math.round((m.sold / maxSold) * 100);
            return (
              <div key={m.name} style={{ padding: "12px 1.25rem", borderBottom: i < TOP_MENU.length - 1 ? "1px solid #f9fafb" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: 6,
                      background: i === 0 ? "#fef3c7" : "#f9fafb",
                      color: i === 0 ? "#92400e" : "#6b7280",
                      fontSize: 11, fontWeight: 800,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>{i + 1}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{m.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#6b7280" }}>{m.sold} terjual</span>
                </div>
                <div style={{ height: 6, borderRadius: 4, background: "#f3f4f6", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: 4,
                    background: i === 0 ? "linear-gradient(90deg,#f59e0b,#ea580c)" : "#c7d2fe",
                    width: `${pct}%`, transition: "width 0.5s ease",
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}