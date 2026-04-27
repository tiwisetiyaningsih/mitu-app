import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import MarketDayAdmin from "./components/Admin/MarketDayAdmin";
import TambahKegiatanUKM from "./components/UKM/TambahKegiatanUKM";
import ProfileUser from "./components/User/Profile";
import KegiatanAdmin from "./components/Admin/KegiatanAdmin";
import Register from "./components/Register";
import BerandaUser from './components/User/BerandaUser';
import UserManagement from "./components/Admin/UserManagement";
import Jadwal from "./components/User/Jadwal";
import BerandaAdmin from "./components/Admin/BerandaAdmin";
import MarketDayUser from "./components/User/MarketDayUser";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin */}
      <Route path="/admin/marketday" element={<MarketDayAdmin />} />
      <Route path="/admin/kegiatan" element={<KegiatanAdmin />} />
      <Route path="/admin/manajemenUser" element={<UserManagement />} />
      <Route path="/admin/beranda" element={<BerandaAdmin />} />

      {/* UKM */}
      <Route path="/ukm/tambahkegiatan" element={<TambahKegiatanUKM />} />

      {/* User */}
      <Route path="/user/profil" element={<ProfileUser />} />
      <Route path="/user/beranda" element={<BerandaUser />} />
      <Route path="/user/jadwal" element={<Jadwal />} />
      <Route path="/user/marketday" element={<MarketDayUser />} />

    </Routes>
  );
}

export default App;
