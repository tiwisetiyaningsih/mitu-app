import { useState } from "react"
import "./Jadwal.css"

const menuItems = [
  { id: "beranda", icon: "🏠", label: "Beranda" },
  { id: "profil", icon: "👤", label: "Profil" },
  { id: "marketday", icon: "🛒", label: "Market Day" },
  { id: "penjadwalan", icon: "📅", label: "Penjadwalan" },
]

const initialData = [
  {
    id: 1,
    status: "Bentrok",
    nama: "Seminar Teknologi AI",
    kategori: "Seminar",
    waktuMulai: "2025-10-20 09:00",
    waktuSelesai: "2025-10-20 12:00",
    lokasi: "Gedung Manterawu",
    statusKegiatan: "Akan Datang",
  },
  {
    id: 2,
    status: "OK",
    nama: "Pelatihan UI/UX Design",
    kategori: "Pelatihan",
    waktuMulai: "2025-10-20 14:00",
    waktuSelesai: "2025-10-20 17:00",
    lokasi: "Ruang Seminar Lt.3",
    statusKegiatan: "Sudah Berlangsung",
  },
  {
    id: 3,
    status: "Bentrok",
    nama: "Workshop Design Thinking",
    kategori: "Workshop",
    waktuMulai: "2025-10-20 09:00",
    waktuSelesai: "2025-10-20 12:00",
    lokasi: "Ruang Seminar Lt.1",
    statusKegiatan: "Akan Datang",
  },
  {
    id: 4,
    status: "OK",
    nama: "Google Workshop: Prompting Gr",
    kategori: "Seminar",
    waktuMulai: "2025-9-18 10:00",
    waktuSelesai: "2025-9-18 12:00",
    lokasi: "Ruang Seminar Lt.3",
    statusKegiatan: "Sudah Berlangsung",
  },
]

const emptyForm = {
  nama: "",
  kategori: "",
  waktuMulai: "",
  waktuSelesai: "",
  lokasi: "",
  statusKegiatan: "Akan Datang",
}

