import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  Search, ShoppingBag, ArrowLeft, Heart, Share2, Plus, Minus,
  Clock, MapPin, Flame, Leaf, Check, ExternalLink, RotateCcw,
  AlertCircle, RefreshCw, Image, MessageSquare
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA
// ─────────────────────────────────────────────────────────────────────────────

const DUMMY_CAFE = {
  nama_cafe: "Kafe Santai",
  alamat: "Jl. Merdeka No. 12, Bandung",
  logo_cafe: "",
  tema_colors: JSON.stringify({
    primary: "#f59e0b",
    secondary: "#ea580c",
    bg: "#f9fafb",
    text: "#111827",
  }),
};

const DUMMY_CATEGORIES = [
  { id: 1, nama_kategori: "Minuman", logo: "" },
  { id: 2, nama_kategori: "Makanan", logo: "" },
  { id: 3, nama_kategori: "Snack", logo: "" },
  { id: 4, nama_kategori: "Dessert", logo: "" },
];

const DUMMY_MENU = [
  // Minuman
  {
    id: 101, name: "Es Kopi Susu", price: 22000, category_id: 1,
    nama_kategori: "Minuman", badge: "Best Seller",
    tagline: "Kopi arabika pilihan dengan susu segar",
    description: "Kopi arabika pilihan dengan susu segar dan es batu berkualitas.",
    image_url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    variants: [
      { label: "Hot", harga_variant: 0, nama_group: "SUHU", id_menu: 101 },
      { label: "Iced", harga_variant: 2000, nama_group: "SUHU", id_menu: 101 },
    ],
  },
  {
    id: 102, name: "Matcha Latte", price: 28000, category_id: 1,
    nama_kategori: "Minuman", badge: "Favorit",
    tagline: "Matcha premium asal Jepang",
    description: "Matcha premium asal Jepang dipadukan susu oat yang creamy.",
    image_url: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80",
    variants: [
      { label: "Small", harga_variant: 0, nama_group: "UKURAN", id_menu: 102 },
      { label: "Medium", harga_variant: 5000, nama_group: "UKURAN", id_menu: 102 },
      { label: "Large", harga_variant: 9000, nama_group: "UKURAN", id_menu: 102 },
    ],
  },
  {
    id: 103, name: "Teh Tarik", price: 15000, category_id: 1,
    nama_kategori: "Minuman",
    tagline: "Teh khas Malaysia yang kaya rasa",
    image_url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
    variants: [],
  },
  {
    id: 104, name: "Es Coklat", price: 18000, category_id: 1,
    nama_kategori: "Minuman",
    tagline: "Coklat Belgian asli yang pekat dan manis",
    image_url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
    variants: [],
  },
  // Makanan
  {
    id: 201, name: "Nasi Goreng Spesial", price: 35000, category_id: 2,
    nama_kategori: "Makanan", badge: "Best Seller",
    tagline: "Nasi goreng dengan bumbu rahasia chef",
    description: "Nasi goreng dengan bumbu rahasia chef kami, dilengkapi telur dan ayam.",
    image_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
    variants: [
      { label: "Level 0", harga_variant: 0, nama_group: "LEVEL PEDAS", id_menu: 201 },
      { label: "Level 1", harga_variant: 0, nama_group: "LEVEL PEDAS", id_menu: 201 },
      { label: "Level 2", harga_variant: 0, nama_group: "LEVEL PEDAS", id_menu: 201 },
      { label: "Level 3 Extra", harga_variant: 2000, nama_group: "LEVEL PEDAS", id_menu: 201 },
    ],
  },
  {
    id: 202, name: "Mie Goreng Ayam", price: 30000, category_id: 2,
    nama_kategori: "Makanan",
    tagline: "Mie goreng dengan potongan ayam juicy",
    image_url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
    variants: [],
  },
  {
    id: 203, name: "Soto Ayam", price: 25000, category_id: 2,
    nama_kategori: "Makanan",
    tagline: "Soto ayam dengan kuah bening segar",
    image_url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
    variants: [],
  },
  {
    id: 204, name: "Ayam Bakar", price: 40000, category_id: 2,
    nama_kategori: "Makanan", badge: "Favorit",
    tagline: "Ayam bakar dengan bumbu kecap manis",
    image_url: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=400&q=80",
    variants: [],
  },
  // Snack
  {
    id: 301, name: "Kentang Goreng", price: 20000, category_id: 3,
    nama_kategori: "Snack", badge: "Favorit",
    tagline: "Kentang goreng crispy dengan saus pilihan",
    image_url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80",
    variants: [],
  },
  {
    id: 302, name: "Pisang Goreng", price: 15000, category_id: 3,
    nama_kategori: "Snack",
    tagline: "Pisang goreng tepung dengan meses coklat",
    image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80",
    variants: [],
  },
  {
    id: 303, name: "Lumpia Goreng", price: 18000, category_id: 3,
    nama_kategori: "Snack",
    tagline: "Lumpia isi sayuran dan daging pilihan",
    image_url: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80",
    variants: [],
  },
  // Dessert
  {
    id: 401, name: "Es Krim Vanilla", price: 22000, category_id: 4,
    nama_kategori: "Dessert", badge: "Best Seller",
    tagline: "Es krim vanila premium dengan topping",
    image_url: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&q=80",
    variants: [],
  },
  {
    id: 402, name: "Tiramisu", price: 35000, category_id: 4,
    nama_kategori: "Dessert",
    tagline: "Tiramisu klasik Italia yang lembut",
    image_url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
    variants: [],
  },
  {
    id: 403, name: "Pudding Coklat", price: 18000, category_id: 4,
    nama_kategori: "Dessert",
    tagline: "Pudding coklat lembut dengan saus karamel",
    image_url: "https://images.unsplash.com/photo-1541599188778-cdc73298e8fd?w=400&q=80",
    variants: [],
  },
];

