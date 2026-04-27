import { useState, useRef, useEffect } from "react";
import "./DenahModal.css";

/* ─── Constants ─── */
const ZONE_COLORS = {
  A: { bg: "#c0392b", zone: "zona-a", label: "Makanan" },
  B: { bg: "#2471a3", zone: "zona-b", label: "Minuman" },
  C: { bg: "#1e8449", zone: "zona-c", label: "Kue & Snack" },
  D: { bg: "#a04000", zone: "zona-d", label: "Jasa" },
  E: { bg: "#6c3483", zone: "zona-e", label: "Barang" },
};

const DEFAULT_ZONES = [
  { id: "A", nama: "Makanan" },
  { id: "B", nama: "Minuman" },
  { id: "C", nama: "Kue & Snack" },
  { id: "D", nama: "Jasa" },
  { id: "E", nama: "Barang" },
];

const DEFAULT_INFO = {
  gedung: "Gedung Serba Guna Telkom University",
  lantai: "Lantai 1",
  pintuMasuk: "PINTU MASUK UTAMA",
};

const FACILITIES = [
  { icon: "🚻", label: "Toilet" },
  { icon: "🅿️", label: "Parkir" },
  { icon: "📋", label: "Panitia" },
  { icon: "🏧", label: "ATM" },
];