function Jadwal() {
  const [activePage, setActivePage] = useState("penjadwalan")
  const [data, setData] = useState(initialData)
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const totalKegiatan = data.length
  const bentrokCount = data.filter(d => d.status === "Bentrok").length
  const tidakBentrokCount = data.filter(d => d.status === "OK").length

  function openAdd() { setEditId(null); setForm(emptyForm); setShowModal(true) }
  function openEdit(item) {
    setEditId(item.id)
    setForm({ nama: item.nama, kategori: item.kategori, waktuMulai: item.waktuMulai, waktuSelesai: item.waktuSelesai, lokasi: item.lokasi, statusKegiatan: item.statusKegiatan })
    setShowModal(true)
  }
  function closeModal() { setShowModal(false); setEditId(null); setForm(emptyForm) }
  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function handleSubmit(e) {
    e.preventDefault()
    if (editId !== null) {
      setData(data.map(d => d.id === editId ? { ...d, ...form } : d))
    } else {
      setData([...data, { id: Date.now(), status: "OK", ...form }])
    }
    closeModal()
  }
  function handleDelete(id) { setData(data.filter(d => d.id !== id)); setDeleteConfirm(null) }

  return (
    <div className="jadwal-layout">

      {/* SIDEBAR */}
      <aside className="jadwal-sidebar">
        <div className="jadwal-logo">
          <span>m<em>i</em>tu</span>
        </div>

        <div className="jadwal-profile">
          <div className="jadwal-avatar">G</div>
          <p className="jadwal-profile-name">Gisela Sesaria Kusthika Putri</p>
          <p className="jadwal-profile-id">103012300331</p>
        </div>

        <nav className="jadwal-nav">
          <p className="nav-label">Menu</p>
          <ul>
            {menuItems.map(item => (
              <li
                key={item.id}
                className={activePage === item.id ? "active" : ""}
                onClick={() => setActivePage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="jadwal-main">
        {activePage === "penjadwalan" ? (
          <>
            <h2 className="page-title">Penjadwalan</h2>

            {/* SUMMARY CARDS */}
            <div className="summary-cards">
              <div className="summary-card">
                <span className="summary-number">{totalKegiatan}</span>
                <span className="summary-label">Total Kegiatan</span>
              </div>
              <div className="summary-card">
                <span className="summary-number ok">{tidakBentrokCount}</span>
                <span className="summary-label">Tidak Bentrok</span>
              </div>
              <div className="summary-card bentrok-card">
                <span className="summary-number red">{bentrokCount}</span>
                <span className="summary-label red">Ada Bentrok</span>
              </div>
            </div>

            {/* TABLE */}
            <div className="table-box">
              <div className="table-header">
                <h3>Semua Kegiatan Terjadwal ({data.length})</h3>
                <button className="btn-add" onClick={openAdd}>Tambah Kegiatan</button>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>Nama Kegiatan</th>
                      <th>Kategori</th>
                      <th>Waktu</th>
                      <th>Lokasi</th>
                      <th>Status Kegiatan</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map(item => (
                      <tr key={item.id}>
                        <td>
                          <span className={`status-badge ${item.status === "OK" ? "ok" : "bentrok"}`}>
                            <span className="dot"></span>
                            {item.status}
                          </span>
                        </td>
                        <td className="td-nama">{item.nama}</td>
                        <td>{item.kategori}</td>
                        <td className="td-waktu">
                          <span>{item.waktuMulai}</span>
                          <span className="waktu-sep">s/d</span>
                          <span>{item.waktuSelesai}</span>
                        </td>
                        <td>{item.lokasi}</td>
                        <td>
                          <span className={`status-kegiatan ${item.statusKegiatan === "Akan Datang" ? "upcoming" : "past"}`}>
                            {item.statusKegiatan}
                          </span>
                        </td>
                        <td className="td-aksi">
                          <button className="btn-icon" onClick={() => openEdit(item)}>✏️</button>
                          <button className="btn-icon" onClick={() => setDeleteConfirm(item.id)}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="placeholder-page">
            <h2>{menuItems.find(m => m.id === activePage)?.label}</h2>
          </div>
        )}
      </main>

      {/* MODAL TAMBAH/EDIT */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editId !== null ? "Edit Kegiatan" : "Tambah Kegiatan"}</h3>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nama Kegiatan</label>
                <input name="nama" value={form.nama} onChange={handleChange} placeholder="Nama kegiatan" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Kategori</label>
                  <select name="kategori" value={form.kategori} onChange={handleChange} required>
                    <option value="">Pilih Kategori</option>
                    <option>Seminar</option>
                    <option>Pelatihan</option>
                    <option>Workshop</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status Kegiatan</label>
                  <select name="statusKegiatan" value={form.statusKegiatan} onChange={handleChange}>
                    <option>Akan Datang</option>
                    <option>Sudah Berlangsung</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Waktu Mulai</label>
                  <input name="waktuMulai" value={form.waktuMulai} onChange={handleChange} placeholder="2025-10-20 09:00" required />
                </div>
                <div className="form-group">
                  <label>Waktu Selesai</label>
                  <input name="waktuSelesai" value={form.waktuSelesai} onChange={handleChange} placeholder="2025-10-20 12:00" required />
                </div>
              </div>
              <div className="form-group">
                <label>Lokasi</label>
                <input name="lokasi" value={form.lokasi} onChange={handleChange} placeholder="Nama lokasi" required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={closeModal}>Batal</button>
                <button type="submit" className="btn-save">{editId !== null ? "Simpan Perubahan" : "Tambah"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirm !== null && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal confirm-modal" onClick={e => e.stopPropagation()}>
            <h3>Hapus Kegiatan?</h3>
            <p>Kegiatan ini akan dihapus secara permanen.</p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setDeleteConfirm(null)}>Batal</button>
              <button className="btn-delete" onClick={() => handleDelete(deleteConfirm)}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Jadwal