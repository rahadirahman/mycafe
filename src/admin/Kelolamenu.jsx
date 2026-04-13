import { useState } from "react";
import { Plus, Pencil, Trash2, Search, X, Check, Image, Tag, DollarSign, List } from "lucide-react";

const KATEGORI_OPTS = ["Minuman", "Makanan", "Snack", "Dessert"];

const INITIAL_MENU = [
  { id: 1, name: "Es Kopi Susu", price: 22000, kategori: "Minuman", badge: "Best Seller", image_url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&q=80", active: true },
  { id: 2, name: "Matcha Latte", price: 28000, kategori: "Minuman", badge: "Favorit", image_url: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=200&q=80", active: true },
  { id: 3, name: "Teh Tarik", price: 15000, kategori: "Minuman", badge: "", image_url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80", active: true },
  { id: 4, name: "Es Coklat", price: 18000, kategori: "Minuman", badge: "", image_url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80", active: true },
  { id: 5, name: "Nasi Goreng Spesial", price: 35000, kategori: "Makanan", badge: "Best Seller", image_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&q=80", active: true },
  { id: 6, name: "Mie Goreng Ayam", price: 30000, kategori: "Makanan", badge: "", image_url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&q=80", active: true },
  { id: 7, name: "Soto Ayam", price: 25000, kategori: "Makanan", badge: "", image_url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&q=80", active: true },
  { id: 8, name: "Ayam Bakar", price: 40000, kategori: "Makanan", badge: "Favorit", image_url: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=200&q=80", active: true },
  { id: 9, name: "Kentang Goreng", price: 20000, kategori: "Snack", badge: "Favorit", image_url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&q=80", active: true },
  { id: 10, name: "Pisang Goreng", price: 15000, kategori: "Snack", badge: "", image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80", active: true },
  { id: 11, name: "Es Krim Vanilla", price: 22000, kategori: "Dessert", badge: "Best Seller", image_url: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&q=80", active: true },
  { id: 12, name: "Tiramisu", price: 35000, kategori: "Dessert", badge: "", image_url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&q=80", active: true },
  { id: 13, name: "Pudding Coklat", price: 18000, kategori: "Dessert", badge: "", image_url: "https://images.unsplash.com/photo-1541599188778-cdc73298e8fd?w=200&q=80", active: true },
];

const EMPTY_FORM = { name: "", price: "", kategori: "Minuman", badge: "", image_url: "", active: true };

function badgeStyle(b) {
  if (b === "Best Seller") return { background: "#fef3c7", color: "#92400e" };
  if (b === "Favorit") return { background: "#fce7f3", color: "#9d174d" };
  return { background: "#f3f4f6", color: "#6b7280" };
}

function MenuModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(item ? { ...item, price: String(item.price) } : { ...EMPTY_FORM });
  const [imgErr, setImgErr] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = () => {
    if (!form.name.trim()) return alert("Nama menu wajib diisi");
    if (!form.price || isNaN(Number(form.price))) return alert("Harga tidak valid");
    setSaving(true);
    setTimeout(() => {
      onSave({ ...form, price: Number(form.price) });
      setSaving(false);
    }, 400);
  };

  const inputStyle = {
    width: "100%", boxSizing: "border-box", padding: "10px 12px",
    border: "1.5px solid #e5e7eb", borderRadius: 10, fontSize: 14,
    color: "#111827", background: "#fafafa", outline: "none",
    fontFamily: "inherit", transition: "border-color 0.15s",
  };

  const labelStyle = { display: "block", fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 5 };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.5)", display: "flex",
      alignItems: "center", justifyContent: "center", padding: "1rem",
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, width: "100%", maxWidth: 480,
        maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
      }}>
        {/* Header */}
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#111827" }}>
            {item ? "Edit Menu" : "Tambah Menu Baru"}
          </p>
          <button onClick={onClose} style={{ background: "#f3f4f6", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} color="#374151" />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "1.5rem", overflowY: "auto", flex: 1 }}>

          {/* Preview gambar */}
          <div style={{ marginBottom: 16 }}>
            <div style={{
              width: "100%", height: 140, borderRadius: 14, overflow: "hidden",
              background: "#f9fafb", border: "1.5px dashed #e5e7eb",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {form.image_url && !imgErr ? (
                <img src={form.image_url} alt="" onError={() => setImgErr(true)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ textAlign: "center", color: "#9ca3af" }}>
                  <Image size={32} />
                  <p style={{ margin: "4px 0 0", fontSize: 12 }}>Preview gambar</p>
                </div>
              )}
            </div>
          </div>

          {/* URL Gambar */}
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>URL Gambar</label>
            <input style={inputStyle} value={form.image_url} placeholder="https://..." onChange={e => { set("image_url", e.target.value); setImgErr(false); }}
              onFocus={e => e.target.style.borderColor = "#f59e0b"}
              onBlur={e => e.target.style.borderColor = "#e5e7eb"} />
          </div>

          {/* Nama */}
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Nama Menu *</label>
            <input style={inputStyle} value={form.name} placeholder="Contoh: Es Kopi Susu" onChange={e => set("name", e.target.value)}
              onFocus={e => e.target.style.borderColor = "#f59e0b"}
              onBlur={e => e.target.style.borderColor = "#e5e7eb"} />
          </div>

          {/* Harga */}
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Harga (Rp) *</label>
            <input style={inputStyle} type="number" value={form.price} placeholder="Contoh: 22000" onChange={e => set("price", e.target.value)}
              onFocus={e => e.target.style.borderColor = "#f59e0b"}
              onBlur={e => e.target.style.borderColor = "#e5e7eb"} />
          </div>

          {/* Kategori & Badge */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
            <div>
              <label style={labelStyle}>Kategori</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.kategori} onChange={e => set("kategori", e.target.value)}
                onFocus={e => e.target.style.borderColor = "#f59e0b"}
                onBlur={e => e.target.style.borderColor = "#e5e7eb"}>
                {KATEGORI_OPTS.map(k => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Badge</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.badge} onChange={e => set("badge", e.target.value)}
                onFocus={e => e.target.style.borderColor = "#f59e0b"}
                onBlur={e => e.target.style.borderColor = "#e5e7eb"}>
                <option value="">Tidak ada</option>
                <option>Best Seller</option>
                <option>Favorit</option>
              </select>
            </div>
          </div>

          {/* Status aktif */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => set("active", !form.active)}
              style={{
                width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
                background: form.active ? "#f59e0b" : "#d1d5db",
                transition: "background 0.2s", position: "relative", padding: 0,
              }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 3,
                left: form.active ? 23 : 3, transition: "left 0.2s",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }} />
            </button>
            <span style={{ fontSize: 13, fontWeight: 600, color: form.active ? "#065f46" : "#6b7280" }}>
              {form.active ? "Menu Aktif" : "Menu Nonaktif"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid #f3f4f6", display: "flex", gap: 10 }}>
          <button onClick={onClose}
            style={{ flex: 1, padding: "11px", borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#fff", fontSize: 14, fontWeight: 700, color: "#374151", cursor: "pointer" }}>
            Batal
          </button>
          <button onClick={handleSave} disabled={saving}
            style={{
              flex: 2, padding: "11px", borderRadius: 12, border: "none",
              background: saving ? "#d1d5db" : "linear-gradient(135deg,#f59e0b,#ea580c)",
              fontSize: 14, fontWeight: 700, color: "#fff", cursor: saving ? "not-allowed" : "pointer",
            }}>
            {saving ? "Menyimpan..." : item ? "Simpan Perubahan" : "Tambah Menu"}
          </button>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirm({ item, onConfirm, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ background: "#fff", borderRadius: 20, width: "100%", maxWidth: 360, padding: "2rem", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#fee2e2", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Trash2 size={24} color="#ef4444" />
        </div>
        <p style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800, color: "#111827" }}>Hapus Menu?</p>
        <p style={{ margin: "0 0 24px", fontSize: 13, color: "#6b7280" }}>
          <b>{item.name}</b> akan dihapus secara permanen.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1.5px solid #e5e7eb", background: "#fff", fontWeight: 700, color: "#374151", cursor: "pointer", fontSize: 14 }}>Batal</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: 12, borderRadius: 12, border: "none", background: "#ef4444", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Hapus</button>
        </div>
      </div>
    </div>
  );
}

export default function KelolMenu() {
  const [menus, setMenus] = useState(INITIAL_MENU);
  const [search, setSearch] = useState("");
  const [filterKat, setFilterKat] = useState("Semua");
  const [modalItem, setModalItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const filtered = menus.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchKat = filterKat === "Semua" || m.kategori === filterKat;
    return matchSearch && matchKat;
  });

  const handleSave = (form) => {
    if (form.id) {
      setMenus(prev => prev.map(m => m.id === form.id ? form : m));
      showToast("Menu berhasil diperbarui!");
    } else {
      const newItem = { ...form, id: Date.now() };
      setMenus(prev => [...prev, newItem]);
      showToast("Menu baru berhasil ditambahkan!");
    }
    setShowModal(false);
    setModalItem(null);
  };

  const handleDelete = () => {
    setMenus(prev => prev.filter(m => m.id !== deleteItem.id));
    setDeleteItem(null);
    showToast("Menu berhasil dihapus.");
  };

  const toggleActive = (id) => {
    setMenus(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));
  };

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 24, right: 24, zIndex: 200,
          background: "#111827", color: "#fff", padding: "12px 20px",
          borderRadius: 12, fontSize: 13, fontWeight: 600,
          display: "flex", alignItems: "center", gap: 8,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.2s ease",
        }}>
          <Check size={16} color="#4ade80" /> {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>{menus.length} total menu · {menus.filter(m => m.active).length} aktif</p>
        </div>
        <button onClick={() => { setModalItem(null); setShowModal(true); }}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "10px 18px",
            borderRadius: 12, border: "none", background: "linear-gradient(135deg,#f59e0b,#ea580c)",
            color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}>
          <Plus size={17} /> Tambah Menu
        </button>
      </div>

      {/* Filter & Search */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama menu..."
            style={{
              width: "100%", boxSizing: "border-box", padding: "9px 12px 9px 36px",
              border: "1.5px solid #e5e7eb", borderRadius: 10, fontSize: 14,
              outline: "none", background: "#fff", color: "#111827",
            }} />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Semua", ...KATEGORI_OPTS].map(k => (
            <button key={k} onClick={() => setFilterKat(k)}
              style={{
                padding: "8px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
                border: filterKat === k ? "none" : "1.5px solid #e5e7eb",
                background: filterKat === k ? "#f59e0b" : "#fff",
                color: filterKat === k ? "#fff" : "#6b7280",
              }}>
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #f3f4f6", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "#9ca3af" }}>
            <List size={40} style={{ margin: "0 auto 12px", display: "block" }} />
            <p style={{ margin: 0, fontWeight: 600 }}>Tidak ada menu ditemukan</p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
              <thead>
                <tr style={{ background: "#f9fafb" }}>
                  {["Menu", "Kategori", "Harga", "Badge", "Status", "Aksi"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#6b7280", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, i) => (
                  <tr key={m.id} style={{ borderTop: "1px solid #f9fafb", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, overflow: "hidden", flexShrink: 0, background: "#f3f4f6" }}>
                          {m.image_url ? (
                            <img src={m.image_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              onError={e => { e.target.style.display = "none"; }} />
                          ) : (
                            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <Image size={16} color="#9ca3af" />
                            </div>
                          )}
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{m.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>{m.kategori}</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
                        Rp{Number(m.price).toLocaleString("id-ID")}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      {m.badge ? (
                        <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, ...badgeStyle(m.badge) }}>
                          {m.badge}
                        </span>
                      ) : <span style={{ color: "#d1d5db", fontSize: 12 }}>—</span>}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <button onClick={() => toggleActive(m.id)}
                        style={{
                          width: 40, height: 22, borderRadius: 11, border: "none", cursor: "pointer",
                          background: m.active ? "#f59e0b" : "#e5e7eb",
                          position: "relative", padding: 0, transition: "background 0.2s",
                        }}>
                        <div style={{
                          width: 16, height: 16, borderRadius: "50%", background: "#fff",
                          position: "absolute", top: 3,
                          left: m.active ? 21 : 3, transition: "left 0.2s",
                        }} />
                      </button>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => { setModalItem(m); setShowModal(true); }}
                          style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Pencil size={14} color="#374151" />
                        </button>
                        <button onClick={() => setDeleteItem(m)}
                          style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #fee2e2", background: "#fff5f5", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <MenuModal item={modalItem} onSave={handleSave} onClose={() => { setShowModal(false); setModalItem(null); }} />
      )}
      {deleteItem && (
        <DeleteConfirm item={deleteItem} onConfirm={handleDelete} onClose={() => setDeleteItem(null)} />
      )}

      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}