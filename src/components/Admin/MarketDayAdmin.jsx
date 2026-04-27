import { useState, useRef, useEffect } from "react";
import logomitubw from "../../assets/mitu-bw.svg";
import homeIcon from "../../assets/home.svg";
import kegiatanIcon from "../../assets/kalender.svg";
import usersIcon from "../../assets/people.svg";
import marketIcon from "../../assets/shop.svg";
import denahMarket from "../../assets/shop-location.svg";
import { useNavigate } from "react-router-dom";
import "./MarketDayAdmin.css";
import DenahModal from "./DenahModal";

/* ─── Constants ─── */
const KATEGORI_OPTIONS = ["Makanan", "Minuman", "Kue & Snack", "Jasa", "Barang"];

const KATEGORI_CLASS_MAP = {
  "Makanan":    "makanan",
  "Minuman":    "minuman",
  "Kue & Snack":"kue-snack",
  "Jasa":       "jasa",
  "Barang":     "barang",
};

const sampleStands = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  nama: `Warung Stand ${i + 1}`,
  telepon: `0812345678${i}0`,
  contact: `Penanggung Jawab ${i + 1}`,
  kategori: KATEGORI_OPTIONS[i % KATEGORI_OPTIONS.length],
  hargaMulai: String((i + 1) * 8000),
  lokasiStand: `Zona ${["A", "B", "C"][i % 3]} - Stand 0${i + 1}`,
  preorder: i % 3 === 0 ? "https://forms.gle/PO" : "",
  deskripsi: "Menyajikan berbagai menu lezat dengan bahan pilihan berkualitas tinggi.",
  status: i % 4 === 3 ? "nonaktif" : "aktif",
  image: null,
  menu:
    i === 0
      ? [
          { id: 1, nama: "Nasi Goreng Spesial", harga: "15000" },
          { id: 2, nama: "Nasi Goreng Seafood", harga: "18000" },
          { id: 3, nama: "Es Teh Manis", harga: "5000" },
        ]
      : [],
}));

const navItems = [
  { icon: homeIcon,    label: "Beranda" },
  { icon: kegiatanIcon,label: "Kegiatan" },
  { icon: usersIcon,   label: "Users" },
  { icon: marketIcon,  label: "Market Day", active: true },
];

/* ─── Helpers ─── */
function formatRupiah(val) {
  const num = parseInt(val, 10);
  if (isNaN(num)) return "-";
  return "Rp " + num.toLocaleString("id-ID");
}

function getKategoriClass(kategori) {
  return KATEGORI_CLASS_MAP[kategori] || "default";
}

function getStats(stands) {
  return [
    { label: "Total Stand",     value: stands.length,                                                       icon: "🏪", color: "#c0392b", bg: "#fff5f5" },
    { label: "Stand Aktif",     value: stands.filter(s => s.status === "aktif").length,                     icon: "✅", color: "#27ae60", bg: "#f0fff4" },
    { label: "Kategori Unik",   value: [...new Set(stands.map(s => s.kategori))].length,                    icon: "🍽️", color: "#2980b9", bg: "#f0f8ff" },
    { label: "Dengan Pre-Order",value: stands.filter(s => s.preorder && s.preorder.startsWith("http")).length, icon: "🔗", color: "#8e44ad", bg: "#f8f0ff" },
  ];
}

