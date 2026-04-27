import { useState } from "react";
import "./BerandaUser.css";

const IconHome = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const IconMarket = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const IconCalendar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BBB" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const IconPin = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="10" r="3" />
    <path d="M12 2C7 2 3 6 3 10c0 5.5 9 13 9 13s9-7.5 9-13c0-4-4-8-9-8z" />
  </svg>
);
const IconDate = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IconBookmark = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
  </svg>
);
const IconLogout = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const IconClose = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const IconClock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CC1B2C" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const IconMapPin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CC1B2C" strokeWidth="2">
    <circle cx="12" cy="10" r="3" />
    <path d="M12 2C7 2 3 6 3 10c0 5.5 9 13 9 13s9-7.5 9-13c0-4-4-8-9-8z" />
  </svg>
);
const IconTag = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CC1B2C" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const menuItems = [
  { label: "Beranda", icon: <IconHome /> },
  { label: "Profil", icon: <IconUser /> },
  { label: "Market Day", icon: <IconMarket /> },
  { label: "Jadwal", icon: <IconCalendar /> },
];

const filters = ["Semua", "Event", "Seminar", "Webinar", "Organisasi", "UKM"];

const ongoingEvents = [
  { id: 1, title: "Google Workshop: Prompt...", badge: "Webinar", badgeClass: "badge-webinar", date: "10 November 2025", location: "TULT.LT.16", thumbClass: "" },
  { id: 2, title: "Bank Indonesia Goes to Cam...", badge: "Event", badgeClass: "badge-event", date: "10 November 2025", location: "Gedung Mantenwu", thumbClass: "bank" },
];

const recommendedEvents = [
  {
    id: 1, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Organisasi", badgeClass: "badge-organisasi",
    date: "10 November 2025", location: "Online", bannerType: "dark", bannerText: "OPREC STAFF MUDA",
    description: "Himpunan Mahasiswa Informatika membuka rekrutmen Staff Muda untuk periode 2025/2026. Bergabunglah dan kembangkan potensimu bersama kami!",
    time: "09:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 2, title: "Seminar Aplikasi Gojek", badge: "Seminar", badgeClass: "badge-seminar",
    date: "18 November 2025", location: "Gedung Damar", bannerType: "gojek", bannerText: "",
    description: "Seminar eksklusif bersama tim engineer Gojek membahas arsitektur aplikasi, skalabilitas sistem, dan perjalanan teknologi Gojek dari startup ke unicorn.",
    time: "13:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 3, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Organisasi", badgeClass: "badge-organisasi",
    date: "10 November 2025", location: "Online", bannerType: "dark", bannerText: "OPREC STAFF MUDA",
    description: "Himpunan Mahasiswa Informatika membuka rekrutmen Staff Muda untuk periode 2025/2026. Bergabunglah dan kembangkan potensimu bersama kami!",
    time: "09:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 4, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Webinar", badgeClass: "badge-webinar",
    date: "10 November 2025", location: "Online", bannerType: "green", bannerText: "OPREC STAFF MUDA",
    description: "Webinar interaktif membahas pengembangan diri dan karir mahasiswa di era digital. Daftarkan dirimu sekarang!",
    time: "10:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 5, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Event", badgeClass: "badge-event",
    date: "10 November 2025", location: "Online", bannerType: "dark", bannerText: "OPREC STAFF MUDA",
    description: "Event tahunan terbesar HIMA IF yang mempertemukan mahasiswa dengan berbagai perusahaan teknologi terkemuka.",
    time: "08:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 6, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Seminar", badgeClass: "badge-seminar",
    date: "10 November 2025", location: "Online", bannerType: "green", bannerText: "OPREC STAFF MUDA",
    description: "Seminar pengembangan karakter untuk mahasiswa baru. Hadir dan temukan versi terbaik dirimu!",
    time: "13:30 WIB - Selesai", registLink: "#"
  },
  {
    id: 7, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Organisasi", badgeClass: "badge-organisasi",
    date: "10 November 2025", location: "Online", bannerType: "dark", bannerText: "OPREC STAFF MUDA",
    description: "Rekrutmen terbuka untuk semua mahasiswa yang ingin berkontribusi dan berkembang bersama organisasi.",
    time: "09:00 WIB - Selesai", registLink: "#"
  },
  {
    id: 8, title: "Open Reqruitmen Staff Muda HIMA IF", badge: "Event", badgeClass: "badge-event",
    date: "10 November 2025", location: "Online", bannerType: "green", bannerText: "OPREC STAFF MUDA",
    description: "Kegiatan seru dan penuh manfaat untuk seluruh mahasiswa. Jangan sampai ketinggalan!",
    time: "10:00 WIB - Selesai", registLink: "#"
  },
];

function EventBanner({ type, text }) {
  if (type === "gojek") {
    return (
      <div className="event-banner gojek">
        <div className="gojek-logo-circle">
          <svg width="42" height="42" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="25" fill="#00AA13" />
            <path d="M25 10 A15 15 0 1 1 10 25" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <circle cx="25" cy="10" r="4" fill="white" />
          </svg>
        </div>
      </div>
    );
  }
  const words = text.split(" ");
  return (
    <div className={`event-banner${type === "green" ? " green" : ""}`}>
      <div className="banner-text">
        <div className="banner-sub">Today is the big day</div>
        <div className="banner-main">{words[0]}<br />{words.slice(1).join(" ")}</div>
      </div>
    </div>
  );
}

