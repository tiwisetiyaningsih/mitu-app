import { useState, useRef, useEffect } from "react";
import "./TambahKegiatanUKM.css";

// ─── Icons ───────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {Array.isArray(d)
      ? d.map((p, i) => <path key={i} d={p} />)
      : <path d={d} />}
  </svg>
);

const icons = {
  home: [
    "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    "M9 22V12h6v10",
  ],
  plus: "M12 5v14M5 12h14",
  check: [
    "M9 11l3 3L22 4",
    "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 0 2-2h11",
  ],
  calendar: [
    "M3 4h18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    "M16 2v4M8 2v4M3 10h18",
  ],
  location:
    "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  clock: [
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
    "M12 6v6l4 2",
  ],
  users: [
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
    "M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    "M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  ],
  link: [
    "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
    "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  ],
  upload: [
    "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    "M17 8l-5-5-5 5",
    "M12 3v12",
  ],
  alert: [
    "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
    "M12 9v4M12 17h.01",
  ],
  star:
    "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  eye: [
    "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z",
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  ],
};

// ─── Sample Data ─────────────────────────────────────────────────────────────
const KATEGORI = [
  "Olahraga",
  "Seni & Budaya",
  "Akademik",
  "Sosial",
  "Teknologi",
  "Musik",
  "Lainnya",
];
const STATUS_LIST = ["Menunggu Review", "Disetujui", "Ditolak", "Selesai"];

const sampleKegiatan = [
  {
    id: 1,
    nama: "Turnamen Futsal UKM",
    kategori: "Olahraga",
    tanggalMulai: "2026-05-10",
    tanggalBerakhir: "2026-05-12",
    lokasi: "GOR Telkom University",
    jamMulai: "08:00",
    jamSelesai: "17:00",
    kuota: "64",
    deskripsi:
      "Turnamen futsal antar UKM se-Telkom University. Berhadiah total 5 juta rupiah.",
    link: "https://forms.gle/abc",
    poster: null,
    status: "Disetujui",
    submittedAt: "2026-04-20",
  },
  {
    id: 2,
    nama: "Workshop Desain Grafis",
    kategori: "Teknologi",
    tanggalMulai: "2026-05-18",
    tanggalBerakhir: "2026-05-18",
    lokasi: "Gedung D, Aula Lt.3",
    jamMulai: "09:00",
    jamSelesai: "15:00",
    kuota: "40",
    deskripsi:
      "Belajar dasar-dasar desain grafis menggunakan Figma dan Adobe Illustrator bersama praktisi.",
    link: "https://forms.gle/xyz",
    poster: null,
    status: "Menunggu Review",
    submittedAt: "2026-04-25",
  },
  {
    id: 3,
    nama: "Pentas Seni Budaya",
    kategori: "Seni & Budaya",
    tanggalMulai: "2026-06-01",
    tanggalBerakhir: "2026-06-02",
    lokasi: "Plaza Telkom",
    jamMulai: "16:00",
    jamSelesai: "21:00",
    kuota: "",
    deskripsi:
      "Pentas seni tahunan UKM Seni yang menampilkan tari, musik, dan drama.",
    link: "",
    poster: null,
    status: "Ditolak",
    submittedAt: "2026-04-15",
  },
];

const statusStyle = {
  "Menunggu Review": { bg: "#fff8e6", color: "#d97706", dot: "#f59e0b" },
  Disetujui:         { bg: "#f0fdf4", color: "#16a34a", dot: "#22c55e" },
  Ditolak:           { bg: "#fff1f2", color: "#dc2626", dot: "#ef4444" },
  Selesai:           { bg: "#f0f9ff", color: "#0284c7", dot: "#38bdf8" },
};

