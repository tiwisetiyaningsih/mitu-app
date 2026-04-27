import { useState, useEffect } from "react";
import "./BerandaAdmin.css";

// ============================================================
// ICONS
// ============================================================
const IconHome = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
    <path d="M9 21V12h6v9" />
  </svg>
);
const IconKalender = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IconPeople = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
);
const IconGrafik = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);
const IconShop = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);
const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const IconLokasi = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const IconPensil = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const IconTrash = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </svg>
);
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const IconExternalLink = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const IconPlus = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="white">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconAlertTriangle = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
const IconSave = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

// ============================================================
// INITIAL DATA
// ============================================================
const INIT_DATA = [
  { id: 1, nama: "Google Workshop: Prompting Generasi AI untuk Dunia Kerja", kategori: "Seminar", tanggalMulai: "2025-10-20", tanggalAkhir: "2025-10-20", lokasi: "Gedung Manterawu", status: "Berlangsung", peserta: "Terbuka untuk umum", kapasitas: "200", desc: "Workshop intensif bersama Google tentang teknik prompting AI yang efektif untuk dunia profesional. Peserta akan belajar langsung dari engineer Google dan mendapatkan sertifikat kehadiran.", preorderUrl: "https://forms.google.com/google-workshop-preorder", badge: "Webinar" },
  { id: 2, nama: "Bank Indonesia Goes to Campus", kategori: "Workshop", tanggalMulai: "2025-11-10", tanggalAkhir: "2025-11-10", lokasi: "Gedung Manterawu", status: "Berlangsung", peserta: "Mahasiswa", kapasitas: "300", desc: "Program pengenalan Bank Indonesia langsung di kampus. Mahasiswa berkesempatan berdiskusi dengan perwakilan BI.", preorderUrl: "https://bi.go.id/campus-visit", badge: "Event" },
  { id: 3, nama: "Pelatihan Leadership & Soft Skills", kategori: "Pelatihan", tanggalMulai: "2025-11-15", tanggalAkhir: "2025-11-17", lokasi: "TULT LT.9", status: "Akan Datang", peserta: "Mahasiswa", kapasitas: "50", desc: "Program pelatihan intensif selama 3 hari yang berfokus pada pengembangan kepemimpinan dan komunikasi efektif.", preorderUrl: "https://forms.gle/leadership-training", badge: "Pelatihan" },
  { id: 4, nama: "Workshop UI/UX Design Sprint", kategori: "Workshop", tanggalMulai: "2025-11-22", tanggalAkhir: "2025-11-22", lokasi: "Lab Komputer TULT", status: "Akan Datang", peserta: "Terbuka untuk umum", kapasitas: "40", desc: "Design sprint satu hari penuh menggunakan Figma dan metodologi Google Design Sprint.", preorderUrl: "https://eventbrite.com/uiux-sprint", badge: "Workshop" },
  { id: 5, nama: "Hackathon Nasional MITU 2025", kategori: "Kompetisi", tanggalMulai: "2025-10-01", tanggalAkhir: "2025-10-03", lokasi: "Aula Utama Telkom", status: "Selesai", peserta: "Nasional", kapasitas: "500", desc: "Kompetisi hackathon tingkat nasional yang mempertemukan ratusan developer muda dari seluruh Indonesia.", preorderUrl: "https://hackathon.mitu.id/register", badge: "Kompetisi" },
  { id: 6, nama: "Workshop Cloud Computing AWS", kategori: "Workshop", tanggalMulai: "2025-10-05", tanggalAkhir: "2025-10-05", lokasi: "Ruang Seminar A", status: "Selesai", peserta: "Mahasiswa IT", kapasitas: "60", desc: "Workshop hands-on AWS Cloud Services mencakup EC2, S3, Lambda, dan deployment aplikasi web.", preorderUrl: "https://aws.amazon.com/training/campus", badge: "Workshop" },
  { id: 7, nama: "Seminar Karir & Industri Teknologi", kategori: "Seminar", tanggalMulai: "2025-10-08", tanggalAkhir: "2025-10-08", lokasi: "Auditorium Gedung C", status: "Selesai", peserta: "Semua mahasiswa", kapasitas: "400", desc: "Seminar dengan pembicara dari perusahaan teknologi terkemuka membahas tren industri dan jalur karir.", preorderUrl: "https://forms.gle/karir-seminar", badge: "Seminar" },
  { id: 8, nama: "Kompetisi Robotika MITU Cup", kategori: "Kompetisi", tanggalMulai: "2025-10-12", tanggalAkhir: "2025-10-13", lokasi: "Lapangan Utama", status: "Selesai", peserta: "Tim mahasiswa", kapasitas: "100", desc: "Kompetisi robotika tahunan antar mahasiswa Telkom University.", preorderUrl: "https://mitu.telkomuniversity.ac.id/robotika", badge: "Kompetisi" },
  { id: 9, nama: "Kompetisi Desain Poster Digital", kategori: "Kompetisi", tanggalMulai: "2025-10-18", tanggalAkhir: "2025-10-20", lokasi: "Online", status: "Selesai", peserta: "Terbuka umum", kapasitas: "200", desc: "Kompetisi desain poster digital dengan tema keberlanjutan lingkungan.", preorderUrl: "https://competition.mitu.id/poster", badge: "Kompetisi" },
];