function EventDetailModal({ event, onClose }) {
  if (!event) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="detail-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Banner */}
        <div className="detail-banner">
          <EventBanner type={event.bannerType} text={event.bannerText || ""} />
          <button className="detail-close-btn" onClick={onClose}><IconClose /></button>
        </div>

        {/* Info rows */}
        <div className="detail-info-rows">
          <div className="detail-info-row">
            <span className="detail-info-icon"><IconDate /></span>
            <span className="detail-info-text">{event.date}</span>
          </div>
          <div className="detail-info-row">
            <span className="detail-info-icon"><IconClock /></span>
            <span className="detail-info-text">{event.time}</span>
          </div>
          <div className="detail-info-row">
            <span className="detail-info-icon"><IconMapPin /></span>
            <span className="detail-info-text">{event.location}</span>
          </div>
          <div className="detail-info-row">
            <span className="detail-info-icon"><IconTag /></span>
            <span className="detail-info-text">{event.badge}</span>
          </div>
        </div>

        {/* Body */}
        <div className="detail-body">
          <div className="detail-title">{event.title}</div>
          <span className={`badge ${event.badgeClass}`}>{event.badge}</span>
          <div className="detail-desc-label">Deskripsi:</div>
          <div className="detail-desc">{event.description}</div>
          <button className="detail-regist-btn">Buka Link Pendaftaran</button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("Beranda");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = activeFilter === "Semua"
    ? recommendedEvents
    : recommendedEvents.filter((ev) => ev.badge === activeFilter);

  const handleLogout = () => {
    window.location.href = "/login";
  };

  return (
    <div className="app">

      {/* ── Logout Modal ── */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon"><IconLogout /></div>
            <div className="modal-title">Yakin mau keluar?</div>
            <div className="modal-desc">Kamu akan keluar dari akun ini. Sampai jumpa lagi!</div>
            <div className="modal-actions">
              <button className="modal-btn-cancel" onClick={() => setShowLogoutModal(false)}>Batal</button>
              <button className="modal-btn-logout" onClick={handleLogout}>Ya, Keluar</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Event Detail Modal ── */}
      <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />

      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-text">mi<span>tu</span></div>
        </div>
        <div className="sidebar-user">
          <div className="user-avatar">G</div>
          <div className="user-name">Gisela Sesaria Kusthika Putri</div>
          <div className="user-id">103012300131</div>
        </div>
        <div className="sidebar-menu-label">Menu</div>
        {menuItems.map((item) => (
          <div
            key={item.label}
            className={`menu-item${activeMenu === item.label ? " active" : ""}`}
            onClick={() => setActiveMenu(item.label)}
          >
            <span className="menu-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div className="menu-item menu-logout" onClick={() => setShowLogoutModal(true)}>
          <span className="menu-icon"><IconLogout /></span>
          Keluar
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main">
        <div className="topbar">
          <div className="search-bar">
            <IconSearch />
            <input type="text" placeholder="Cari kegiatan" />
          </div>
        </div>

        <div className="page-content">
          <div className="section-title">Beranda</div>
          <div className="section-sub">Kegiatan tengah berlangsung</div>

          {/* Ongoing */}
          <div className="ongoing-cards">
            {ongoingEvents.map((ev) => (
              <div key={ev.id} className="ongoing-card">
                <div className={`ongoing-thumb${ev.thumbClass ? ` ${ev.thumbClass}` : ""}`}>
                  {ev.thumbClass === "bank" ? (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7" /><rect x="4" y="9" width="4" height="8" />
                      <rect x="10" y="9" width="4" height="8" /><rect x="16" y="9" width="4" height="8" />
                      <line x1="2" y1="17" x2="22" y2="17" />
                    </svg>
                  ) : (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <circle cx="12" cy="10" r="3" /><path d="M7 21h10" />
                    </svg>
                  )}
                </div>
                <div className="ongoing-info">
                  <div className="ongoing-title">{ev.title}</div>
                  <span className={`badge ${ev.badgeClass}`}>{ev.badge}</span>
                  <div className="ongoing-meta"><IconDate /> {ev.date}<span style={{ marginLeft: 4 }}>{ev.location}</span></div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="filter-row">
            {filters.map((f) => (
              <button key={f} className={`filter-btn${activeFilter === f ? " active" : ""}`} onClick={() => setActiveFilter(f)}>
                {f}
              </button>
            ))}
            <select className="filter-select">
              <option>Semua Status</option>
              <option>Akan Datang</option>
              <option>Sedang Berlangsung</option>
              <option>Selesai</option>
            </select>
          </div>

          {/* Recommended */}
          <div className="rec-title">Rekomendasi kegiatan</div>
          <div className="cards-grid">
            {filteredEvents.map((ev) => (
              <div key={ev.id} className="event-card">
                <EventBanner type={ev.bannerType} text={ev.bannerText} />
                <div className="event-body">
                  <div className="event-name">{ev.title}</div>
                  <div className="event-meta"><IconDate /> {ev.date}</div>
                  <div className="event-meta"><IconPin /> {ev.location}</div>
                  <span className={`badge ${ev.badgeClass}`}>{ev.badge}</span>
                  <div className="event-footer">
                    <button className="btn-lihat" onClick={() => setSelectedEvent(ev)}>Lihat</button>
                    <div className="btn-save"><IconBookmark /></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}