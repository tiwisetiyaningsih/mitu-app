import "../../components/Admin/KegiatanAdmin.css";

export default function Kegiatan() {
  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">mitu</h2>

        <div className="menu">
          <p>🏠 Beranda</p>
          <p className="active">📅 Kegiatan</p>
          <p>👥 Users</p>
          <p>📊 Laporan</p>
          <p>🛒 Market Day</p>
        </div>

        <div className="admin">
          <div className="avatar-small">T</div>
          <div>
            <p>MITU Admin</p>
            <small>admin@telkomuniversity.ac.id</small>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <input
          type="text"
          placeholder="Cari kegiatan"
          className="search"
        />

        <h1>Kegiatan</h1>
        <p className="subtitle">Informasi dan statistik kegiatan</p>

        {/* Charts */}
        <div className="charts">
          <div className="card">
            <h4>Jumlah Kegiatan per Bulan</h4>
            <div className="bar-chart">
              <div className="bar" style={{ height: "40%" }}></div>
              <div className="bar" style={{ height: "70%" }}></div>
              <div className="bar" style={{ height: "100%" }}></div>
            </div>
            <div className="labels">
              <span>SEP</span>
              <span>OKT</span>
              <span>NOV</span>
            </div>
          </div>

          <div className="card">
            <h4>Distribusi Kategori Kegiatan</h4>
            <div className="pie-chart"></div>
            <div className="legend">
              <span>Event</span>
              <span>Seminar</span>
              <span>Webinar</span>
              <span>Organisasi</span>
              <span>UKM</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-card">
          <div className="table-header">
            <h3>Daftar Semua Kegiatan</h3>
            <button className="btn">+ Tambah Kegiatan</button>
          </div>

          <table>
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
              <tr>
                <td>Google Workshop: Prompting</td>
                <td><span className="tag red">Seminar</span></td>
                <td>20 Okt 2025</td>
                <td>20 Okt 2025</td>
                <td>Gedung Manterawu</td>
                <td><span className="status green">Berlangsung</span></td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr>
                <td>table item</td>
                <td><span className="tag red">Workshop</span></td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td><span className="status green">Berlangsung</span></td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr>
                <td>table item</td>
                <td><span className="tag red">Pelatihan</span></td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td><span className="status blue">Akan Datang</span></td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr>
                <td>table item</td>
                <td><span className="tag red">Workshop</span></td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td><span className="status blue">Akan Datang</span></td>
                <td>✏️ 🗑️</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}