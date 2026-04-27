import "../../components/User/Profile.css";

export default function Profile() {
  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">mitu</h2>

        <div className="profile-mini">
          <div className="avatar">G</div>
          <p className="name">Gisela Sesaria Kusthika Putri</p>
          <p className="nim">103012300331</p>
        </div>

        <div className="menu">
          <p>Beranda</p>
          <p className="active">Profil</p>
          <p>Market Day</p>
          <p>Penjadwalan</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        <h1>Profil</h1>
        <p className="subtitle">Informasi akun</p>

        {/* Info Card */}
        <div className="card">
          <div className="grid">
            <div>
              <p className="label">Nama Lengkap</p>
              <p>Gisela Sesaria Kusthika Putri</p>

              <p className="label">NIM/NIP</p>
              <p>103012300331</p>

              <p className="label">Peran Pengguna</p>
              <p>Mahasiswa</p>
            </div>

            <div>
              <p className="label">Username</p>
              <p>giselaskp</p>

              <p className="label">Alamat Email</p>
              <p>selasesariakp@student.telkomuniversity.ac.id</p>
            </div>
          </div>
        </div>

        {/* Kegiatan */}
        <h3>Kegiatan Tersimpan</h3>
        <input
          type="text"
          placeholder="Cari kegiatan"
          className="search"
        />

        <table className="table">
          <thead>
            <tr>
              <th>Nama Kegiatan</th>
              <th>Kategori</th>
              <th>Tanggal</th>
              <th>Lokasi</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Google Workshop: Prompting Gebera</td>
              <td><span className="tag red">Seminar</span></td>
              <td>20 Okt 2025</td>
              <td>Gedung Manterawu</td>
              <td><span className="status green">Berlangsung</span></td>
            </tr>

            <tr>
              <td>Bank Indonesia Goes to Campus</td>
              <td><span className="tag red">Event</span></td>
              <td>20 Okt 2025</td>
              <td>TULT LT.16</td>
              <td><span className="status green">Berlangsung</span></td>
            </tr>

            <tr>
              <td>Table Item</td>
              <td><span className="tag red">Pelatihan</span></td>
              <td>-</td>
              <td>-</td>
              <td><span className="status blue">Akan Datang</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}