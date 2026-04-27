import { useState } from "react"
import "./UserManagement.css"

const menuItems = [
  { id: "beranda", icon: "🏠", label: "Beranda" },
  { id: "kegiatan", icon: "📅", label: "Kegiatan" },
  { id: "users", icon: "👥", label: "Users" },
  { id: "laporan", icon: "📊", label: "Laporan" },
  { id: "marketday", icon: "🛒", label: "Market Day" },
]

const initialUsers = [
  { id: 1, nama: "Tiwi Arum", email: "tiwi@student.telkomuniversity.ac.id", role: "Mahasiswa", nim: "103012330171", nip: "NULL", statusAkun: "Aktif" },
  { id: 2, nama: "Fitrahman Ihsan", email: "fitrah@telkomuniversity.ac.id", role: "Dosen", nim: "NULL", nip: "19781203", statusAkun: "Aktif" },
  { id: 3, nama: "Gisela Sesaria", email: "gisela@student.telkomuniversity.ac.id", role: "Mahasiswa", nim: "103012300331", nip: "NULL", statusAkun: "Aktif" },
  { id: 4, nama: "Hanif Ghasanof", email: "hanif@telkomuniversity.ac.id", role: "Admin", nim: "NULL", nip: "19870312", statusAkun: "Aktif" },
  { id: 5, nama: "Diandra Lestari", email: "diandra@student.telkomuniversity.ac.id", role: "Mahasiswa", nim: "103012300125", nip: "NULL", statusAkun: "Aktif" },
  { id: 6, nama: "Aisyah Qurrota Aini", email: "aisyahqurrota@student.telkomuniversity.ac.id", role: "Mahasiswa", nim: "103012300374", nip: "NULL", statusAkun: "Aktif" },
]

const emptyForm = {
  nama: "", email: "", role: "Mahasiswa", nim: "", nip: "", statusAkun: "Aktif",
}

function UserManagement() {
  const [activePage, setActivePage] = useState("users")
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const filtered = users.filter(u =>
    u.nama.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  )

  function openAdd() { setEditId(null); setForm(emptyForm); setShowModal(true) }
  function openEdit(user) {
    setEditId(user.id)
    setForm({ nama: user.nama, email: user.email, role: user.role, nim: user.nim, nip: user.nip, statusAkun: user.statusAkun })
    setShowModal(true)
  }
  function closeModal() { setShowModal(false); setEditId(null); setForm(emptyForm) }
  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function handleSubmit(e) {
    e.preventDefault()
    if (editId !== null) {
      setUsers(users.map(u => u.id === editId ? { ...u, ...form } : u))
    } else {
      setUsers([...users, { id: Date.now(), ...form }])
    }
    closeModal()
  }
  function handleDelete(id) { setUsers(users.filter(u => u.id !== id)); setDeleteConfirm(null) }

  return (
    <div className="um-layout">

      {/* SIDEBAR */}
      <aside className="um-sidebar">
        <div className="um-logo">
          <span>m<em>i</em>tu</span>
        </div>

        <div className="um-search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari user berdasarkan nama, email, atau role..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <nav className="um-nav">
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

        <div className="um-profile">
          <div className="um-avatar">T</div>
          <div className="um-profile-info">
            <p className="um-profile-name">MITU Admin</p>
            <p className="um-profile-email">admin@telkomuniversity.ac.id</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="um-main">
        {activePage === "users" ? (
          <>
            <div className="um-header">
              <h2>User Management</h2>
              <p className="um-subtitle">Kelola akun pengguna</p>
            </div>

            <div className="um-table-box">
              <div className="um-table-header">
                <h3>Daftar Semua Pengguna</h3>
                <button className="btn-add-user" onClick={openAdd}>+ Tambah User</button>
              </div>

              <div className="um-table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Nama</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>NIM</th>
                      <th>NIP</th>
                      <th>StatusAkun</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(user => (
                      <tr key={user.id}>
                        <td className="td-nama">{user.nama}</td>
                        <td className="td-email">{user.email}</td>
                        <td>
                          <span className={`role-badge role-${user.role.toLowerCase()}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className={user.nim === "NULL" ? "td-null" : ""}>{user.nim}</td>
                        <td className={user.nip === "NULL" ? "td-null" : ""}>{user.nip}</td>
                        <td>
                          <span className={`status-akun ${user.statusAkun === "Aktif" ? "aktif" : "nonaktif"}`}>
                            {user.statusAkun}
                          </span>
                        </td>
                        <td className="td-aksi">
                          <button className="btn-icon" onClick={() => openEdit(user)} title="Edit">✏️</button>
                          <button className="btn-icon" onClick={() => setDeleteConfirm(user.id)} title="Hapus">🗑️</button>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr><td colSpan={7} className="td-empty">Tidak ada user ditemukan.</td></tr>
                    )}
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
              <h3>{editId !== null ? "Edit User" : "Tambah User"}</h3>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nama</label>
                <input name="nama" value={form.nama} onChange={handleChange} placeholder="Nama lengkap" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" value={form.email} onChange={handleChange} placeholder="email@telkomuniversity.ac.id" type="email" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Role</label>
                  <select name="role" value={form.role} onChange={handleChange}>
                    <option>Mahasiswa</option>
                    <option>Dosen</option>
                    <option>Admin</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status Akun</label>
                  <select name="statusAkun" value={form.statusAkun} onChange={handleChange}>
                    <option>Aktif</option>
                    <option>Nonaktif</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>NIM</label>
                  <input name="nim" value={form.nim} onChange={handleChange} placeholder="NIM (jika Mahasiswa)" />
                </div>
                <div className="form-group">
                  <label>NIP</label>
                  <input name="nip" value={form.nip} onChange={handleChange} placeholder="NIP (jika Dosen/Admin)" />
                </div>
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
            <h3>Hapus User?</h3>
            <p>User ini akan dihapus secara permanen.</p>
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

export default UserManagement