const DUMMY_MEJA = "5";
const DUMMY_CAFE_ID = "kafe-santai";

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function parseTheme(raw) {
  const DEF = { primary: "#f59e0b", secondary: "#ea580c", bg: "#f9fafb", text: "#111827" };
  if (!raw) return DEF;
  try {
    const p = typeof raw === "string" ? JSON.parse(raw) : raw;
    return {
      primary: p.primary ?? DEF.primary,
      secondary: p.secondary ?? DEF.secondary,
      bg: p.bg ?? DEF.bg,
      text: p.text ?? DEF.text,
    };
  } catch { return DEF; }
}

function ha(hex, a) {
  try {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  } catch { return hex; }
}

function applyThemeVars(theme) {
  const vars = [
    `--p:${theme.primary}`, `--s:${theme.secondary}`, `--bg:${theme.bg}`, `--tx:${theme.text}`,
    `--on-p:#ffffff`, `--p-20:${ha(theme.primary, 0.2)}`,
    `--bg-soft:${ha(theme.primary, 0.07)}`,
    `--grad:linear-gradient(135deg,${theme.primary},${theme.secondary})`,
  ].join(";");
  document.documentElement.setAttribute("style", vars);
}

function normalizeMenuItem(item) {
  const rawCatId = item.category_id ?? item.kategori_id ?? item.id_kategori ?? item.cat_id ?? null;
  const variantRaw = item.variants ?? [];
  const namaGroups = [...new Set(
    variantRaw.map(v => v.nama_group ?? "").filter(Boolean)
  )];
  return {
    id: item.id,
    name: item.name ?? item.nama_menu ?? item.nama ?? "",
    price: Number(item.price ?? item.harga ?? 0),
    image_url: item.image_url ?? item.image ?? "",
    category: item.category ?? item.nama_kategori ?? item.kategori ?? "",
    categoryId: rawCatId !== null ? String(rawCatId) : "",
    _raw: item,
    badge: item.badge ?? null,
    tagline: item.tagline ?? item.deskripsi_singkat ?? "",
    description: item.description ?? item.deskripsi ?? "",
    namaGroups,
    variants: variantRaw.map(v => ({
      id: v.id ?? `${v.nama_group}_${v.label}`,
      label: v.label ?? v.nama ?? "",
      harga_variant: Number(v.harga_variant ?? 0),
      namaGroup: v.nama_group ?? "",
    })),
    related: item.related ?? [],
  };
}

function buildMenuDatabase(arr = []) {
  return Object.fromEntries(arr.map(i => { const n = normalizeMenuItem(i); return [n.id, n]; }));
}