const kategoriColor = {
  Olahraga:      ["#fff7ed", "#ea580c"],
  "Seni & Budaya": ["#fdf4ff", "#a21caf"],
  Akademik:      ["#eff6ff", "#2563eb"],
  Sosial:        ["#f0fdf4", "#16a34a"],
  Teknologi:     ["#f0f9ff", "#0284c7"],
  Musik:         ["#fff1f2", "#e11d48"],
  Lainnya:       ["#f8fafc", "#64748b"],
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function UKM() {
  const [page, setPage] = useState("beranda");
  const [kegiatan, setKegiatan] = useState(sampleKegiatan);
  const [detailId, setDetailId] = useState(null);

  const totalDisetujui = kegiatan.filter((k) => k.status === "Disetujui").length;
  const totalMenunggu  = kegiatan.filter((k) => k.status === "Menunggu Review").length;

  return (
    <div className="ukm-root">
      <Sidebar page={page} setPage={setPage} />
      <main className="ukm-main">
        {page === "beranda" && (
          <Beranda
            kegiatan={kegiatan}
            setPage={setPage}
            totalDisetujui={totalDisetujui}
            totalMenunggu={totalMenunggu}
            setDetailId={setDetailId}
          />
        )}
        {page === "tambah" && (
          <TambahKegiatan
            kegiatan={kegiatan}
            setKegiatan={setKegiatan}
            setPage={setPage}
          />
        )}
        {page === "status" && (
          <CekStatus
            kegiatan={kegiatan}
            detailId={detailId}
            setDetailId={setDetailId}
          />
        )}
      </main>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage }) {
  const nav = [
    { key: "beranda", label: "Beranda",             icon: icons.home  },
    { key: "tambah",  label: "Tambah Kegiatan",     icon: icons.plus  },
    { key: "status",  label: "Cek Status Kegiatan", icon: icons.check },
  ];

  return (
    <aside className="ukm-sidebar">
      {/* Logo */}
      <div className="ukm-sidebar-logo">
        <div className="ukm-logo-icon">
          <svg
            width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="#fff" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <div>
          <div className="ukm-logo-title">UKM Mahasiswa</div>
          <div className="ukm-logo-sub">Telkom University</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="ukm-sidebar-nav">
        <div className="ukm-nav-section-label">MENU</div>
        {nav.map((item) => (
          <div
            key={item.key}
            onClick={() => setPage(item.key)}
            className={`ukm-nav-item${page === item.key ? " active" : ""}`}
          >
            <Icon d={item.icon} size={17} />
            {item.label}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="ukm-sidebar-footer">
        <div className="ukm-user-avatar">U</div>
        <div>
          <div className="ukm-user-name">UKM Mahasiswa</div>
          <div className="ukm-user-email">ukm@telkomuniversity.ac.id</div>
        </div>
      </div>
    </aside>
  );
}

// ─── Beranda ─────────────────────────────────────────────────────────────────
function Beranda({ kegiatan, setPage, totalDisetujui, totalMenunggu, setDetailId }) {
  const upcoming = kegiatan.filter((k) => k.status === "Disetujui").slice(0, 3);

  const stats = [
    { label: "Total Kegiatan",  value: kegiatan.length,                                      icon: icons.calendar, color: "#dc2626", bg: "#fff1f2" },
    { label: "Disetujui",       value: totalDisetujui,                                       icon: icons.check,    color: "#16a34a", bg: "#f0fdf4" },
    { label: "Menunggu Review", value: totalMenunggu,                                        icon: icons.alert,    color: "#d97706", bg: "#fffbeb" },
    { label: "Kegiatan Selesai",value: kegiatan.filter((k) => k.status === "Selesai").length, icon: icons.star,    color: "#7c3aed", bg: "#f5f3ff" },
  ];

  return (
    <div className="ukm-page">
      {/* Header */}
      <div className="ukm-beranda-header">
        <div className="ukm-page-label">SELAMAT DATANG</div>
        <h1 className="ukm-page-title">Dashboard UKM</h1>
        <p className="ukm-page-sub">Kelola dan pantau semua kegiatan UKM Anda di satu tempat.</p>
      </div>

      {/* Stats */}
      <div className="ukm-stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="ukm-stat-card">
            <div className="ukm-stat-icon" style={{ background: s.bg, color: s.color }}>
              <Icon d={s.icon} size={20} />
            </div>
            <div>
              <div className="ukm-stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="ukm-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="ukm-quick-actions">
        <button onClick={() => setPage("tambah")} className="ukm-btn-primary">
          <div className="ukm-action-icon ukm-action-icon-primary">
            <Icon d={icons.plus} size={20} />
          </div>
          <div>
            <div className="ukm-action-title">Tambah Kegiatan</div>
            <div className="ukm-action-sub" style={{ opacity: 0.75 }}>Ajukan kegiatan UKM baru</div>
          </div>
        </button>
        <button onClick={() => setPage("status")} className="ukm-btn-secondary">
          <div className="ukm-action-icon ukm-action-icon-secondary">
            <Icon d={icons.eye} size={20} />
          </div>
          <div>
            <div className="ukm-action-title">Cek Status</div>
            <div className="ukm-action-sub ukm-action-sub-muted">Pantau pengajuan kegiatan</div>
          </div>
        </button>
      </div>

      {/* Upcoming */}
      <div className="ukm-upcoming-card">
        <div className="ukm-upcoming-head">
          <div>
            <h2 className="ukm-upcoming-title">Kegiatan Disetujui</h2>
            <p className="ukm-upcoming-sub">Kegiatan yang telah mendapat persetujuan</p>
          </div>
          <button onClick={() => setPage("status")} className="ukm-see-all-btn">
            Lihat Semua →
          </button>
        </div>
        {upcoming.length === 0 ? (
          <div className="ukm-upcoming-empty">Belum ada kegiatan disetujui.</div>
        ) : (
          upcoming.map((k, i) => (
            <div key={k.id} className="ukm-upcoming-row">
              <div
                className="ukm-row-thumb"
                style={{ background: k.poster ? "transparent" : `hsl(${k.id * 60}, 60%, 92%)` }}
              >
                {k.poster
                  ? <img src={k.poster} alt="" className="ukm-thumb-img" />
                  : ["🏆", "💻", "🎭", "🎵"][i % 4]
                }
              </div>
              <div style={{ flex: 1 }}>
                <div className="ukm-row-name">{k.nama}</div>
                <div className="ukm-row-meta">{k.tanggalMulai} · {k.lokasi}</div>
              </div>
              <KategoriTag kategori={k.kategori} />
              <button
                onClick={() => { setDetailId(k.id); setPage("status"); }}
                className="ukm-row-detail-btn"
              >
                Detail
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Tambah Kegiatan ──────────────────────────────────────────────────────────
function TambahKegiatan({ kegiatan, setKegiatan, setPage }) {
  const empty = {
    nama: "", kategori: "", tanggalMulai: "", tanggalBerakhir: "",
    lokasi: "", jamMulai: "", jamSelesai: "", kuota: "",
    deskripsi: "", link: "", poster: null,
  };
  const [form, setFormState] = useState(empty);
  const [posterPreview, setPosterPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const fileRef = useRef();

  const required = [
    "nama", "kategori", "tanggalMulai", "tanggalBerakhir",
    "lokasi", "jamMulai", "jamSelesai", "deskripsi",
  ];

  const validate = () => {
    const e = {};
    required.forEach((k) => { if (!form[k]) e[k] = "Wajib diisi"; });
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const newItem = {
      ...form,
      id: Date.now(),
      status: "Menunggu Review",
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    setKegiatan((prev) => [...prev, newItem]);
    setSubmitted(true);
  };

  const reset = () => {
    setFormState(empty);
    setPosterPreview(null);
    setSubmitted(false);
    setErrors({});
  };

  const set = (k, v) => {
    setFormState((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  // Success screen
  if (submitted) {
    return (
      <div className="ukm-success-wrap">
        <div className="ukm-success-card">
          <div className="ukm-success-icon">✅</div>
          <h2 className="ukm-success-title">Kegiatan Diajukan!</h2>
          <p className="ukm-success-body">
            Kegiatan <strong>{form.nama}</strong> berhasil diajukan dan sedang
            menunggu review dari admin.
          </p>
          <div className="ukm-success-actions">
            <button onClick={reset} className="ukm-btn-outline">Tambah Lagi</button>
            <button onClick={() => setPage("status")} className="ukm-btn-filled">Cek Status</button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass = (key) =>
    `ukm-input${errors[key] ? " error" : ""}`;

  const Err = ({ k }) =>
    errors[k] ? <div className="ukm-field-error">{errors[k]}</div> : null;

  const Field = ({ label, reqd, children, hint }) => (
    <div className="ukm-field">
      <label className="ukm-field-label">
        {label}
        {reqd && <span className="ukm-field-required">*</span>}
        {!reqd && <span className="ukm-field-optional">(opsional)</span>}
      </label>
      {children}
      {hint && <div className="ukm-field-hint">{hint}</div>}
    </div>
  );

  return (
    <div className="ukm-page">
      <div className="ukm-tambah-header">
        <div className="ukm-page-label">FORM PENGAJUAN</div>
        <h1 className="ukm-page-title">Tambah Kegiatan</h1>
        <p className="ukm-page-sub">Isi form berikut untuk mengajukan kegiatan UKM.</p>
      </div>

      <div className="ukm-form-grid">
        {/* Left — form fields */}
        <div className="ukm-form-card">
          <div className="ukm-section-label">
            <span className="ukm-section-label-icon">📋</span>
            <span className="ukm-section-label-text">Informasi Kegiatan</span>
          </div>

          <Field label="Nama Kegiatan" reqd>
            <input
              value={form.nama}
              onChange={(e) => set("nama", e.target.value)}
              placeholder="cth: Workshop Desain Grafis 2026"
              className={inputClass("nama")}
            />
            <Err k="nama" />
          </Field>

          <Field label="Kategori" reqd>
            <select
              value={form.kategori}
              onChange={(e) => set("kategori", e.target.value)}
              className={`ukm-select${errors.kategori ? " error" : ""}`}
            >
              <option value="">-- Pilih Kategori --</option>
              {KATEGORI.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
            <Err k="kategori" />
          </Field>

          <div className="ukm-grid-2">
            <Field label="Tanggal Mulai" reqd>
              <input
                type="date"
                value={form.tanggalMulai}
                onChange={(e) => set("tanggalMulai", e.target.value)}
                className={inputClass("tanggalMulai")}
              />
              <Err k="tanggalMulai" />
            </Field>
            <Field label="Tanggal Berakhir" reqd>
              <input
                type="date"
                value={form.tanggalBerakhir}
                onChange={(e) => set("tanggalBerakhir", e.target.value)}
                className={inputClass("tanggalBerakhir")}
              />
              <Err k="tanggalBerakhir" />
            </Field>
          </div>

          <Field label="Lokasi" reqd>
            <input
              value={form.lokasi}
              onChange={(e) => set("lokasi", e.target.value)}
              placeholder="cth: GOR Telkom University, Gedung D Lt.3"
              className={inputClass("lokasi")}
            />
            <Err k="lokasi" />
          </Field>

          <div className="ukm-grid-3">
            <Field label="Jam Mulai" reqd>
              <input
                type="time"
                value={form.jamMulai}
                onChange={(e) => set("jamMulai", e.target.value)}
                className={inputClass("jamMulai")}
              />
              <Err k="jamMulai" />
            </Field>
            <Field label="Jam Selesai" reqd>
              <input
                type="time"
                value={form.jamSelesai}
                onChange={(e) => set("jamSelesai", e.target.value)}
                className={inputClass("jamSelesai")}
              />
              <Err k="jamSelesai" />
            </Field>
            <Field label="Kuota Peserta" hint="Kosongkan jika tidak terbatas">
              <input
                type="number"
                value={form.kuota}
                onChange={(e) => set("kuota", e.target.value)}
                placeholder="cth: 100"
                className="ukm-input"
              />
            </Field>
          </div>

          <Field label="Deskripsi Kegiatan" reqd>
            <textarea
              value={form.deskripsi}
              onChange={(e) => set("deskripsi", e.target.value)}
              placeholder="Ceritakan tujuan, rangkaian acara, dan target peserta kegiatan ini..."
              rows={4}
              className={`ukm-textarea${errors.deskripsi ? " error" : ""}`}
            />
            <Err k="deskripsi" />
          </Field>

          <Field label="Link Pendaftaran" hint="Google Form, Eventbrite, dll.">
            <input
              value={form.link}
              onChange={(e) => set("link", e.target.value)}
              placeholder="https://forms.gle/..."
              className="ukm-input"
            />
          </Field>
        </div>

        {/* Right column */}
        <div className="ukm-form-right">
          {/* Poster upload */}
          <div className="ukm-poster-card">
            <div className="ukm-section-label">
              <span className="ukm-section-label-icon">🖼️</span>
              <span className="ukm-section-label-text">Poster Kegiatan</span>
            </div>
            <div className="ukm-poster-hint">Opsional — JPG, PNG, maks. 5MB</div>
            <div
              className="ukm-upload-zone"
              onClick={() => fileRef.current.click()}
            >
              {posterPreview ? (
                <>
                  <img src={posterPreview} alt="poster" className="ukm-upload-poster-img" />
                  <div className="ukm-upload-overlay">
                    <span className="ukm-upload-overlay-text">Ganti Poster</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="ukm-upload-icon">
                    <Icon d={icons.upload} size={28} />
                  </div>
                  <div className="ukm-upload-zone-text">Klik untuk upload poster</div>
                  <div className="ukm-upload-zone-sub">Disarankan rasio 3:4 atau 1:1</div>
                </>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const f = e.target.files[0];
                if (!f) return;
                const r = new FileReader();
                r.onload = (ev) => {
                  setPosterPreview(ev.target.result);
                  set("poster", ev.target.result);
                };
                r.readAsDataURL(f);
              }}
            />
          </div>

          {/* Preview card */}
          {(form.nama || form.kategori) && (
            <div className="ukm-preview-card">
              <div className="ukm-preview-label">PREVIEW</div>
              <div className="ukm-preview-name">{form.nama || "—"}</div>
              {form.kategori && <KategoriTag kategori={form.kategori} />}
              {form.tanggalMulai && (
                <div className="ukm-preview-meta">
                  <Icon d={icons.calendar} size={13} />
                  {form.tanggalMulai}
                  {form.tanggalBerakhir !== form.tanggalMulai
                    ? ` s/d ${form.tanggalBerakhir}`
                    : ""}
                </div>
              )}
              {form.lokasi && (
                <div className="ukm-preview-meta">
                  <Icon d={icons.location} size={13} />
                  {form.lokasi}
                </div>
              )}
            </div>
          )}

          {/* Submit */}
          <button onClick={handleSubmit} className="ukm-submit-btn">
            Ajukan Kegiatan →
          </button>
          {Object.keys(errors).length > 0 && (
            <div className="ukm-error-banner">
              ⚠️ Harap lengkapi semua field yang wajib diisi.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Cek Status ───────────────────────────────────────────────────────────────
function CekStatus({ kegiatan, detailId, setDetailId }) {
  const [filter, setFilter] = useState("Semua");
  const filters = ["Semua", ...STATUS_LIST];
  const displayed =
    filter === "Semua" ? kegiatan : kegiatan.filter((k) => k.status === filter);
  const detail = detailId ? kegiatan.find((k) => k.id === detailId) : null;

  return (
    <div className="ukm-page">
      <div className="ukm-status-header">
        <div className="ukm-page-label">STATUS PENGAJUAN</div>
        <h1 className="ukm-page-title">Cek Status Kegiatan</h1>
        <p className="ukm-page-sub">Pantau status pengajuan kegiatan UKM Anda.</p>
      </div>

      {/* Filter tabs */}
      <div className="ukm-filter-tabs">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`ukm-filter-tab${filter === f ? " active" : ""}`}
          >
            {f}
            <span className="ukm-filter-count">
              {f === "Semua"
                ? kegiatan.length
                : kegiatan.filter((k) => k.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className={`ukm-status-layout${detail ? " with-detail" : ""}`}>
        {/* List */}
        <div className="ukm-status-list">
          {displayed.length === 0 && (
            <div className="ukm-status-empty">
              Tidak ada kegiatan dengan status ini.
            </div>
          )}
          {displayed.map((k) => {
            const isActive = detailId === k.id;
            return (
              <div
                key={k.id}
                onClick={() => setDetailId(isActive ? null : k.id)}
                className={`ukm-status-item${isActive ? " active" : ""}`}
              >
                <div className="ukm-status-item-inner">
                  <div className="ukm-status-thumb">
                    {k.poster
                      ? <img src={k.poster} alt="" className="ukm-thumb-img" />
                      : ["🏆", "💻", "🎭", "🎵", "📚", "🎤"][k.id % 6]
                    }
                  </div>
                  <div className="ukm-status-info">
                    <div className="ukm-status-name-row">
                      <span className="ukm-status-name">{k.nama}</span>
                      <KategoriTag kategori={k.kategori} />
                    </div>
                    <div className="ukm-status-meta">
                      <span>📅 {k.tanggalMulai}</span>
                      <span>📍 {k.lokasi}</span>
                      <span>🕐 {k.jamMulai}–{k.jamSelesai}</span>
                    </div>
                    <div className="ukm-status-submitted">
                      Diajukan: {k.submittedAt}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <StatusBadge status={k.status} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {detail && (
          <div className="ukm-detail-panel">
            <div className="ukm-detail-banner">
              {detail.poster
                ? <img src={detail.poster} alt="" />
                : ["🏆", "💻", "🎭", "🎵", "📚", "🎤"][detail.id % 6]
              }
            </div>
            <div className="ukm-detail-body">
              <div className="ukm-detail-title-row">
                <div>
                  <h3 className="ukm-detail-name">{detail.nama}</h3>
                  <div style={{ marginTop: 6 }}>
                    <KategoriTag kategori={detail.kategori} />
                  </div>
                </div>
                <StatusBadge status={detail.status} />
              </div>

              <div className="ukm-detail-info-grid">
                {[
                  { icon: icons.calendar, label: "Tanggal", value: `${detail.tanggalMulai}${detail.tanggalBerakhir !== detail.tanggalMulai ? ` – ${detail.tanggalBerakhir}` : ""}` },
                  { icon: icons.clock,    label: "Waktu",   value: `${detail.jamMulai} – ${detail.jamSelesai}` },
                  { icon: icons.location, label: "Lokasi",  value: detail.lokasi },
                  { icon: icons.users,    label: "Kuota",   value: detail.kuota ? `${detail.kuota} peserta` : "Tidak terbatas" },
                ].map((r) => (
                  <div key={r.label} className="ukm-detail-info-cell">
                    <div className="ukm-detail-info-label">
                      <Icon d={r.icon} size={11} /> {r.label}
                    </div>
                    <div className="ukm-detail-info-value">{r.value}</div>
                  </div>
                ))}
              </div>

              <div className="ukm-detail-desc-label">DESKRIPSI</div>
              <p className="ukm-detail-desc-text">{detail.deskripsi}</p>

              {detail.link && (
                <a
                  href={detail.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ukm-detail-link"
                >
                  <Icon d={icons.link} size={14} /> Link Pendaftaran
                </a>
              )}

              {detail.status === "Ditolak" && (
                <div className="ukm-detail-rejected">
                  ⚠️ Kegiatan ini ditolak. Silakan hubungi admin untuk informasi
                  lebih lanjut atau ajukan ulang dengan perbaikan.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const st = statusStyle[status] || { bg: "#f1f5f9", color: "#64748b", dot: "#94a3b8" };
  return (
    <span
      className="ukm-status-badge"
      style={{ background: st.bg, color: st.color }}
    >
      <span className="ukm-status-dot" style={{ background: st.dot }} />
      {status}
    </span>
  );
}

function KategoriTag({ kategori }) {
  const [bg, color] = kategoriColor[kategori] || ["#f8fafc", "#64748b"];
  return (
    <span
      className="ukm-kategori-tag"
      style={{ background: bg, color }}
    >
      {kategori}
    </span>
  );
}