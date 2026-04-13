import { useState, useRef, useEffect } from "react";
import { QrCode, Download, Printer, Plus, Minus, RefreshCw, Check, ExternalLink } from "lucide-react";

const CAFE_ID = "kafe-santai";
const BASE_URL = typeof window !== "undefined" ? window.location.origin : "http://localhost:5173";

function getHomeUrl(mejaId) {
  return `${BASE_URL}/?cafe_id=${CAFE_ID}&table=${mejaId}`;
}

function QRImage({ url, size = 200 }) {
  const [src, setSrc] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    const encoded = encodeURIComponent(url);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&margin=10&color=1e1b4b`;
    const img = new Image();
    img.onload = () => { setSrc(qrUrl); setLoading(false); };
    img.onerror = () => { setError(true); setLoading(false); };
    img.src = qrUrl;
  }, [url, size]);

  if (loading) return (
    <div style={{ width: size, height: size, background: "#f9fafb", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RefreshCw size={24} color="#9ca3af" style={{ animation: "spin 1s linear infinite" }} />
    </div>
  );

  if (error) return (
    <div style={{ width: size, height: size, background: "#fef2f2", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
      <QrCode size={32} color="#ef4444" />
      <p style={{ margin: 0, fontSize: 11, color: "#ef4444", fontWeight: 600 }}>QR gagal dimuat</p>
    </div>
  );

  return <img src={src} alt="QR Code" style={{ width: size, height: size, borderRadius: 8, display: "block" }} />;
}

function QRCard({ meja, selected, onClick }) {
  const url = getHomeUrl(meja);
  return (
    <div onClick={onClick} style={{
      background: "#fff", borderRadius: 16, padding: "1.25rem",
      border: selected ? "2px solid #f59e0b" : "1px solid #f3f4f6",
      cursor: "pointer", transition: "all 0.15s",
      boxShadow: selected ? "0 0 0 4px rgba(245,158,11,0.15)" : "0 1px 4px rgba(0,0,0,0.04)",
      position: "relative",
    }}>
      {selected && (
        <div style={{
          position: "absolute", top: 10, right: 10,
          width: 24, height: 24, borderRadius: "50%", background: "#f59e0b",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Check size={13} color="#fff" strokeWidth={3} />
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
        <QRImage url={url} size={120} />
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#111827" }}>Meja {meja}</p>
        <p style={{ margin: "4px 0 0", fontSize: 10, color: "#9ca3af", wordBreak: "break-all", lineHeight: 1.4 }}>
          {url.replace(BASE_URL, "...")}
        </p>
      </div>
    </div>
  );
}

function PrintModal({ mejas, onClose }) {
  const printRef = useRef();

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <html><head><title>QR Code Meja - Kafe Santai</title>
      <style>
        body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; }
        .grid { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }
        .card { border: 2px solid #e5e7eb; border-radius: 16px; padding: 20px; text-align: center; width: 200px; break-inside: avoid; }
        .card img { display: block; margin: 0 auto 10px; }
        .title { font-size: 18px; font-weight: 800; color: #111827; margin: 0 0 4px; }
        .brand { font-size: 11px; color: #9ca3af; margin: 0; }
        .url { font-size: 9px; color: #6b7280; margin-top: 6px; word-break: break-all; }
        @media print { body { padding: 10px; } }
      </style></head><body>
      <div class="grid">
        ${mejas.map(m => {
          const url = getHomeUrl(m);
          const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(url)}&margin=10&color=1e1b4b`;
          return `<div class="card">
            <img src="${qrSrc}" width="160" height="160" />
            <p class="title">Meja ${m}</p>
            <p class="brand">Kafe Santai</p>
            <p class="url">${url}</p>
          </div>`;
        }).join("")}
      </div>
      </body></html>
    `);
    win.document.close();
    setTimeout(() => win.print(), 600);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ background: "#fff", borderRadius: 20, width: "100%", maxWidth: 420, padding: "2rem", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <p style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 800, color: "#111827" }}>Cetak QR Code</p>
        <p style={{ margin: "0 0 20px", fontSize: 13, color: "#6b7280" }}>
          {mejas.length} QR code akan dicetak untuk meja: <b>{mejas.join(", ")}</b>
        </p>
        <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 10, padding: "10px 14px", marginBottom: 20 }}>
          <p style={{ margin: 0, fontSize: 12, color: "#92400e", fontWeight: 600 }}>
            Pastikan browser mengizinkan popup untuk mencetak.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", color: "#374151" }}>
            Batal
          </button>
          <button onClick={handlePrint} style={{ flex: 2, padding: 12, borderRadius: 12, border: "none", background: "linear-gradient(135deg,#f59e0b,#ea580c)", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Printer size={17} /> Cetak Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GenerateQR() {
  const [jumlahMeja, setJumlahMeja] = useState(8);
  const [selected, setSelected] = useState([]);
  const [showPrint, setShowPrint] = useState(false);
  const [copied, setCopied] = useState("");

  const mejaList = Array.from({ length: jumlahMeja }, (_, i) => i + 1);

  const toggleSelect = (m) => {
    setSelected(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]);
  };

  const selectAll = () => setSelected(mejaList.map(m => m));
  const clearAll = () => setSelected([]);

  const copyUrl = (meja) => {
    const url = getHomeUrl(meja);
    navigator.clipboard.writeText(url).then(() => {
      setCopied(String(meja));
      setTimeout(() => setCopied(""), 1500);
    });
  };

  const downloadQR = (meja) => {
    const url = getHomeUrl(meja);
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(url)}&margin=20&color=1e1b4b`;
    const a = document.createElement("a");
    a.href = qrSrc;
    a.download = `QR-Meja-${meja}-KafeSantai.png`;
    a.target = "_blank";
    a.click();
  };

  return (
    <div>
      {/* Settings panel */}
      <div style={{
        background: "#fff", borderRadius: 16, padding: "1.25rem 1.5rem",
        border: "1px solid #f3f4f6", marginBottom: 20,
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16,
        justifyContent: "space-between",
      }}>
        <div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#111827" }}>Pengaturan Meja</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "#6b7280" }}>
            Setiap QR akan mengarahkan ke halaman menu kustomer
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          {/* Jumlah Meja */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>Jumlah Meja:</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f9fafb", borderRadius: 10, padding: "4px 8px", border: "1px solid #e5e7eb" }}>
              <button onClick={() => setJumlahMeja(v => Math.max(1, v - 1))}
                style={{ width: 28, height: 28, borderRadius: 8, border: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <Minus size={14} color="#374151" />
              </button>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#111827", minWidth: 28, textAlign: "center" }}>{jumlahMeja}</span>
              <button onClick={() => setJumlahMeja(v => Math.min(30, v + 1))}
                style={{ width: 28, height: 28, borderRadius: 8, border: "none", background: "#f59e0b", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Plus size={14} color="#fff" />
              </button>
            </div>
          </div>

          {/* Select all / clear */}
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={selectAll}
              style={{ padding: "7px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", background: "#fff", fontSize: 13, fontWeight: 600, color: "#374151", cursor: "pointer" }}>
              Pilih Semua
            </button>
            <button onClick={clearAll}
              style={{ padding: "7px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", background: "#fff", fontSize: 13, fontWeight: 600, color: "#374151", cursor: "pointer" }}>
              Batal Pilih
            </button>
          </div>

          {/* Print selected */}
          {selected.length > 0 && (
            <button onClick={() => setShowPrint(true)}
              style={{
                padding: "9px 18px", borderRadius: 12, border: "none",
                background: "linear-gradient(135deg,#f59e0b,#ea580c)",
                color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8,
              }}>
              <Printer size={16} /> Cetak ({selected.length})
            </button>
          )}
        </div>
      </div>

      {/* Info URL */}
      <div style={{
        background: "#ede9fe", border: "1px solid #c4b5fd", borderRadius: 12,
        padding: "10px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10,
      }}>
        <QrCode size={16} color="#6d28d9" />
        <p style={{ margin: 0, fontSize: 12, color: "#4c1d95", fontWeight: 600 }}>
          URL format: <code style={{ background: "#ddd6fe", padding: "1px 6px", borderRadius: 4 }}>{BASE_URL}/?cafe_id={CAFE_ID}&table=<b>[nomor meja]</b></code>
        </p>
      </div>

      {/* QR Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
        {mejaList.map(m => (
          <div key={m}>
            <QRCard meja={m} selected={selected.includes(m)} onClick={() => toggleSelect(m)} />
            {/* Action buttons */}
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <button onClick={() => copyUrl(m)}
                style={{
                  flex: 1, padding: "7px 0", borderRadius: 10,
                  border: "1.5px solid #e5e7eb", background: copied === String(m) ? "#f0fdf4" : "#fff",
                  fontSize: 11, fontWeight: 700, cursor: "pointer",
                  color: copied === String(m) ? "#15803d" : "#374151",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                }}>
                {copied === String(m) ? <><Check size={12} /> Disalin</> : <><ExternalLink size={12} /> Salin URL</>}
              </button>
              <button onClick={() => downloadQR(m)}
                style={{
                  flex: 1, padding: "7px 0", borderRadius: 10,
                  border: "none", background: "linear-gradient(135deg,#f59e0b,#ea580c)",
                  fontSize: 11, fontWeight: 700, cursor: "pointer", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                }}>
                <Download size={12} /> Unduh
              </button>
            </div>
          </div>
        ))}
      </div>

      {showPrint && (
        <PrintModal mejas={selected} onClose={() => setShowPrint(false)} />
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}