const LETTER_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/* ─── Icons ─── */
function CloseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function MapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}
function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ─── Preview Tab ─── */
function PreviewDenah({ zones, standAssignments, stands, info }) {
  const [popup, setPopup] = useState(null);
  const [popupPos, setPopupPos] = useState({ x: 0, y: 0 });
  const timeoutRef = useRef();

  const getZoneStands = (zoneId) =>
    stands.filter(s => standAssignments[s.id] === zoneId && s.status === "aktif");

  const handleStandHover = (e, stand, zoneId) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPopupPos({ x: rect.right + 8, y: rect.top });
    setPopup({ stand, zoneId });
    clearTimeout(timeoutRef.current);
  };

  const handleStandLeave = () => {
    timeoutRef.current = setTimeout(() => setPopup(null), 150);
  };

  const visibleZones = zones.filter(z => getZoneStands(z.id).length > 0 || zones.length <= 5);

  return (
    <div>
      <div className="denah-preview-info">
        <div className="denah-preview-meta">
          <strong>{info.gedung}</strong> · {info.lantai}
        </div>
        <div className="denah-compass">
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <text x="6" y="8" fontSize="8" fontWeight="800" fill="#c0392b">U</text>
            <line x1="8" y1="10" x2="8" y2="19" stroke="#333" strokeWidth="1.5" />
            <polygon points="8,10 5,16 8,14 11,16" fill="#333" />
          </svg>
          Utara
        </div>
      </div>

      <div className="denah-map-canvas">
        <div className="denah-entrance">
          <div className="denah-entrance-line" />
          ↪ {info.pintuMasuk}
          <div className="denah-entrance-line" />
        </div>

        {visibleZones.length === 0 ? (
          <div className="denah-empty">
            <div className="denah-empty-icon">🗺️</div>
            <div className="denah-empty-text">Belum ada zona dibuat</div>
            <div className="denah-empty-sub">Buka tab Kelola untuk menambah zona dan stand</div>
          </div>
        ) : (
          <>
            <div className="denah-zones-grid">
              {visibleZones.slice(0, 3).map(zone => {
                const color = ZONE_COLORS[zone.id] || ZONE_COLORS["A"];
                const zoneStands = getZoneStands(zone.id);
                return (
                  <div key={zone.id} className={`denah-zone ${color.zone}`}>
                    <div className="denah-zone-header">
                      <div className="denah-zone-letter" style={{ background: color.bg }}>{zone.id}</div>
                      <span className="denah-zone-name">{zone.nama}</span>
                      <span className="denah-zone-count">{zoneStands.length} stand</span>
                    </div>
                    {zoneStands.length === 0 ? (
                      <div className="denah-stand-empty">Belum ada stand</div>
                    ) : (
                      <div className="denah-stands-grid">
                        {zoneStands.map(s => (
                          <div
                            key={s.id}
                            className="denah-stand-card"
                            onMouseEnter={e => handleStandHover(e, s, zone.id)}
                            onMouseLeave={handleStandLeave}
                          >
                            <div className="denah-stand-num">{String(s.id).padStart(2, "0")}</div>
                            <div className="denah-stand-name">{s.nama}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Lorong label between rows */}
              {visibleZones.length > 3 && (
                <>
                  {visibleZones.slice(3).map((zone, idx) => {
                    const color = ZONE_COLORS[zone.id] || ZONE_COLORS["E"];
                    const zoneStands = getZoneStands(zone.id);
                    const isWide = idx === visibleZones.slice(3).length - 1 && visibleZones.slice(3).length % 2 !== 0;
                    return (
                      <div
                        key={zone.id}
                        className={`denah-zone ${color.zone}`}
                        style={isWide ? { gridColumn: "2 / 4" } : {}}
                      >
                        <div className="denah-zone-header">
                          <div className="denah-zone-letter" style={{ background: color.bg }}>{zone.id}</div>
                          <span className="denah-zone-name">{zone.nama}</span>
                          <span className="denah-zone-count">{zoneStands.length} stand</span>
                        </div>
                        {zoneStands.length === 0 ? (
                          <div className="denah-stand-empty">Belum ada stand</div>
                        ) : (
                          <div className="denah-stands-grid">
                            {zoneStands.map(s => (
                              <div
                                key={s.id}
                                className="denah-stand-card"
                                onMouseEnter={e => handleStandHover(e, s, zone.id)}
                                onMouseLeave={handleStandLeave}
                              >
                                <div className="denah-stand-num">{String(s.id).padStart(2, "0")}</div>
                                <div className="denah-stand-name">{s.nama}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>

            <div className="denah-facilities">
              {FACILITIES.map(f => (
                <div key={f.label} className="denah-facility-chip">
                  {f.icon} {f.label}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="denah-disclaimer">ⓘ Denah bersifat ilustratif. Posisi stand dapat berubah sewaktu-waktu oleh panitia.</div>

      {/* Popup */}
      {popup && (
        <div className="denah-stand-popup" style={{ left: popupPos.x, top: popupPos.y }}>
          <div className="denah-stand-popup-name">{popup.stand.nama}</div>
          <div className="denah-stand-popup-row">📍 Zona {popup.zoneId} · {popup.stand.lokasiStand}</div>
          <div className="denah-stand-popup-row">📞 {popup.stand.telepon}</div>
          <div className="denah-stand-popup-row">👤 {popup.stand.contact}</div>
        </div>
      )}
    </div>
  );
}

/* ─── Kelola Tab ─── */
function KelolaTab({ zones, setZones, standAssignments, setStandAssignments, stands, info, setInfo }) {
  const nextLetter = () => {
    const used = new Set(zones.map(z => z.id));
    return LETTER_POOL.split("").find(l => !used.has(l)) || null;
  };

  const addZone = () => {
    const letter = nextLetter();
    if (!letter) return;
    setZones(prev => [...prev, { id: letter, nama: "" }]);
  };

  const removeZone = (id) => {
    setZones(prev => prev.filter(z => z.id !== id));
    setStandAssignments(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(k => { if (next[k] === id) delete next[k]; });
      return next;
    });
  };

  const updateZoneName = (id, nama) => {
    setZones(prev => prev.map(z => z.id === id ? { ...z, nama } : z));
  };

  const assignStand = (standId, zoneId) => {
    setStandAssignments(prev => {
      const next = { ...prev };
      if (!zoneId) { delete next[standId]; return next; }
      next[standId] = zoneId;
      return next;
    });
  };

  return (
    <div>
      {/* Info Gedung */}
      <div className="denah-kelola-section">
        <h3>📍 Informasi Lokasi</h3>
        <div className="denah-info-fields">
          <div className="denah-info-field">
            <label>Nama Gedung</label>
            <input value={info.gedung} onChange={e => setInfo(p => ({ ...p, gedung: e.target.value }))} placeholder="cth: Gedung Serba Guna" />
          </div>
          <div className="denah-info-field">
            <label>Lantai / Lokasi</label>
            <input value={info.lantai} onChange={e => setInfo(p => ({ ...p, lantai: e.target.value }))} placeholder="cth: Lantai 1" />
          </div>
          <div className="denah-info-field" style={{ gridColumn: "1 / -1" }}>
            <label>Label Pintu Masuk</label>
            <input value={info.pintuMasuk} onChange={e => setInfo(p => ({ ...p, pintuMasuk: e.target.value }))} placeholder="cth: PINTU MASUK UTAMA" />
          </div>
        </div>
      </div>

      {/* Zona */}
      <div className="denah-kelola-section">
        <h3>🗂️ Zona <span>{zones.length} zona</span></h3>
        <div className="denah-zone-list">
          {zones.map(zone => {
            const color = ZONE_COLORS[zone.id];
            const bg = color ? color.bg : "#888";
            return (
              <div key={zone.id} className="denah-zone-row">
                <div className="denah-zone-row-letter" style={{ background: bg }}>{zone.id}</div>
                <input
                  value={zone.nama}
                  onChange={e => updateZoneName(zone.id, e.target.value)}
                  placeholder={`Nama zona ${zone.id}`}
                />
                <button className="denah-zone-row-del" onClick={() => removeZone(zone.id)} title="Hapus zona">
                  <CloseIcon size={14} />
                </button>
              </div>
            );
          })}
        </div>
        {nextLetter() && (
          <button className="denah-add-zone-btn" onClick={addZone}>
            <PlusIcon /> Tambah Zona
          </button>
        )}
      </div>

      {/* Assign Stand ke Zona */}
      <div className="denah-kelola-section">
        <h3>📌 Penempatan Stand <span>{stands.length} stand</span></h3>
        {stands.length === 0 ? (
          <div className="denah-empty">
            <div className="denah-empty-icon">🏪</div>
            <div className="denah-empty-text">Belum ada stand</div>
            <div className="denah-empty-sub">Tambahkan stand di halaman Market Day terlebih dahulu</div>
          </div>
        ) : (
          <div className="denah-assign-grid">
            {stands.map(stand => {
              const assigned = standAssignments[stand.id] || "";
              const color = assigned && ZONE_COLORS[assigned] ? ZONE_COLORS[assigned].bg : "#f0f0f0";
              const textColor = assigned ? "#fff" : "#888";
              return (
                <div key={stand.id} className="denah-assign-card">
                  <div className="denah-assign-card-num" style={{ background: color, color: textColor }}>
                    {String(stand.id).padStart(2, "0")}
                  </div>
                  <span className="denah-assign-card-name" title={stand.nama}>{stand.nama}</span>
                  <select
                    className="denah-assign-select"
                    value={assigned}
                    onChange={e => assignStand(stand.id, e.target.value)}
                  >
                    <option value="">— Zona</option>
                    {zones.map(z => (
                      <option key={z.id} value={z.id}>Zona {z.id}{z.nama ? ` (${z.nama})` : ""}</option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main Modal ─── */
export default function DenahModal({ onClose, stands }) {
  const [activeTab, setActiveTab] = useState("preview");
  const [zones, setZones] = useState(DEFAULT_ZONES);
  const [standAssignments, setStandAssignments] = useState({});
  const [info, setInfo] = useState(DEFAULT_INFO);
  const [saved, setSaved] = useState(false);

  // Auto-assign stands to zones by kategori on mount
  useEffect(() => {
    const map = {
      "Makanan":    "A",
      "Minuman":    "B",
      "Kue & Snack":"C",
      "Jasa":       "D",
      "Barang":     "E",
    };
    const initial = {};
    stands.forEach(s => {
      if (map[s.kategori]) initial[s.id] = map[s.kategori];
    });
    setStandAssignments(initial);
  }, [stands]);

  const handleSave = () => {
    setSaved(true);
    setActiveTab("preview");
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div className="denah-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="denah-modal">

        {/* Header */}
        <div className="denah-header">
          <div className="denah-header-left">
            <h2>📍 Denah Stand Market Day</h2>
            <p>{info.gedung} · {info.lantai}</p>
          </div>
          <div className="denah-header-actions">
            {saved && (
              <div className="denah-saved-badge">
                <CheckIcon /> Tersimpan
              </div>
            )}
            <button className="denah-close-btn" onClick={onClose}><CloseIcon /></button>
          </div>
        </div>

        {/* Tabs */}
        <div className="denah-tabs">
          <button className={`denah-tab${activeTab === "preview" ? " active" : ""}`} onClick={() => setActiveTab("preview")}>
            <MapIcon /> Pratinjau Denah
          </button>
          <button className={`denah-tab${activeTab === "kelola" ? " active" : ""}`} onClick={() => setActiveTab("kelola")}>
            <EditIcon /> Kelola Denah
          </button>
        </div>

        {/* Body */}
        <div className="denah-body">
          {activeTab === "preview" ? (
            <PreviewDenah
              zones={zones}
              standAssignments={standAssignments}
              stands={stands}
              info={info}
            />
          ) : (
            <KelolaTab
              zones={zones}
              setZones={setZones}
              standAssignments={standAssignments}
              setStandAssignments={setStandAssignments}
              stands={stands}
              info={info}
              setInfo={setInfo}
            />
          )}
        </div>

        {/* Footer */}
        <div className="denah-footer">
          <button className="denah-btn-batal" onClick={onClose}>Tutup</button>
          {activeTab === "kelola" && (
            <button className="denah-btn-simpan" onClick={handleSave}>
              Simpan Denah
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