const KATEGORI_LIST = ["Seminar", "Workshop", "Pelatihan", "Kompetisi", "Event", "Lainnya"];
const STATUS_LIST = ["Berlangsung", "Akan Datang", "Selesai"];

const EMPTY_FORM = { nama: "", kategori: "", tanggalMulai: "", tanggalAkhir: "", lokasi: "", status: "", peserta: "", kapasitas: "", desc: "", preorderUrl: "" };

// ============================================================
// HELPERS
// ============================================================
const getStatusClass = (s) => s === "Berlangsung" ? "berlangsung" : s === "Akan Datang" ? "akan-datang" : "selesai";

const fmtDate = (d) => {
  if (!d) return "-";
  try {
    return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  } catch { return d; }
};

// ============================================================
// TOAST
// ============================================================
function Toast({ toasts }) {
  return (
    <div className="ada-toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`ada-toast ${t.exit ? "exit" : ""}`}>
          <div className={`ada-toast-icon ${t.type}`}>
            {t.type === "success" ? <IconCheck /> : <IconAlertTriangle />}
          </div>
          <div className="ada-toast-text">
            <p className="ada-toast-title">{t.title}</p>
            {t.sub && <p className="ada-toast-sub">{t.sub}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// DETAIL MODAL
// ============================================================
function DetailModal({ kegiatan, onClose }) {
  return (
    <div className="ada-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ada-modal">
        <div className="ada-modal-hero">
          <div className="ada-modal-hero-pattern" />
          <div className="ada-modal-hero-content">
            <p className="ada-modal-hero-label">Detail Kegiatan</p>
            <h2 className="ada-modal-hero-title">{kegiatan.nama}</h2>
          </div>
          <button className="ada-modal-close" onClick={onClose}><IconClose /></button>
        </div>
        <div className="ada-modal-body">
          <div className="ada-modal-badge-row">
            <span className="ada-modal-badge">{kegiatan.kategori}</span>
            <span className={`ada-modal-status ${getStatusClass(kegiatan.status)}`}>{kegiatan.status}</span>
          </div>
          <p className="ada-modal-desc">{kegiatan.desc}</p>
          <div className="ada-modal-info-grid">
            <div className="ada-modal-info-item">
              <div className="ada-modal-info-icon"><IconKalender /></div>
              <div>
                <p className="ada-modal-info-label">Tanggal Mulai</p>
                <p className="ada-modal-info-value">{fmtDate(kegiatan.tanggalMulai)}</p>
              </div>
            </div>
            <div className="ada-modal-info-item">
              <div className="ada-modal-info-icon"><IconKalender /></div>
              <div>
                <p className="ada-modal-info-label">Tanggal Akhir</p>
                <p className="ada-modal-info-value">{fmtDate(kegiatan.tanggalAkhir)}</p>
              </div>
            </div>
            <div className="ada-modal-info-item">
              <div className="ada-modal-info-icon"><IconLokasi /></div>
              <div>
                <p className="ada-modal-info-label">Lokasi</p>
                <p className="ada-modal-info-value">{kegiatan.lokasi}</p>
              </div>
            </div>
            <div className="ada-modal-info-item">
              <div className="ada-modal-info-icon"><IconPeople /></div>
              <div>
                <p className="ada-modal-info-label">Peserta</p>
                <p className="ada-modal-info-value">{kegiatan.peserta}</p>
              </div>
            </div>
          </div>
          <div className="ada-modal-preorder-box">
            <div className="ada-modal-preorder-text">
              <h4>Pre-Order / Pendaftaran</h4>
              <p>Daftar melalui tautan resmi penyelenggara. Kamu akan diarahkan ke halaman pendaftaran eksternal.</p>
            </div>
            <button className="ada-btn-preorder-modal" onClick={() => window.open(kegiatan.preorderUrl, "_blank", "noopener,noreferrer")}>
              Daftar Sekarang <IconExternalLink />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// FORM MODAL (Tambah & Edit)
// ============================================================
function FormModal({ mode, initialData, onClose, onSave }) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const isEdit = mode === "edit";

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const handleSave = () => {
    if (!form.nama.trim() || !form.kategori || !form.status) return;
    onSave(form);
  };

  return (
    <div className="ada-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ada-form-modal">
        <div className="ada-form-modal-accent" />
        <div className="ada-form-modal-head">
          <div>
            <h2>{isEdit ? "Edit Kegiatan" : "Tambah Kegiatan Baru"}</h2>
            <p>{isEdit ? "Ubah informasi kegiatan di bawah ini" : "Masukkan informasi kegiatan baru di bawah ini"}</p>
          </div>
          <button className="ada-form-modal-close" onClick={onClose}><IconClose /></button>
        </div>

        <div className="ada-form-modal-body">
          <div className="ada-form-divider" />

          {/* Nama */}
          <div className="ada-form-group">
            <label className="ada-form-label">Nama Kegiatan</label>
            <input className="ada-form-input" placeholder="Masukkan nama kegiatan" value={form.nama} onChange={(e) => set("nama", e.target.value)} />
          </div>

          {/* Kategori + Tanggal Mulai + Tanggal Akhir */}
          <div className="ada-form-row-3" style={{ marginBottom: 18 }}>
            <div>
              <label className="ada-form-label">Kategori</label>
              <div className="ada-select-wrap">
                <select className="ada-form-select" value={form.kategori} onChange={(e) => set("kategori", e.target.value)}>
                  <option value="">Pilih Kategori</option>
                  {KATEGORI_LIST.map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="ada-form-label">Tanggal Mulai</label>
              <input type="date" className="ada-form-input" value={form.tanggalMulai} onChange={(e) => set("tanggalMulai", e.target.value)} />
            </div>
            <div>
              <label className="ada-form-label">Tanggal Akhir</label>
              <input type="date" className="ada-form-input" value={form.tanggalAkhir} onChange={(e) => set("tanggalAkhir", e.target.value)} />
            </div>
          </div>

          {/* Lokasi */}
          <div className="ada-form-group">
            <label className="ada-form-label">Lokasi</label>
            <input className="ada-form-input" placeholder="Masukkan lokasi" value={form.lokasi} onChange={(e) => set("lokasi", e.target.value)} />
          </div>

          {/* Status + Peserta + Kapasitas */}
          <div className="ada-form-row-3" style={{ marginBottom: 18 }}>
            <div>
              <label className="ada-form-label">Status</label>
              <div className="ada-select-wrap">
                <select className="ada-form-select" value={form.status} onChange={(e) => set("status", e.target.value)}>
                  <option value="">Pilih Status</option>
                  {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="ada-form-label">Peserta</label>
              <input className="ada-form-input" placeholder="Peserta" value={form.peserta} onChange={(e) => set("peserta", e.target.value)} />
            </div>
            <div>
              <label className="ada-form-label">Kapasitas</label>
              <input type="number" className="ada-form-input" placeholder="Kapasitas" value={form.kapasitas} onChange={(e) => set("kapasitas", e.target.value)} />
            </div>
          </div>

          {/* Link Pre-Order */}
          <div className="ada-form-group">
            <label className="ada-form-label">Link Pre-Order / Pendaftaran</label>
            <input className="ada-form-input" placeholder="https://..." value={form.preorderUrl} onChange={(e) => set("preorderUrl", e.target.value)} />
          </div>

          {/* Deskripsi */}
          <div className="ada-form-group">
            <label className="ada-form-label">Deskripsi</label>
            <textarea className="ada-form-textarea" placeholder="Masukkan deskripsi kegiatan" value={form.desc} onChange={(e) => set("desc", e.target.value)} />
          </div>

          <div className="ada-form-footer">
            <button className="ada-btn-cancel" onClick={onClose}>Batal</button>
            <button className="ada-btn-save" onClick={handleSave}>
              <IconSave />
              {isEdit ? "Simpan Perubahan" : "Tambah Kegiatan"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// DELETE CONFIRM MODAL
// ============================================================
function DeleteModal({ kegiatan, onClose, onConfirm }) {
  return (
    <div className="ada-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ada-delete-modal">
        <div className="ada-delete-modal-top">
          <div className="ada-delete-icon"><IconAlertTriangle /></div>
          <h3>Hapus Kegiatan dari Daftar?</h3>
          <p>Tindakan ini tidak dapat dibatalkan. Kegiatan akan dihapus permanen dari sistem.</p>
          <span className="ada-delete-name">{kegiatan.nama}</span>
        </div>
        <div className="ada-delete-modal-foot">
          <button className="ada-btn-cancel" onClick={onClose}>Batal</button>
          <button className="ada-btn-delete-confirm" onClick={onConfirm}>
            <IconTrash /> Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
let nextId = 10;

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("kegiatan");
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState(INIT_DATA);

  // modals
  const [detailItem, setDetailItem] = useState(null);
  const [editItem, setEditItem]   = useState(null);   // {mode:"edit", item}
  const [addOpen, setAddOpen]     = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  // toasts
  const [toasts, setToasts] = useState([]);
  const pushToast = (title, sub, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, title, sub, type, exit: false }]);
    setTimeout(() => setToasts((t) => t.map((x) => x.id === id ? { ...x, exit: true } : x)), 2800);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3100);
  };

  const activeEvents = data.filter((k) => k.status === "Berlangsung");
  const filtered = data.filter((k) =>
    k.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.kategori.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.lokasi.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = (form) => {
    const item = { ...form, id: nextId++, badge: form.kategori };
    setData((d) => [item, ...d]);
    setAddOpen(false);
    pushToast("Kegiatan berhasil ditambahkan!", form.nama.slice(0, 40));
  };

  const handleEdit = (form) => {
    setData((d) => d.map((x) => x.id === editItem.id ? { ...x, ...form, badge: form.kategori } : x));
    setEditItem(null);
    pushToast("Perubahan berhasil disimpan!", form.nama.slice(0, 40));
  };

  const handleDelete = () => {
    setData((d) => d.filter((x) => x.id !== deleteItem.id));
    const name = deleteItem.nama;
    setDeleteItem(null);
    pushToast("Kegiatan dihapus", name.slice(0, 40), "error");
  };

  const navItems = [
    { key: "beranda",    label: "Beranda",    icon: <IconHome /> },
    { key: "kegiatan",   label: "Kegiatan",   icon: <IconKalender /> },
    { key: "users",      label: "Users",      icon: <IconPeople /> },
    { key: "laporan",    label: "Laporan",    icon: <IconGrafik /> },
    { key: "market-day", label: "Market Day", icon: <IconShop /> },
  ];

  return (
    <div className="ada-layout">
      {/* SIDEBAR */}
      <aside className="ada-sidebar">
        <div className="ada-logo">
          <div className="ada-logo-mark">
            <span className="ada-logo-m">m</span>
            <span className="ada-logo-dot" />
            <span className="ada-logo-itu">itu</span>
          </div>
        </div>
        <nav className="ada-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.key} className={activeMenu === item.key ? "active" : ""} onClick={() => setActiveMenu(item.key)}>
                <span className="ada-nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ada-sidebar-bottom">
          <div className="ada-admin-avatar">T</div>
          <div className="ada-admin-info">
            <p>MITU Admin</p>
            <span>admin@telkomuniversity.ac.id</span>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="ada-main">
        <div className="ada-topbar">
          <div className="ada-search-wrapper">
            <span className="ada-search-icon"><IconSearch /></span>
            <input type="text" placeholder="Cari kegiatan" className="ada-search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>

        <div className="ada-content">
          <h1 className="ada-page-title">Dashboard Admin</h1>
          <p className="ada-page-subtitle">Kegiatan tengah berlangsung</p>

          {/* Active Events */}
          <div className="ada-active-events">
            {activeEvents.length === 0 && (
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Tidak ada kegiatan yang sedang berlangsung.</p>
            )}
            {activeEvents.map((ev) => (
              <div className="ada-event-card" key={ev.id} onClick={() => setDetailItem(ev)}>
                <div className="ada-event-thumb" style={{ background: "linear-gradient(135deg,#e9ecef,#dee2e6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:"#adb5bd" }}>
                  Thumbnail
                </div>
                <div className="ada-event-info">
                  <p className="ada-event-title">{ev.nama}</p>
                  <p className="ada-event-subdesc">{ev.peserta}</p>
                  <span className="ada-event-badge">{ev.badge}</span>
                  <div className="ada-event-meta">
                    <div className="ada-event-meta-row"><IconKalender /><span>{fmtDate(ev.tanggalMulai)}</span></div>
                    <div className="ada-event-meta-row"><IconLokasi /><span>{ev.lokasi}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="ada-table-section">
            <div className="ada-table-header">
              <h2 className="ada-table-title">Daftar Semua Kegiatan</h2>
              <button className="ada-btn-add" onClick={() => setAddOpen(true)}>
                <IconPlus /> Tambah Kegiatan
              </button>
            </div>
            <table className="ada-table">
              <thead>
                <tr>
                  <th>Nama Kegiatan</th>
                  <th>Kategori</th>
                  <th>Tanggal Mulai</th>
                  <th>Tanggal Akhir</th>
                  <th>Lokasi</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((k) => (
                  <tr key={k.id}>
                    <td className="ada-td-name" style={{ cursor: "pointer" }} onClick={() => setDetailItem(k)} title={k.nama}>{k.nama}</td>
                    <td><span className="ada-badge-kategori">{k.kategori}</span></td>
                    <td>{fmtDate(k.tanggalMulai)}</td>
                    <td>{fmtDate(k.tanggalAkhir)}</td>
                    <td>{k.lokasi}</td>
                    <td><span className={`ada-status ${getStatusClass(k.status)}`}>{k.status}</span></td>
                    <td>
                      <div className="ada-action-btns">
                        <button className="ada-btn-icon" title="Edit" onClick={() => setEditItem(k)}><IconPensil /></button>
                        <button className="ada-btn-icon delete" title="Hapus" onClick={() => setDeleteItem(k)}><IconTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign:"center", padding:"32px", color:"#6c757d" }}>Tidak ada kegiatan ditemukan.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* MODALS */}
      {detailItem && <DetailModal kegiatan={detailItem} onClose={() => setDetailItem(null)} />}
      {addOpen    && <FormModal mode="add"  onClose={() => setAddOpen(false)} onSave={handleAdd} />}
      {editItem   && <FormModal mode="edit" initialData={editItem} onClose={() => setEditItem(null)} onSave={handleEdit} />}
      {deleteItem && <DeleteModal kegiatan={deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} />}

      {/* TOAST */}
      <Toast toasts={toasts} />
    </div>
  );
}