/* ─── Icons ─── */
function PencilIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}
function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function UploadIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ba0000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}
function LogoutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function ChevronIcon({ open }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="rgba(255,255,255,0.7)" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
      className={`mda-user-chevron${open ? " open" : ""}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/* ─── Confirm Modal ─── */
function ConfirmModal({ show, title, message, confirmLabel, confirmColor, onConfirm, onCancel, icon }) {
  if (!show) return null;
  return (
    <div className="mda-overlay confirm" onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="mda-confirm-box">
        {icon && (
          <div className="mda-confirm-icon" style={{ background: icon.bg }}>
            {icon.emoji}
          </div>
        )}
        <h3 className="mda-confirm-title">{title}</h3>
        <p className="mda-confirm-msg">{message}</p>
        <div className="mda-confirm-actions">
          <button className="mda-btn-cancel" onClick={onCancel}>Batal</button>
          <button
            className="mda-btn-confirm"
            style={{ background: confirmColor || "#c0392b" }}
            onClick={onConfirm}
          >
            {confirmLabel || "Konfirmasi"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Detail Modal ─── */
function DetailModal({ stand, onClose, onEdit }) {
  if (!stand) return null;
  const katClass = getKategoriClass(stand.kategori);
  return (
    <div className="mda-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mda-detail-box">

        {/* Header */}
        <div className="mda-detail-header">
          <button className="mda-detail-close-btn" onClick={onClose}><CloseIcon /></button>
          <div className="mda-detail-header-inner">
            <div className="mda-detail-logo">
              {stand.image
                ? <img src={stand.image} alt="" />
                : <span style={{ fontSize: 30 }}>🏪</span>}
            </div>
            <div>
              <div className="mda-detail-stand-name">{stand.nama}</div>
              <div className="mda-detail-badges">
                <span className={`mda-detail-badge-kategori ${katClass}`}>{stand.kategori}</span>
                <span className={`mda-detail-badge-status ${stand.status}`}>
                  {stand.status === "aktif" ? "● Aktif" : "● Non-aktif"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mda-detail-body">
          <div className="mda-detail-info-grid">
            {[
              { label: "Nomor Telepon", value: stand.telepon },
              { label: "Contact Person", value: stand.contact },
              { label: "Harga Mulai", value: formatRupiah(stand.hargaMulai) },
              { label: "Lokasi Stand", value: stand.lokasiStand },
            ].map(item => (
              <div key={item.label} className="mda-detail-info-cell">
                <div className="mda-detail-info-label">{item.label}</div>
                <div className="mda-detail-info-value">{item.value || "-"}</div>
              </div>
            ))}
          </div>

          {stand.preorder && (
            <div className="mda-detail-preorder">
              <div className="mda-detail-section-label">Link Pre-Order</div>
              <a href={stand.preorder} target="_blank" rel="noopener noreferrer">{stand.preorder}</a>
            </div>
          )}

          {stand.deskripsi && (
            <div className="mda-detail-desc">
              <div className="mda-detail-section-label">Deskripsi</div>
              <p>{stand.deskripsi}</p>
            </div>
          )}

          <div className="mda-detail-menu">
            <div className="mda-detail-menu-header">
              <div className="mda-detail-section-label" style={{ margin: 0 }}>Menu / Produk Tersedia</div>
              <span className="mda-menu-count-badge">{stand.menu ? stand.menu.length : 0} item</span>
            </div>
            {(!stand.menu || stand.menu.length === 0) ? (
              <div className="mda-menu-empty">
                <div className="mda-menu-empty-icon">🍽️</div>
                <div className="mda-menu-empty-text">Belum ada menu ditambahkan</div>
              </div>
            ) : (
              <div className="mda-menu-list">
                {stand.menu.map((m, idx) => (
                  <div key={m.id} className="mda-menu-item">
                    <div className="mda-menu-item-left">
                      <div className="mda-menu-num">{idx + 1}</div>
                      <span className="mda-menu-name">{m.nama}</span>
                    </div>
                    <span className="mda-menu-price">{formatRupiah(m.harga)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mda-detail-actions">
            <button className="mda-btn-close" onClick={onClose}>Tutup</button>
            <button className="mda-btn-edit" onClick={() => { onClose(); onEdit(); }}>Edit Stand</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main ─── */
export default function MarketDayAdmin() {
  const [stands, setStands] = useState(sampleStands);
  const [search, setSearch] = useState("");

  const [showDenahModal, setShowDenahModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [detailStand, setDetailStand] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [form, setForm] = useState({
    nama: "", telepon: "", contact: "", kategori: "", hargaMulai: "",
    lokasiStand: "", preorder: "", deskripsi: "", status: "aktif", image: null, menu: [],
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [newMenu, setNewMenu] = useState({ nama: "", harga: "" });
  const fileRef = useRef();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target))
        setShowUserMenu(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = stands.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) ||
    s.contact.toLowerCase().includes(search.toLowerCase()) ||
    s.lokasiStand.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditTarget(null);
    setForm({ nama: "", telepon: "", contact: "", kategori: "", hargaMulai: "", lokasiStand: "", preorder: "", deskripsi: "", status: "aktif", image: null, menu: [] });
    setLogoPreview(null);
    setNewMenu({ nama: "", harga: "" });
    setShowFormModal(true);
  };

  const openEdit = (stand) => {
    setEditTarget(stand.id);
    setForm({
      nama: stand.nama, telepon: stand.telepon, contact: stand.contact,
      kategori: stand.kategori, hargaMulai: stand.hargaMulai,
      lokasiStand: stand.lokasiStand, preorder: stand.preorder,
      deskripsi: stand.deskripsi, status: stand.status,
      image: stand.image, menu: stand.menu ? [...stand.menu] : [],
    });
    setLogoPreview(stand.image);
    setNewMenu({ nama: "", harga: "" });
    setShowFormModal(true);
  };

  const handleSave = () => {
    if (editTarget) {
      setStands(prev => prev.map(s => s.id === editTarget ? { ...s, ...form } : s));
    } else {
      setStands(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setShowFormModal(false);
  };

  const handleDeleteConfirm = () => {
    setStands(prev => prev.filter(s => s.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogoPreview(ev.target.result);
      setForm(f => ({ ...f, image: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const toggleStatus = (id) => {
    setStands(prev => prev.map(s =>
      s.id === id ? { ...s, status: s.status === "aktif" ? "nonaktif" : "aktif" } : s
    ));
  };

  const addMenuToForm = () => {
    if (!newMenu.nama.trim() || !newMenu.harga.trim()) return;
    setForm(f => ({ ...f, menu: [...f.menu, { id: Date.now(), nama: newMenu.nama, harga: newMenu.harga }] }));
    setNewMenu({ nama: "", harga: "" });
  };

  const removeMenuFromForm = (id) => {
    setForm(f => ({ ...f, menu: f.menu.filter(m => m.id !== id) }));
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    setShowLogoutModal(false);
    localStorage.removeItem("token");
    navigate("/");
  };

  const stats = getStats(stands);

  return (
    <div className="mda-root">

      {/* ── SIDEBAR ── */}
      <aside className="mda-sidebar">
        <div className="mda-sidebar-logo">
          <img src={logomitubw} alt="Mitu Logo" />
        </div>
        <nav className="mda-sidebar-nav">
          {navItems.map(item => (
            <div key={item.label} className={`mda-nav-item${item.active ? " active" : ""}`}>
              <img src={item.icon} alt={item.label} className="mda-nav-icon" />
              {item.label}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="mda-user-section" ref={userMenuRef}>
          <div
            className={`mda-user-trigger${showUserMenu ? " open" : ""}`}
            onClick={() => setShowUserMenu(v => !v)}
          >
            <div className="mda-user-avatar">M</div>
            <div className="mda-user-info">
              <div className="mda-user-name">MITU Admin</div>
              <div className="mda-user-email">admin@telkomuniversity.ac.id</div>
            </div>
            <ChevronIcon open={showUserMenu} />
          </div>
          {showUserMenu && (
            <div className="mda-user-dropdown">
              <div className="mda-user-dropdown-header">
                <div className="mda-user-dropdown-name">MITU Admin</div>
                <div className="mda-user-dropdown-email">admin@telkomuniversity.ac.id</div>
              </div>
              <button
                className="mda-logout-btn"
                onClick={() => { setShowUserMenu(false); setShowLogoutModal(true); }}
              >
                <LogoutIcon /> Keluar
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="mda-main">

        {/* Topbar */}
        <div className="mda-topbar">
          <div className="mda-search-bar">
            <SearchIcon />
            <input
              className="mda-search-input"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari stand, lokasi, contact..."
            />
          </div>
          <h1 className="mda-page-title">Market Day</h1>

          {/* Stats */}
          <div className="mda-stats-grid">
            {stats.map(card => (
              <div
                key={card.label}
                className="mda-stat-card"
                style={{ background: card.bg, border: `1px solid ${card.color}20` }}
              >
                <div className="mda-stat-icon" style={{ background: `${card.color}15` }}>
                  {card.icon}
                </div>
                <div>
                  <div className="mda-stat-value" style={{ color: card.color }}>{card.value}</div>
                  <div className="mda-stat-label">{card.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="mda-table-section">
          <div className="mda-table-card">
            <div className="mda-table-header">
              <div>
                <h2 className="mda-table-title">Daftar Semua Stand</h2>
                <p className="mda-table-subtitle">Menampilkan {filtered.length} dari {stands.length} stand</p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  className="mda-add-btn"
                  style={{ background: "#fff", color: "#c0392b", border: "1.5px solid #c0392b", boxShadow: "none" }}
                  onClick={() => setShowDenahModal(true)}
                >
                  <img src={denahMarket} style={{width:'15px', height:'15px'}}></img>
                   Kelola Denah
                </button>
                <button className="mda-add-btn" onClick={openAdd}>+ Tambah Stand</button>
              </div>
            </div>

            <div className="mda-table-scroll">
              <table className="mda-table">
                <thead>
                  <tr>
                    {["Logo", "Nama Stand", "Nomor Telepon", "Contact Person", "Kategori", "Lokasi Stand", "Status", "Aksi"].map(h => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(stand => (
                    <tr key={stand.id}>
                      <td>
                        <div className={`mda-logo-cell${stand.image ? " has-image" : ""}`}>
                          {stand.image
                            ? <img src={stand.image} alt="" />
                            : <span style={{ fontSize: 20 }}>🏪</span>}
                        </div>
                      </td>
                      <td className="mda-stand-name">{stand.nama}</td>
                      <td className="mda-cell-text">{stand.telepon}</td>
                      <td className="mda-cell-text">{stand.contact}</td>
                      <td>
                        <span className={`mda-badge-kategori ${getKategoriClass(stand.kategori)}`}>
                          {stand.kategori}
                        </span>
                      </td>
                      <td>
                        <span className="mda-badge-lokasi">{stand.lokasiStand}</span>
                      </td>
                      <td>
                        <button
                          className={`mda-status-btn ${stand.status}`}
                          onClick={() => toggleStatus(stand.id)}
                          title="Klik untuk mengubah status"
                        >
                          <span className={`mda-status-dot ${stand.status}`} />
                          {stand.status === "aktif" ? "Aktif" : "Non-aktif"}
                        </button>
                      </td>
                      <td>
                        <div className="mda-actions">
                          <button className="mda-action-btn view" title="Lihat Detail" onClick={() => setDetailStand(stand)}><EyeIcon /></button>
                          <button className="mda-action-btn edit" title="Edit" onClick={() => openEdit(stand)}><PencilIcon /></button>
                          <button className="mda-action-btn delete" title="Hapus" onClick={() => setDeleteTarget(stand)}><TrashIcon /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={8} className="mda-table-empty">Tidak ada stand ditemukan.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* ── DENAH MODAL ── */}
      {showDenahModal && (
        <DenahModal
          stands={stands}
          onClose={() => setShowDenahModal(false)}
        />
      )}

      {/* ── DETAIL MODAL ── */}
      <DetailModal
        stand={detailStand}
        onClose={() => setDetailStand(null)}
        onEdit={() => openEdit(detailStand)}
      />

      {/* ── ADD / EDIT MODAL ── */}
      {showFormModal && (
        <div className="mda-overlay" onClick={e => { if (e.target === e.currentTarget) setShowFormModal(false); }}>
          <div className="mda-form-box">
            <div className="mda-form-title-row">
              <h3 className="mda-form-title">{editTarget ? "Edit Stand" : "Tambah Stand Baru"}</h3>
              <button className="mda-form-close-btn" onClick={() => setShowFormModal(false)}><CloseIcon /></button>
            </div>

            {/* Logo Upload */}
            <div className="mda-field">
              <label className="mda-field-label mb7">Logo Stand</label>
              <div
                className={`mda-upload-area${logoPreview ? " has-preview" : ""}`}
                onClick={() => fileRef.current.click()}
              >
                {logoPreview ? (
                  <>
                    <img src={logoPreview} alt="preview" />
                    <div className="mda-upload-overlay">
                      <UploadIcon />
                      <span>Ganti Logo</span>
                    </div>
                  </>
                ) : (
                  <>
                    <UploadIcon />
                    <span className="mda-upload-label">Klik untuk upload logo</span>
                    <span className="mda-upload-hint">PNG, JPG, WEBP</span>
                  </>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleLogoChange} />
            </div>

            {/* Status */}
            <div>
              <label className="mda-field-label mb7">Status Stand</label>
              <div className="mda-status-toggle">
                <button
                  className={`mda-status-option${form.status === "aktif" ? " selected-aktif" : ""}`}
                  onClick={() => setForm(f => ({ ...f, status: "aktif" }))}
                >● Aktif</button>
                <button
                  className={`mda-status-option${form.status === "nonaktif" ? " selected-nonaktif" : ""}`}
                  onClick={() => setForm(f => ({ ...f, status: "nonaktif" }))}
                >● Non-aktif</button>
              </div>
            </div>

            {/* Text fields */}
            {[
              { label: "Nama Stand",     key: "nama",    placeholder: "cth: Warung Nasi Goreng Bu Siti" },
              { label: "Nomor Telepon",  key: "telepon", placeholder: "cth: 08123456789" },
              { label: "Contact Person", key: "contact", placeholder: "Nama penanggung jawab" },
            ].map(field => (
              <div key={field.key} className="mda-field">
                <label className="mda-field-label">{field.label}</label>
                <input
                  className="mda-input"
                  value={form[field.key]}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                />
              </div>
            ))}

            {/* Kategori + Harga */}
            <div className="mda-row-2">
              <div>
                <label className="mda-field-label">Kategori</label>
                <select
                  className={`mda-select${!form.kategori ? " placeholder" : ""}`}
                  value={form.kategori}
                  onChange={e => setForm(f => ({ ...f, kategori: e.target.value }))}
                >
                  <option value="" disabled>Pilih kategori</option>
                  {KATEGORI_OPTIONS.map(k => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
              <div>
                <label className="mda-field-label">Harga Mulai (Rp)</label>
                <div className="mda-input-prefix">
                  <span className="mda-input-prefix-label">Rp</span>
                  <input
                    className="mda-input"
                    type="number" min="0"
                    value={form.hargaMulai}
                    onChange={e => setForm(f => ({ ...f, hargaMulai: e.target.value }))}
                    placeholder="10000"
                  />
                </div>
              </div>
            </div>

            {/* Lokasi */}
            <div className="mda-field">
              <label className="mda-field-label">Lokasi Stand</label>
              <input className="mda-input" value={form.lokasiStand} onChange={e => setForm(f => ({ ...f, lokasiStand: e.target.value }))} placeholder="cth: Zona A - Stand 03" />
            </div>

            {/* Pre-order */}
            <div className="mda-field">
              <label className="mda-field-label">Link Pre-Order</label>
              <input className="mda-input" value={form.preorder} onChange={e => setForm(f => ({ ...f, preorder: e.target.value }))} placeholder="https://forms.gle/..." />
            </div>

            {/* Deskripsi */}
            <div className="mda-field" style={{ marginBottom: 16 }}>
              <label className="mda-field-label">Deskripsi</label>
              <textarea className="mda-textarea" value={form.deskripsi} onChange={e => setForm(f => ({ ...f, deskripsi: e.target.value }))} placeholder="Ceritakan tentang stand ini..." rows={2} />
            </div>

            {/* Menu */}
            <div className="mda-menu-section">
              <div className="mda-menu-section-header">
                <label className="mda-field-label" style={{ margin: 0 }}>Menu / Produk Tersedia</label>
                <span className="mda-menu-count-badge">{form.menu.length} item</span>
              </div>
              <div className="mda-menu-input-row">
                <input
                  className="mda-input"
                  style={{ flex: 2, background: "#fff" }}
                  value={newMenu.nama}
                  onChange={e => setNewMenu(m => ({ ...m, nama: e.target.value }))}
                  placeholder="Nama menu"
                  onKeyDown={e => e.key === "Enter" && addMenuToForm()}
                />
                <div className="mda-input-prefix small" style={{ flex: 1 }}>
                  <span className="mda-input-prefix-label">Rp</span>
                  <input
                    className="mda-input"
                    style={{ background: "#fff" }}
                    type="number" min="0"
                    value={newMenu.harga}
                    onChange={e => setNewMenu(m => ({ ...m, harga: e.target.value }))}
                    placeholder="Harga"
                    onKeyDown={e => e.key === "Enter" && addMenuToForm()}
                  />
                </div>
                <button className="mda-menu-add-btn" onClick={addMenuToForm}>
                  <PlusIcon /> Tambah
                </button>
              </div>
              {form.menu.length > 0 ? (
                <div className="mda-form-menu-list">
                  {form.menu.map((m, idx) => (
                    <div key={m.id} className="mda-form-menu-item">
                      <div className="mda-form-menu-item-left">
                        <span className="mda-form-menu-num">{idx + 1}</span>
                        <span className="mda-menu-name">{m.nama}</span>
                      </div>
                      <div className="mda-form-menu-item-right">
                        <span className="mda-form-menu-price">{formatRupiah(m.harga)}</span>
                        <button className="mda-menu-remove-btn" onClick={() => removeMenuFromForm(m.id)}><CloseIcon /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mda-menu-empty-form">
                  Belum ada menu — ketik nama &amp; harga lalu klik Tambah
                </div>
              )}
            </div>

            <div className="mda-form-actions">
              <button className="mda-btn-batal" onClick={() => setShowFormModal(false)}>Batal</button>
              <button className="mda-btn-save" onClick={handleSave}>Simpan Stand</button>
            </div>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRM ── */}
      <ConfirmModal
        show={!!deleteTarget}
        title="Hapus Stand?"
        message={deleteTarget ? `Stand "${deleteTarget.nama}" akan dihapus permanen dan tidak bisa dikembalikan.` : ""}
        confirmLabel="Ya, Hapus"
        confirmColor="#c0392b"
        icon={{ emoji: "🗑️", bg: "#fff5f5" }}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* ── LOGOUT CONFIRM ── */}
      <ConfirmModal
        show={showLogoutModal}
        title="Keluar dari Akun?"
        message="Kamu akan keluar dari sesi ini. Pastikan semua perubahan sudah tersimpan sebelum keluar."
        confirmLabel="Ya, Keluar"
        confirmColor="#ba0000"
        icon={{ emoji: "👋", bg: "#fff5f5" }}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </div>
  );
}