function buildCategorySections(cats, db) {
  const all = Object.values(db);
  return cats.map(cat => {
    const s = String(cat.id);
    const ids = all.filter(item => item.categoryId === s).map(i => i.id);
    return { ...cat, items: ids };
  }).filter(c => c.items.length > 0);
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function MenuImage({ src, alt, className = "w-full h-full object-cover" }) {
  const [err, setErr] = useState(false);
  if (!src || err) return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: "var(--bg-soft)" }}>
      <Image size={28} style={{ color: "var(--p)", opacity: 0.35 }} />
    </div>
  );
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} />;
}

function MenuCard({ item, qty = 0, onAdd, onRemove, onClick }) {
  const isHot = item?.badge === "Best Seller" || item?.badge === "Favorit";
  return (
    <div
      className="flex-shrink-0 w-44 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-32 overflow-hidden" style={{ background: "var(--bg-soft)" }}>
        <MenuImage src={item?.image_url} alt={item?.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        {item?.badge && (
          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shadow">
            {item.badge}
          </div>
        )}
        {isHot && (
          <div className="absolute bottom-2 left-2 flex items-center gap-0.5 bg-black/60 backdrop-blur-sm rounded-full px-1.5 py-0.5">
            <Flame size={9} className="text-orange-400" />
            <span className="text-[9px] text-orange-300 font-bold">Hot</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <p className="font-extrabold text-gray-900 text-sm leading-tight line-clamp-2 min-h-[2.5rem]">{item?.name}</p>
        {item?.tagline && (
          <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed mt-1 min-h-[2.25rem]">{item.tagline}</p>
        )}
        <div className="flex items-center justify-between mt-2" onClick={e => e.stopPropagation()}>
          <p className="font-extrabold text-base leading-none" style={{ color: "var(--p)" }}>
            Rp{Number(item?.price || 0).toLocaleString("id-ID")}
          </p>
          {qty > 0 ? (
            <div className="flex items-center gap-2 rounded-xl px-2 py-1 border"
              style={{ background: "var(--bg-soft)", borderColor: "var(--p-20)" }}>
              <button onClick={() => onRemove?.(item?.id)}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                style={{ background: "var(--p)" }}>−</button>
              <span className="font-bold text-xs w-4 text-center" style={{ color: "var(--s)" }}>{qty}</span>
              <button onClick={onAdd}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                style={{ background: "var(--p)" }}>+</button>
            </div>
          ) : (
            <button onClick={onAdd}
              className="px-2.5 py-1 rounded-xl text-[10px] font-extrabold hover:scale-105 transition-all whitespace-nowrap"
              style={{ background: "var(--grad)", color: "var(--on-p)" }}>
              + Tambah
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT GROUP SECTION
// ─────────────────────────────────────────────────────────────────────────────

function VariantGroupSection({ namaGroup, variants = [], selectedId, onSelect }) {
  return (
    <div className="mb-1">
      <div className="px-5 pt-5 pb-2">
        <p className="text-base font-extrabold text-gray-900 uppercase tracking-wide">{namaGroup}</p>
        <p className="text-xs font-semibold mt-0.5" style={{ color: "var(--p)" }}>Harus dipilih maks. 1</p>
      </div>
      <div className="h-px mx-5 bg-gray-100 mb-1" />
      {variants.length === 0 && (
        <p className="px-5 py-3 text-xs text-gray-400">Tidak ada varian untuk grup ini</p>
      )}
      {variants.map((v, idx) => {
        const vid = v.id ?? idx;
        const isSelected = selectedId === vid;
        const hargaVariant = Number(v.harga_variant ?? 0);
        return (
          <div key={vid}>
            <button
              onClick={() => onSelect(isSelected ? null : vid, v)}
              className="w-full flex items-center justify-between px-5 py-4 transition-colors hover:bg-gray-50 active:bg-gray-100"
            >
              <span className="text-sm font-semibold text-gray-800">
                {v.label}
                {hargaVariant > 0 && (
                  <span className="ml-2 font-bold" style={{ color: "var(--p)" }}>
                    (+ Rp {hargaVariant.toLocaleString("id-ID")})
                  </span>
                )}
              </span>
              <div className="w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all"
                style={isSelected
                  ? { background: "var(--p)", borderColor: "var(--p)" }
                  : { background: "white", borderColor: "#d1d5db" }
                }>
                {isSelected && <Check size={13} className="text-white" strokeWidth={3} />}
              </div>
            </button>
            {idx < variants.length - 1 && <div className="h-px mx-5 bg-gray-100" />}
          </div>
        );
      })}
      <div className="h-2 bg-gray-50 mt-2" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MENU DETAIL SHEET
// ─────────────────────────────────────────────────────────────────────────────

function MenuDetailSheet({ item, menuDatabase, onClose, onAddToCart, onOpenItem }) {
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [catatan, setCatatan] = useState("");
  const [selectedVariants, setSelectedVariants] = useState({});

  const activeItem = item;
  const namaGroups = activeItem?.namaGroups ?? [];

  const extraPrice = Object.values(selectedVariants).reduce((sum, sel) => {
    return sum + Number(sel?.variantObj?.harga_variant ?? 0);
  }, 0);
  const currentPrice = (activeItem?.price ?? 0) + extraPrice;
  const totalPrice = currentPrice * qty;

  const handleSelect = (namaGroup, variantId, variantObj) => {
    setSelectedVariants(prev => ({
      ...prev,
      [namaGroup]: variantId === null ? null : { id: variantId, variantObj },
    }));
  };

  const handleAdd = () => {
    setAddedToCart(true);
    const pickedVariants = Object.entries(selectedVariants)
      .filter(([, v]) => v !== null)
      .map(([namaGroup, v]) => ({
        namaGroup,
        id: v.id,
        label: v.variantObj?.label ?? "",
        hargaVariant: Number(v.variantObj?.harga_variant ?? 0),
      }));
    onAddToCart(activeItem.id, qty, currentPrice, { variants: pickedVariants, catatan: catatan.trim() });
    setTimeout(() => { setAddedToCart(false); onClose(); }, 1200);
  };

  const relatedItems = Object.values(menuDatabase).filter(m => activeItem?.related?.includes(m.id));

  return (
    <div className="fixed inset-0 z-50 flex items-end"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div className="relative bg-white w-full max-w-md mx-auto rounded-t-[2rem] overflow-hidden"
        style={{ maxHeight: "92vh" }} onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-2" />
        <div className="flex items-start justify-between px-5 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--p)" }}>{activeItem?.category || ""}</p>
            <h2 className="text-xl font-extrabold text-gray-900 leading-tight line-clamp-2">{activeItem?.name}</h2>
            <p className="text-sm font-extrabold mt-1" style={{ color: "var(--p)" }}>Rp{Number(activeItem?.price || 0).toLocaleString("id-ID")}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
            <span className="text-gray-600 font-bold text-xl leading-none">×</span>
          </button>
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: "calc(92vh - 170px)", paddingBottom: 140 }}>
          <div className="px-5 pb-4">
            <div className="w-full h-44 rounded-2xl overflow-hidden border border-gray-100" style={{ background: "var(--bg-soft)" }}>
              <MenuImage src={activeItem?.image_url} alt={activeItem?.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {namaGroups.length > 0 && (
            <div className="border-t border-gray-100">
              {namaGroups.map(namaGroup => (
                <VariantGroupSection
                  key={namaGroup}
                  namaGroup={namaGroup}
                  variants={activeItem.variants?.filter(v => v.namaGroup === namaGroup) ?? []}
                  selectedId={selectedVariants[namaGroup]?.id ?? null}
                  onSelect={(variantId, variantObj) => handleSelect(namaGroup, variantId, variantObj)}
                />
              ))}
            </div>
          )}

          <div className="px-5 py-5 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-900">Catatan</p>
              <p className="text-[10px] text-gray-400">opsional</p>
            </div>
            <textarea
              value={catatan}
              onChange={e => setCatatan(e.target.value)}
              placeholder="Contoh: Tidak pakai bawang..."
              maxLength={200}
              rows={3}
              className="w-full mt-2 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 resize-none outline-none bg-white rounded-2xl border-2"
              style={{ borderColor: catatan ? "var(--p)" : "#e5e7eb" }}
            />
            <div className="mt-1 text-right">
              <span className="text-[10px] text-gray-400">{catatan.length}/200</span>
            </div>
          </div>

          {relatedItems.length > 0 && (
            <div className="px-5 pb-6 border-t border-gray-100">
              <h3 className="text-base font-bold text-gray-900 mb-4 pt-5">Menu Lainnya</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {relatedItems.map(rel => (
                  <div key={rel.id} onClick={() => onOpenItem(rel)}
                    className="flex-shrink-0 w-36 bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg cursor-pointer">
                    <div className="h-24 overflow-hidden" style={{ background: "var(--bg-soft)" }}>
                      <MenuImage src={rel.image_url} alt={rel.name} />
                    </div>
                    <div className="p-3">
                      <p className="font-bold text-gray-900 text-xs line-clamp-1">{rel.name}</p>
                      <p className="font-bold text-xs mt-1" style={{ color: "var(--p)" }}>Rp{Number(rel.price || 0).toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-100 px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Total Harga</p>
              <p className="text-2xl font-extrabold text-gray-900">Rp{Number(totalPrice || 0).toLocaleString("id-ID")}</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2 border-2"
              style={{ background: "var(--bg-soft)", borderColor: "var(--p-20)" }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-sm">
                <Minus size={16} style={{ color: "var(--p)" }} />
              </button>
              <span className="font-extrabold text-gray-900 text-lg w-6 text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-xl shadow-sm"
                style={{ background: "var(--grad)", color: "var(--on-p)" }}>
                <Plus size={16} />
              </button>
            </div>
          </div>
          <button onClick={handleAdd}
            className="w-full py-4 rounded-2xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            style={addedToCart ? { background: "#22c55e", color: "#fff" } : { background: "var(--grad)", color: "var(--on-p)" }}>
            {addedToCart ? <><Check size={20} /> Ditambahkan!</> : <><ShoppingBag size={20} /> Tambah ke Pesanan</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RIWAYAT PESANAN (Dummy)
// ─────────────────────────────────────────────────────────────────────────────

const DUMMY_RIWAYAT = [
  {
    id: "ORD-001",
    status: "Selesai",
    created_at: "2025-04-10 12:30:00",
    total: 85000,
    items: [
      { name: "Es Kopi Susu", qty: 2, harga: 22000 },
      { name: "Nasi Goreng Spesial", qty: 1, harga: 35000 },
      { name: "Kentang Goreng", qty: 1, harga: 20000 },
    ],
  },
  {
    id: "ORD-002",
    status: "Diproses",
    created_at: "2025-04-11 09:15:00",
    total: 63000,
    items: [
      { name: "Matcha Latte", qty: 1, harga: 28000 },
      { name: "Tiramisu", qty: 1, harga: 35000 },
    ],
  },
];

function RiwayatPesananSheet({ onClose, cafeName }) {
  const statusColor = (s) => {
    if (s === "Selesai") return "#22c55e";
    if (s === "Diproses") return "#f59e0b";
    return "#6b7280";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div className="relative bg-white w-full max-w-md mx-auto rounded-t-[2rem] overflow-hidden"
        style={{ maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-2" />
        <div className="flex items-center justify-between px-5 pb-4 pt-2">
          <h2 className="text-lg font-extrabold text-gray-900">Riwayat Pesanan</h2>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-xl">
            <span className="text-gray-600 font-bold text-xl leading-none">×</span>
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-8" style={{ maxHeight: "calc(85vh - 80px)" }}>
          {DUMMY_RIWAYAT.map(order => (
            <div key={order.id} className="mb-4 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <div>
                  <p className="font-extrabold text-gray-900 text-sm">{order.id}</p>
                  <p className="text-xs text-gray-400">{order.created_at}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: statusColor(order.status) }}>
                  {order.status}
                </span>
              </div>
              <div className="px-4 pb-3 border-t border-gray-50 pt-2">
                {order.items.map((it, i) => (
                  <div key={i} className="flex justify-between text-xs text-gray-600 py-0.5">
                    <span>{it.qty}x {it.name}</span>
                    <span>Rp{(it.qty * it.harga).toLocaleString("id-ID")}</span>
                  </div>
                ))}
                <div className="flex justify-between font-extrabold text-sm mt-2 pt-2 border-t border-gray-100"
                  style={{ color: "var(--p)" }}>
                  <span>Total</span>
                  <span>Rp{order.total.toLocaleString("id-ID")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LIHAT SEMUA POPUP
// ─────────────────────────────────────────────────────────────────────────────

function LihatSemuaPopup({ section, cart, menuDatabase, onAdd, onRemove, onItemClick, onClose }) {
  const sectionItems = section.items.map(id => menuDatabase[id]).filter(Boolean);
  return (
    <div className="fixed inset-0 z-50 flex items-end"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div className="relative bg-white w-full max-w-md mx-auto rounded-t-[2rem] overflow-hidden"
        style={{ maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-2" />
        <div className="flex items-center justify-between px-5 pb-4 pt-2">
          <h2 className="text-lg font-extrabold text-gray-900">{section.label}</h2>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-xl">
            <span className="text-gray-600 font-bold text-xl leading-none">×</span>
          </button>
        </div>
        <div className="overflow-y-auto px-4 pb-8" style={{ maxHeight: "calc(85vh - 80px)" }}>
          <div className="grid grid-cols-2 gap-3">
            {sectionItems.map(item => (
              <MenuCard key={item.id} item={item} qty={cart[item.id]?.qty || 0}
                onAdd={() => onItemClick(item)} onRemove={() => onRemove(item.id)}
                onClick={() => onItemClick(item)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN HOME COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function Home() {
  const MEJA_ID = DUMMY_MEJA;
  const CAFE_ID = DUMMY_CAFE_ID;

  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [lihatSemuaSection, setLihatSemuaSection] = useState(null);
  const [showRiwayat, setShowRiwayat] = useState(false);
  const [showEmptyCartConfirm, setShowEmptyCartConfirm] = useState(false);
  const [pendingReplace, setPendingReplace] = useState(null);
  const [cart, setCart] = useState({});
  const sectionRefs = useRef({});

  // Setup theme sekali dari dummy data
  useEffect(() => {
    const theme = parseTheme(DUMMY_CAFE.tema_colors);
    applyThemeVars(theme);
    return () => document.documentElement.removeAttribute("style");
  }, []);

  const cafeProfile = useMemo(() => ({
    nama: DUMMY_CAFE.nama_cafe,
    alamat: DUMMY_CAFE.alamat,
    logo: DUMMY_CAFE.logo_cafe || "",
  }), []);

  const menuDatabase = useMemo(() => buildMenuDatabase(DUMMY_MENU), []);
  const normalizedCats = useMemo(() => DUMMY_CATEGORIES.map(c => ({
    id: c.id,
    label: c.nama_kategori,
    logo: c.logo || "",
    items: [],
  })), []);
  const categorySections = useMemo(() => buildCategorySections(normalizedCats, menuDatabase), [normalizedCats, menuDatabase]);
  const categories = useMemo(() => [{ id: "all", label: "Semua", logo: "" }, ...normalizedCats], [normalizedCats]);

  const allItems = Object.values(menuDatabase);
  const totalQty = Object.values(cart).reduce((a, b) => a + (b?.qty || 0), 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, item]) => {
    const menuItem = menuDatabase[id];
    if (!menuItem) return sum;
    const qty = item?.qty || 0;
    const basePrice = menuItem.price || 0;
    const variantsPrice = (item?.variants || []).reduce((vsum, v) => vsum + (v?.hargaVariant || 0), 0);
    return sum + (qty * (basePrice + variantsPrice));
  }, 0);

  const addItem = (id) => setCart(prev => {
    const existingItem = prev[id] || {};
    return {
      ...prev,
      [id]: {
        qty: (existingItem.qty || 0) + 1,
        variants: existingItem.variants || [],
        catatan: existingItem.catatan || "",
        currentPrice: existingItem.currentPrice || 0,
      },
    };
  });

  const removeItem = (id) => setCart(prev => {
    const u = { ...prev };
    if (u[id]?.qty > 1) {
      u[id] = { ...u[id], qty: u[id].qty - 1 };
    } else {
      delete u[id];
    }
    return u;
  });

  const handleSheetAdd = (id, qty, currentPrice, { variants, catatan }) => {
    setCart(prev => {
      const existing = prev?.[id] || null;
      const nextVariants = variants || [];
      const nextCatatan = catatan || "";
      const existingVariantSig = JSON.stringify((existing?.variants || []).map(v => ({ id: v?.id, namaGroup: v?.namaGroup })));
      const nextVariantSig = JSON.stringify(nextVariants.map(v => ({ id: v?.id, namaGroup: v?.namaGroup })));
      const willReplace = !!existing && (existingVariantSig !== nextVariantSig || String(existing?.catatan || "") !== String(nextCatatan));
      if (willReplace) {
        setPendingReplace({ id, qty, currentPrice, variants: nextVariants, catatan: nextCatatan });
        return prev;
      }
      return {
        ...prev,
        [id]: {
          qty: (prev[id]?.qty || 0) + qty,
          variants: nextVariants,
          catatan: nextCatatan,
          currentPrice: currentPrice || 0,
        },
      };
    });
  };

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    if (catId === "all") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const el = sectionRefs.current[catId];
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 172, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen" style={{ background: "var(--bg)", color: "var(--tx)" }}>

      {/* NAVBAR */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center shadow-md flex-shrink-0"
                style={{ background: "var(--grad)" }}>
                <span style={{ color: "var(--on-p)", fontWeight: 800, fontSize: "1.125rem" }}>
                  {cafeProfile.nama.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-extrabold text-sm text-gray-900 leading-none">{cafeProfile.nama}</p>
                {cafeProfile.alamat && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={10} style={{ color: "var(--p)" }} />
                    <p className="text-xs text-gray-400 max-w-[160px] truncate">{cafeProfile.alamat}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
                style={{ background: "var(--bg-soft)" }}>
                <Search size={17} style={{ color: "var(--p)" }} />
              </button>
              <button onClick={() => setShowRiwayat(true)}
                className="flex items-center gap-1.5 rounded-xl px-3 h-9 shadow-md hover:shadow-lg transition-all"
                style={{ background: "var(--grad)" }}>
                <ShoppingBag size={15} style={{ color: "var(--on-p)" }} />
                <span className="text-xs font-bold" style={{ color: "var(--on-p)" }}>Riwayat</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        {/* MEJA BANNER */}
        <div className="px-4 pt-4 mb-5">
          <div className="rounded-2xl px-5 py-3.5 flex items-center justify-center shadow-lg" style={{ background: "var(--grad)" }}>
            <p className="font-bold text-base" style={{ color: "var(--on-p)" }}>Meja Nomor {MEJA_ID}</p>
          </div>
        </div>

        {/* CATEGORY BAR */}
        <div className="sticky top-16 z-30 pb-3 pt-2" style={{ background: "var(--bg)" }}>
          <div className="px-4 mb-2">
            <h2 className="text-base font-bold text-gray-900">Pilihan Kuliner Favoritmu</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide px-4 pt-2">
            {categories.map(cat => {
              const isActive = activeCategory === String(cat.id);
              return (
                <button key={cat.id} onClick={() => handleCategoryClick(String(cat.id))}
                  className="flex-shrink-0 flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center transition-all duration-200"
                    style={{
                      background: "var(--grad)",
                      transform: isActive ? "scale(1.1)" : "scale(1)",
                      boxShadow: isActive ? "0 8px 20px var(--p-20)" : "0 1px 4px rgba(0,0,0,0.08)",
                      outline: isActive ? "2px solid var(--p)" : "none",
                      outlineOffset: "2px",
                    }}>
                    <Image size={22} style={{ color: "var(--on-p)", opacity: 0.9 }} />
                  </div>
                  <span className="text-[11px] font-semibold whitespace-nowrap" style={{ color: "black" }}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MENU SECTIONS */}
        {categorySections.map(section => {
          const sectionItems = section.items.map(id => menuDatabase[id]).filter(Boolean);
          if (!sectionItems.length) return null;
          return (
            <div key={section.id} id={`section-${section.id}`}
              ref={el => { sectionRefs.current[String(section.id)] = el; }}
              className="mb-8">
              <div className="px-4 flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0"
                    style={{ background: "var(--grad)" }}>
                    <Image size={16} style={{ color: "var(--on-p)" }} />
                  </div>
                  <h2 className="text-base font-bold text-gray-900">{section.label}</h2>
                </div>
                <button onClick={() => setLihatSemuaSection(section)}
                  className="text-xs font-semibold" style={{ color: "var(--p)" }}>
                  Lihat Semua →
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-4">
                {sectionItems.map(item => (
                  <MenuCard key={item.id} item={item} qty={cart[item.id]?.qty || 0}
                    onAdd={() => setSelectedItem(item)} onRemove={() => removeItem(item.id)}
                    onClick={() => setSelectedItem(item)} />
                ))}
              </div>
            </div>
          );
        })}

        {/* PADDING BAWAH */}
        <div className="h-32" />
      </div>

      {/* FLOATING CHECKOUT */}
      {totalQty > 0 && !selectedItem && (
        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setShowEmptyCartConfirm(true)}
              className="w-full rounded-3xl p-5 shadow-2xl hover:scale-[1.01] transition-all border"
              style={{ background: "var(--grad)", borderColor: "var(--p-20)" }}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 relative">
                    <ShoppingBag style={{ color: "var(--on-p)" }} size={20} />
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">{totalQty}</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-medium mb-0.5" style={{ color: "var(--on-p)", opacity: 0.8 }}>{totalQty} Item dipilih</p>
                    <p className="text-xl font-bold" style={{ color: "var(--on-p)" }}>Rp{totalPrice.toLocaleString("id-ID")}</p>
                  </div>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl font-bold shadow-xl whitespace-nowrap" style={{ color: "var(--p)" }}>
                  Checkout →
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* MODALS */}
      {showRiwayat && (
        <RiwayatPesananSheet cafeName={cafeProfile.nama} onClose={() => setShowRiwayat(false)} />
      )}
      {lihatSemuaSection && (
        <LihatSemuaPopup section={lihatSemuaSection} cart={cart} menuDatabase={menuDatabase}
          onAdd={addItem} onRemove={removeItem} onItemClick={setSelectedItem}
          onClose={() => setLihatSemuaSection(null)} />
      )}
      {selectedItem && (
        <MenuDetailSheet item={selectedItem} menuDatabase={menuDatabase}
          onClose={() => setSelectedItem(null)} onAddToCart={handleSheetAdd}
          onOpenItem={item => setSelectedItem(item)} />
      )}

      {/* MODAL EMPTY CART / REPLACE */}
      {showEmptyCartConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white rounded-3xl p-6 w-full max-w-xs text-center shadow-2xl">
            <div className="text-4xl mb-3">🛒</div>
            <p className="font-extrabold text-gray-900 mb-1">Lanjut Checkout?</p>
            <p className="text-sm text-gray-400 mb-5">Pesananmu akan segera diproses.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowEmptyCartConfirm(false)}
                className="flex-1 py-3 rounded-2xl font-bold text-gray-600 bg-gray-100">Batal</button>
              <button onClick={() => setShowEmptyCartConfirm(false)}
                className="flex-1 py-3 rounded-2xl font-bold text-white"
                style={{ background: "var(--grad)" }}>Oke</button>
            </div>
          </div>
        </div>
      )}

      {pendingReplace && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white rounded-3xl p-6 w-full max-w-xs text-center shadow-2xl">
            <div className="text-4xl mb-3">🧾</div>
            <p className="font-extrabold text-gray-900 mb-1">Ganti pilihan varian?</p>
            <p className="text-sm text-gray-400 mb-5">Varian/catatan sebelumnya akan diganti mengikuti pilihan terbaru.</p>
            <div className="flex gap-3">
              <button onClick={() => setPendingReplace(null)}
                className="flex-1 py-3 rounded-2xl font-bold text-gray-600 bg-gray-100">Batal</button>
              <button onClick={() => {
                const p = pendingReplace;
                setCart(prev => ({
                  ...prev,
                  [p.id]: {
                    qty: (prev[p.id]?.qty || 0) + (p.qty || 0),
                    variants: p.variants || [],
                    catatan: p.catatan || "",
                    currentPrice: p.currentPrice || 0,
                  },
                }));
                setPendingReplace(null);
              }}
                className="flex-1 py-3 rounded-2xl font-bold text-white"
                style={{ background: "var(--grad)" }}>Ganti</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .line-clamp-1 { display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        .scrollbar-hide { -ms-overflow-style:none; scrollbar-width:none; }
        .scrollbar-hide::-webkit-scrollbar { display:none; }
      `}</style>
    </div>
  );
}