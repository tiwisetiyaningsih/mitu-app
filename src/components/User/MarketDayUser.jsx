import { useState } from "react";
import { createPortal } from "react-dom";
import "./MarketDayUser.css";

import shopLocationIcon from "../../assets/shop-location.svg";
import shopIcon         from "../../assets/shop.svg";
import cartIcon         from "../../assets/cart.svg";
import phoneIcon        from "../../assets/phone.svg";
import mituLogo         from "../../assets/mitu-bw.svg";
import shopBwIcon       from "../../assets/shop-bw.svg";
import avatarIcon       from "../../assets/avatar.svg";
import homeIcon         from "../../assets/home.svg";
import profilIcon       from "../../assets/profil.svg";
import kalenderIcon     from "../../assets/kalender.svg";
import searchIcon       from "../../assets/search.svg";

/* ================================================================
   DATA
================================================================ */
const STANDS_DATA = [
  { id:1,  name:"Warung Nasi Goreng Bu Siti",     kategori:"Makanan",    location:"Zona A – Stand 03", price:"Rp 12.000", contact:"0812-3456-7890", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh1",
    desc:"Nasi goreng spesial dengan berbagai varian rasa yang dimasak langsung di tempat menggunakan bahan-bahan segar pilihan. Tersedia paket hemat untuk mahasiswa dengan cita rasa rumahan yang autentik dan mengenyangkan.",
    menu:"Nasi Goreng Biasa, Nasi Goreng Spesial, Nasi Goreng Seafood, Nasi Goreng Kampung, Paket Hemat (nasi goreng + teh manis)." },
  { id:2,  name:"Es Teh Manis Pak Budi",           kategori:"Minuman",    location:"Zona B – Stand 11", price:"Rp 5.000",  contact:"0856-1122-3344", preorderType:"website",  preorderUrl:"https://estehbudi.bukalapak.com",
    desc:"Es teh manis segar dari teh pilihan tanpa pemanis buatan. Cocok menemani aktivitas sehari-hari di kampus. Tersedia pilihan rasa original, lemon, dan susu dengan ukuran reguler maupun jumbo.",
    menu:"Es Teh Manis, Es Teh Tawar, Es Teh Lemon, Es Teh Susu, Teh Hangat, Jumbo size tersedia untuk semua varian." },
  { id:3,  name:"Bakso Mercon Mas Joko",           kategori:"Makanan",    location:"Zona A – Stand 07", price:"Rp 15.000", contact:"0878-9900-1122", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh3",
    desc:"Bakso pedas legit dengan kuah kaldu sapi yang gurih dan kaya rempah. Tersedia 3 level kepedasan yang bisa disesuaikan selera. Dijamin bikin keringetan dan nagih, cocok buat pecinta pedas sejati!",
    menu:"Bakso Original, Bakso Mercon Level 1 (pedas sedang), Bakso Mercon Level 2 (pedas), Bakso Mercon Level 3 (extra pedas), Bakso Urat, tambahan tahu dan mie tersedia." },
  { id:4,  name:"Kue Cubit Kak Rina",              kategori:"Kue & Snack",location:"Zona C – Stand 02", price:"Rp 8.000",  contact:"0821-5566-7788", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh4",
    desc:"Kue cubit kekinian dengan berbagai pilihan topping yang menggoda. Teksturnya lembut di dalam dan sedikit renyah di luar. Tersedia pilihan rasa original, red velvet, matcha, dan taro — semua instagramable!",
    menu:"Original (plain/coklat/keju), Red Velvet, Matcha, Taro, Mix Topping (pilih 2 rasa). Minimum order 1 loyang (10 pcs)." },
  { id:5,  name:"Jus Buah Segar Bu Nani",          kategori:"Minuman",    location:"Zona B – Stand 05", price:"Rp 10.000", contact:"0813-2233-4455", preorderType:"website",  preorderUrl:"https://jusnani.tokopedia.com",
    desc:"Jus buah murni tanpa pengawet dan tanpa pemanis buatan. Dibuat langsung dari buah segar pilihan setiap harinya. Sehat, segar, mengenyangkan, dan sangat cocok untuk kamu yang menjaga pola makan.",
    menu:"Jus Alpukat, Jus Mangga, Jus Jambu Merah, Jus Semangka, Jus Campur (mix 3 buah). Semua bisa ditambah susu atau madu." },
  { id:6,  name:"Mie Ayam Pak Hendra",             kategori:"Makanan",    location:"Zona A – Stand 12", price:"Rp 13.000", contact:"0819-8877-6655", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh6",
    desc:"Mie ayam dengan topping ayam cincang melimpah dan kuah kaldu spesial yang gurih. Porsi jumbo dengan harga mahasiswa. Menggunakan mie buatan sendiri yang kenyal dan saus kacang rahasia keluarga.",
    menu:"Mie Ayam Biasa, Mie Ayam Jamur, Mie Ayam + Bakso, Mie Ayam Komplit (ayam + jamur + bakso + pangsit). Tersedia mie kuah dan mie kering." },
  { id:7,  name:"Keripik Singkong Bu Lastri",      kategori:"Kue & Snack",location:"Zona C – Stand 08", price:"Rp 7.000",  contact:"0852-4433-2211", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh7",
    desc:"Keripik singkong renyah aneka bumbu yang dikemas secara higienis dan tahan lama. Cocok untuk camilan sehari-hari atau oleh-oleh. Singkong dipilih dari petani lokal untuk menjaga kualitas dan kerenyahannya.",
    menu:"Original (asin), Pedas, Balado, Keju, BBQ. Tersedia kemasan 100gr dan 250gr. Bisa pesan custom bumbu untuk jumlah tertentu." },
  { id:8,  name:"Sate Ayam Pak Agus",              kategori:"Makanan",    location:"Zona A – Stand 15", price:"Rp 2.000/tusuk", contact:"0817-6655-4433", preorderType:"gform", preorderUrl:"https://forms.gle/contoh8",
    desc:"Sate ayam pilihan dengan bumbu kacang atau kecap yang meresap sempurna ke setiap serat daging. Dibakar langsung di tempat menggunakan arang agar aroma smoky-nya tetap terasa. Minimal order 10 tusuk.",
    menu:"Sate Ayam Bumbu Kacang, Sate Ayam Bumbu Kecap, Sate Campur (kacang + kecap), Lontong/Nasi sebagai pelengkap. Minimum 10 tusuk per pesanan." },
  { id:9,  name:"Kopi Susu Anak Muda",             kategori:"Minuman",    location:"Zona B – Stand 14", price:"Rp 10.000", contact:"0823-1122-9988", preorderType:"website",  preorderUrl:"https://kopisusuanakmuda.gofood.co.id",
    desc:"Kopi susu kekinian dengan biji kopi pilihan yang di-roast sendiri dan susu segar berkualitas. Tersedia berbagai pilihan rasa dan level kemanisan sesuai selera. Harga bersahabat untuk mahasiswa, rasa setara kafe premium.",
    menu:"Kopi Susu Original, Kopi Susu Gula Aren, Kopi Susu Hazelnut, Es Americano, Cold Brew. Level kemanisan: less sweet, normal, extra sweet." },
  { id:10, name:"Martabak Mini Kak Dian",          kategori:"Kue & Snack",location:"Zona C – Stand 06", price:"Rp 15.000", contact:"0857-3344-5566", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh10",
    desc:"Martabak mini dengan berbagai pilihan isian premium yang bikin nagih. Adonan dibuat segar setiap hari tanpa bahan pengembang kimia. Ukuran mini tapi padat isian, dijamin kenyang dan worth it!",
    menu:"Coklat Keju, Kacang Coklat, Nutella, Green Tea Keju, Mix (pilih 2 isian). Satu porsi isi 4 pcs. Bisa request mix isian sesuai keinginan." },
  { id:11, name:"Ayam Geprek Bu Wati",             kategori:"Makanan",    location:"Zona A – Stand 09", price:"Rp 14.000", contact:"0814-7788-9900", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh11",
    desc:"Ayam geprek dengan ayam crispy renyah di luar dan juicy di dalam, disiram sambal bawang goreng yang harum dan pedas. Tersedia pilihan sambal dan level kepedasan. Satu porsi sudah termasuk nasi putih.",
    menu:"Geprek Original (sambal bawang), Geprek + Keju, Geprek + Mozzarella, Geprek Sambal Matah. Level pedas: tidak pedas, sedang, pedas, extra pedas." },
  { id:12, name:"Cincau Hijau Pak Santoso",        kategori:"Minuman",    location:"Zona B – Stand 07", price:"Rp 6.000",  contact:"0889-0011-2233", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh12",
    desc:"Cincau hijau segar terbuat dari daun cincau asli yang diracik dengan santan kelapa segar dan gula aren pilihan. Minuman tradisional yang menyegarkan, menyehatkan, dan cocok dinikmati di cuaca panas.",
    menu:"Cincau Hijau Original, Cincau Hitam, Es Campur Cincau (cincau + kolang-kaling + nata de coco), Cincau Susu Gula Aren." },
  { id:13, name:"Jasa Print & Fotocopy Kak Reza",  kategori:"Jasa",       location:"Zona D – Stand 01", price:"Rp 500/lembar", contact:"0812-0000-1111", preorderType:"website", preorderUrl:"https://wa.me/6281200001111",
    desc:"Layanan cetak dokumen, fotocopy, laminasi, dan jilid dengan hasil rapi dan cepat. Bisa pesan melalui WhatsApp dan dokumen dikirim ke kelas untuk order dalam jumlah banyak. Harga bersahabat untuk kebutuhan perkuliahan.",
    menu:"Print Hitam Putih (A4/F4), Print Warna (A4/F4/A3), Fotocopy, Laminasi (A4/A3), Jilid Spiral, Jilid Hard Cover. Diskon untuk order ≥ 50 lembar." },
  { id:14, name:"Jasa Desain Poster Bu Hani",      kategori:"Jasa",       location:"Zona D – Stand 04", price:"Rp 25.000", contact:"0856-2233-4455", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh14",
    desc:"Jasa desain grafis profesional untuk poster, banner, konten media sosial, dan keperluan organisasi kampus. Pengerjaan cepat dengan revisi hingga puas. Sudah dipercaya lebih dari 50 organisasi mahasiswa.",
    menu:"Poster Event (A3/A2), Banner Digital, Feed Instagram (single/carousel), Story Instagram, Twibbon, Desain Logo sederhana. File dikirim dalam format PNG, JPG, dan PDF." },
  { id:15, name:"Jasa Servis Gadget Pak Yudi",     kategori:"Jasa",       location:"Zona D – Stand 07", price:"Rp 50.000", contact:"0878-4455-6677", preorderType:"website",  preorderUrl:"https://wa.me/6287844556677",
    desc:"Servis gadget profesional dengan garansi pengerjaan 1 bulan. Melayani semua merek smartphone dan tablet. Spare part original tersedia di tempat, pengerjaan transparan dan bisa ditunggu.",
    menu:"Ganti Layar (LCD/AMOLED), Ganti Baterai, Servis Charging Port, Pasang Tempered Glass, Bersih Kamera, Servis Speaker/Mic. Konsultasi kerusakan gratis." },
  { id:16, name:"Jasa Cuci Sepatu Mas Galih",      kategori:"Jasa",       location:"Zona D – Stand 10", price:"Rp 20.000", contact:"0821-6677-8899", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh16",
    desc:"Cuci sepatu profesional dengan bahan-bahan yang aman untuk berbagai jenis material sepatu. Hasil bersih maksimal, wangi tahan lama, dan tampilan seperti baru. Cocok untuk sneakers, boots, loafers, hingga sepatu kanvas.",
    menu:"Cuci Express (1 jam jadi), Cuci Deep Clean (1 hari), Repaint Sepatu (warna sesuai request), Unyellowing (cerahkan sol kuning), Waterproofing Spray." },
  { id:17, name:"Toko Alat Tulis Bu Sari",         kategori:"Barang",     location:"Zona E – Stand 02", price:"Rp 2.000",  contact:"0813-8899-0011", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh17",
    desc:"Jual lengkap berbagai alat tulis, buku, dan perlengkapan kuliah dengan harga lebih terjangkau dibanding koperasi kampus. Stok selalu update mengikuti kebutuhan mahasiswa semester ini.",
    menu:"Pulpen & Pensil (berbagai merek), Buku Tulis (40/80 lembar), Buku Gambar, Map & Clear Holder, Stabilo & Highlighter, Post-it, Penggaris, Penghapus, Tip-ex." },
  { id:18, name:"Preloved Fashion Kak Tiara",      kategori:"Barang",     location:"Zona E – Stand 05", price:"Rp 15.000", contact:"0857-0011-2233", preorderType:"website",  preorderUrl:"https://shopee.co.id/preloved.tiara",
    desc:"Koleksi pakaian dan aksesoris preloved berkualitas dengan kondisi terawat baik. Semua item sudah dicuci dan dikurasi sebelum dijual. Harga sangat ramah di kantong mahasiswa — fashion kece tanpa harus mahal!",
    menu:"Kaos (branded/polos), Kemeja (casual/formal), Celana Panjang & Pendek, Jaket & Sweater, Dress, Aksesoris (tas, topi, ikat pinggang). Update koleksi setiap minggu." },
  { id:19, name:"Tanaman Hias Pak Darmawan",       kategori:"Barang",     location:"Zona E – Stand 09", price:"Rp 10.000", contact:"0812-3344-5567", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh19",
    desc:"Jual aneka tanaman hias mini yang cocok untuk dekorasi meja belajar atau kamar kos. Semua tanaman dirawat langsung oleh penjual dan dijual bersama pot unik yang estetik. Tersedia juga pupuk dan media tanam.",
    menu:"Kaktus Mini (berbagai bentuk), Succulent (rosette/trailing), Monstera Mini, Pothos, Sirih Gading, Pot Keramik, Pot Semen, Media Tanam, Pupuk Organik Cair." },
  { id:20, name:"Aksesoris Handmade Nisa",         kategori:"Barang",     location:"Zona E – Stand 12", price:"Rp 20.000", contact:"0856-5566-7788", preorderType:"gform",   preorderUrl:"https://forms.gle/contoh20",
    desc:"Aksesoris buatan tangan dengan material berkualitas tinggi. Bisa custom nama, warna, dan desain sesuai keinginan kamu. Cocok untuk hadiah ulang tahun, wisuda, atau dipakai sendiri sehari-hari.",
    menu:"Gelang Custom Nama, Gelang Batu Alam, Kalung Nama/Inisial, Cincin Adjustable, Anting Studs & Hook, Set Couple (gelang/kalung pasangan). Gratis gift wrapping untuk pembelian ≥ Rp 50.000." },
];

const KATEGORI_LIST = ["Semua", "Makanan", "Minuman", "Kue & Snack", "Jasa", "Barang"];

/* ================================================================
   MAPS MODAL — Realistic venue floor plan
================================================================ */
// Layout: 5 zona dalam bentuk grid venue nyata
// Zona A (kiri atas) = Makanan berat
// Zona B (tengah) = Minuman
// Zona C (kanan atas) = Snack
// Zona D (kiri bawah) = Jasa
// Zona E (kanan bawah) = Barang

const MAP_ZONES = [
  {
    id: "A", label: "Zona A — Makanan",
    color: "#fee2e2", border: "#fca5a5", textColor: "#991b1b",
    gridArea: "1 / 1 / 2 / 2",
    stands: STANDS_DATA.filter(s => s.location.startsWith("Zona A")),
  },
  {
    id: "B", label: "Zona B — Minuman",
    color: "#dbeafe", border: "#93c5fd", textColor: "#1e40af",
    gridArea: "1 / 2 / 2 / 3",
    stands: STANDS_DATA.filter(s => s.location.startsWith("Zona B")),
  },
  {
    id: "C", label: "Zona C — Kue & Snack",
    color: "#d1fae5", border: "#6ee7b7", textColor: "#065f46",
    gridArea: "1 / 3 / 2 / 4",
    stands: STANDS_DATA.filter(s => s.location.startsWith("Zona C")),
  },
  {
    id: "D", label: "Zona D — Jasa",
    color: "#fef9c3", border: "#fde047", textColor: "#713f12",
    gridArea: "2 / 1 / 3 / 2",
    stands: STANDS_DATA.filter(s => s.location.startsWith("Zona D")),
  },
  {
    id: "E", label: "Zona E — Barang",
    color: "#ede9fe", border: "#c4b5fd", textColor: "#4c1d95",
    gridArea: "2 / 2 / 3 / 4",
    stands: STANDS_DATA.filter(s => s.location.startsWith("Zona E")),
  },
];

function MapsModal({ onClose, onStandClick }) {
  const [hoveredStand, setHoveredStand] = useState(null);

  return createPortal(
    <div className="mdu-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mdu-maps-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="mdu-maps-header">
          <div>
            <h3 className="mdu-maps-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:"middle", marginRight:6}}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Denah Stand Market Day
            </h3>
            <p className="mdu-maps-sub">Gedung Serba Guna Telkom University · Lantai 1</p>
          </div>
          <button className="mdu-maps-close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Compass + scale bar */}
        <div className="mdu-maps-meta">
          <div className="mdu-compass">
            <div className="mdu-compass-n">U</div>
            <svg width="32" height="32" viewBox="0 0 32 32">
              <polygon points="16,2 20,16 16,13 12,16" fill="#d90000"/>
              <polygon points="16,30 20,16 16,19 12,16" fill="#aaa"/>
            </svg>
          </div>
          <div className="mdu-maps-scale">
            <div className="mdu-scale-bar"/>
            <span>≈ 10 meter</span>
          </div>
          <div className="mdu-maps-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Klik stand untuk melihat detail
          </div>
        </div>

        {/* Floor plan */}
        <div className="mdu-floorplan-wrap">

          {/* Outer building frame */}
          <div className="mdu-building">

            {/* Entrance label */}
            <div className="mdu-entrance">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              PINTU MASUK UTAMA
            </div>

            {/* Main aisle labels */}
            <div className="mdu-aisle mdu-aisle-h" style={{top:"47%"}}>
              ← LORONG UTAMA →
            </div>

            {/* Zone grid */}
            <div className="mdu-zone-grid">
              {MAP_ZONES.map(zone => (
                <div
                  key={zone.id}
                  className="mdu-zone-cell"
                  style={{ gridArea: zone.gridArea, background: zone.color, borderColor: zone.border }}
                >
                  {/* Zone header */}
                  <div className="mdu-zone-header" style={{ color: zone.textColor, borderBottomColor: zone.border }}>
                    <span className="mdu-zone-id" style={{ background: zone.textColor }}>{zone.id}</span>
                    <span className="mdu-zone-name">{zone.label.split("—")[1].trim()}</span>
                  </div>

                  {/* Stand rows */}
                  <div className="mdu-stand-row-wrap">
                    {zone.stands.map(stand => {
                      const standNum = stand.location.split("Stand")[1]?.trim() || "-";
                      return (
                        <div
                          key={stand.id}
                          className={`mdu-stand-box ${hoveredStand?.id === stand.id ? "hovered" : ""}`}
                          style={{ borderColor: zone.border }}
                          onMouseEnter={() => setHoveredStand(stand)}
                          onMouseLeave={() => setHoveredStand(null)}
                          onClick={() => { onStandClick(stand); onClose(); }}
                          title={stand.name}
                        >
                          <div className="mdu-stand-box-num" style={{ background: zone.textColor }}>
                            {standNum}
                          </div>
                          <div className="mdu-stand-box-label">{stand.name.split(" ").slice(0,3).join(" ")}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Facilities */}
            <div className="mdu-facilities">
              <div className="mdu-facility-item">
                <span>🚻</span> Toilet
              </div>
              <div className="mdu-facility-item">
                <span>🅿️</span> Parkir
              </div>
              <div className="mdu-facility-item">
                <span>📋</span> Panitia
              </div>
              <div className="mdu-facility-item">
                <span>🏧</span> ATM
              </div>
            </div>

          </div>
        </div>

        {/* Hovered stand tooltip */}
        {hoveredStand && (
          <div className="mdu-map-tooltip">
            <strong>{hoveredStand.name}</strong>
            <span>{hoveredStand.location} · {hoveredStand.price}</span>
          </div>
        )}

        <div className="mdu-maps-footer">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Denah bersifat ilustratif. Posisi stand dapat berubah sewaktu-waktu oleh panitia.
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ================================================================
   LOGOUT MODAL
================================================================ */
function LogoutModal({ onClose, onConfirm }) {
  return createPortal(
    <div className="mdu-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mdu-logout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mdu-logout-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="#d90000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </div>
        <h3 className="mdu-logout-title">Keluar dari Akun?</h3>
        <p className="mdu-logout-sub">Kamu akan keluar dari akun <strong>Gisela Sesaria</strong>. Pastikan semua aktivitasmu sudah selesai.</p>
        <div className="mdu-logout-btns">
          <button className="mdu-logout-cancel" onClick={onClose}>Batal</button>
          <button className="mdu-logout-confirm" onClick={onConfirm}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Ya, Keluar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ================================================================
   MAIN COMPONENT
================================================================ */
export default function MarketDayUser() {
  const [activeMenu, setActiveMenu]             = useState("market-day");
  const [searchQuery, setSearchQuery]           = useState("");
  const [selectedKategori, setSelectedKategori] = useState("Semua");
  const [dropdownOpen, setDropdownOpen]         = useState(false);

  const [detailStand, setDetailStand]     = useState(null);
  const [preorderStand, setPreorderStand] = useState(null);
  const [mapsOpen, setMapsOpen]           = useState(false);
  const [logoutOpen, setLogoutOpen]       = useState(false);

  const filteredStands = STANDS_DATA.filter((s) => {
    const matchKat = selectedKategori === "Semua" || s.kategori === selectedKategori;
    const matchQ   = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchKat && matchQ;
  });

  const openDetail    = (s) => setDetailStand(s);
  const closeDetail   = () => setDetailStand(null);
  const openPreorder  = (s) => { setDetailStand(null); setPreorderStand(s); };
  const closePreorder = () => setPreorderStand(null);
  const goToPreorder  = (url) => { window.open(url, "_blank", "noopener,noreferrer"); closePreorder(); };
  const handleLogout  = () => { setLogoutOpen(false); alert("Logout berhasil!"); };

  return (
    <div className="mdu-layout">

      {/* SIDEBAR */}
      <aside className="mdu-sidebar">
        <div className="mdu-logo"><img src={mituLogo} alt="Mitu Logo" /></div>
        <div className="mdu-user-info">
          <div className="mdu-avatar"><img src={avatarIcon} alt="Avatar" /></div>
          <p className="mdu-user-name">Gisela Sesaria Kusthika Putri</p>
          <p className="mdu-user-id">103012300331</p>
        </div>
        <nav className="mdu-nav">
          <p className="mdu-nav-label">Menu</p>
          <ul>
            <li className={activeMenu==="beranda"?"active":""} onClick={()=>setActiveMenu("beranda")}>
              <img src={homeIcon} alt="Home"/><span>Beranda</span>
            </li>
            <li className={activeMenu==="market-day"?"active":""} onClick={()=>setActiveMenu("market-day")}>
              <img src={shopBwIcon} alt="Market Day"/><span>Market Day</span>
            </li>
            <li className={activeMenu==="jadwal"?"active":""} onClick={()=>setActiveMenu("jadwal")}>
              <img src={kalenderIcon} alt="Jadwal"/><span>Jadwal</span>
            </li>
            <li className={activeMenu==="profil"?"active":""} onClick={()=>setActiveMenu("profil")}>
              <img src={profilIcon} alt="Profil"/><span>Profil</span>
            </li>
          </ul>
        </nav>
        <button className="mdu-logout-btn" onClick={()=>setLogoutOpen(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Logout</span>
        </button>
      </aside>

      {/* MAIN */}
      <main className="mdu-main">
        <div className="mdu-top-area">
          <div className="mdu-topbar">
            <div className="mdu-search-wrapper">
              <img src={searchIcon} alt="Search" className="mdu-search-icon"/>
              <input type="text" placeholder="Cari Stand" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="mdu-search-input"/>
            </div>
            <button className="mdu-maps-btn" onClick={()=>setMapsOpen(true)}>
              <span>Lihat Maps</span><img src={shopLocationIcon} alt="Maps"/>
            </button>
          </div>
          <div className="mdu-stats">
            <div className="mdu-stat-card"><img src={shopIcon} alt="Stand Aktif"/><p className="mdu-stat-number">40</p><p className="mdu-stat-label">Stand Aktif</p></div>
            <div className="mdu-stat-card"><img src={cartIcon} alt="Kategori"/><p className="mdu-stat-number">10</p><p className="mdu-stat-label">Kategori Stand</p></div>
            <div className="mdu-stat-card"><img src={phoneIcon} alt="Pre-Order"/><p className="mdu-stat-number">100%</p><p className="mdu-stat-label">Ready Pre-Order</p></div>
          </div>
        </div>

        <div className="mdu-bottom-area">
          <h2 className="mdu-section-title">Stand Market Day</h2>
          <div className="mdu-filter-bar">
            <span className="mdu-filter-label">Filter by Kategori:</span>
            <div className="mdu-dropdown-wrapper">
              <button className="mdu-dropdown-btn" onClick={()=>setDropdownOpen(!dropdownOpen)}>
                <span>{selectedKategori==="Semua"?"Pilih kategori...":selectedKategori}</span>
                <svg className={`mdu-chevron ${dropdownOpen?"open":""}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              {dropdownOpen && (
                <ul className="mdu-dropdown-menu">
                  {KATEGORI_LIST.map(kat=>(
                    <li key={kat} className={selectedKategori===kat?"selected":""} onClick={()=>{setSelectedKategori(kat);setDropdownOpen(false);}}>
                      {kat}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {filteredStands.length===0 ? (
            <div className="mdu-empty"><p>Tidak ada stand yang ditemukan.</p></div>
          ) : (
            <div className="mdu-grid">
              {filteredStands.map(stand=>(
                <div className="mdu-card" key={stand.id}>
                  <div className="mdu-card-img"/>
                  <div className="mdu-card-body">
                    <h3 className="mdu-card-name">{stand.name}</h3>
                    <span className="mdu-card-badge">{stand.kategori}</span>
                    <p className="mdu-card-desc">{stand.desc}</p>
                    <div className="mdu-card-actions">
                      <button className="mdu-btn-detail" onClick={()=>openDetail(stand)}>Detail</button>
                      <button className="mdu-btn-preorder" onClick={()=>openPreorder(stand)}>Pre-Order</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* DETAIL MODAL */}
      {detailStand && createPortal(
        <div className="mdu-overlay" onClick={(e)=>e.target===e.currentTarget&&closeDetail()}>
          <div className="mdu-modal" onClick={(e)=>e.stopPropagation()}>
            <div className="mdu-modal-hero">
              <button className="mdu-modal-close" onClick={closeDetail}>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
              <span className="mdu-modal-hero-placeholder">Foto Stand</span>
            </div>

            <div className="mdu-modal-body">
              {/* Header */}
              <div className="mdu-modal-header-row">
                <h3 className="mdu-modal-name">{detailStand.name}</h3>
                <span className="mdu-modal-badge">{detailStand.kategori}</span>
              </div>

              {/* Deskripsi */}
              <p className="mdu-modal-desc">{detailStand.desc}</p>

              {/* Info grid: lokasi, harga, contact */}
              <div className="mdu-info-grid">
                <div className="mdu-info-row">
                  <div className="mdu-info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d90000" strokeWidth="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><circle cx="12" cy="11" r="3"/></svg>
                  </div>
                  <div>
                    <p className="mdu-info-label">Lokasi Stand</p>
                    <p className="mdu-info-value">{detailStand.location}</p>
                  </div>
                </div>
                <div className="mdu-info-row">
                  <div className="mdu-info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d90000" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                  </div>
                  <div>
                    <p className="mdu-info-label">Harga Mulai</p>
                    <p className="mdu-info-value">{detailStand.price}</p>
                  </div>
                </div>
                <div className="mdu-info-row" style={{gridColumn:"1/-1"}}>
                  <div className="mdu-info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d90000" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .82h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91A16 16 0 0015.1 17.9l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                  </div>
                  <div>
                    <p className="mdu-info-label">Contact Person</p>
                    <p className="mdu-info-value">{detailStand.contact}</p>
                  </div>
                </div>
              </div>

              {/* Menu sebagai teks */}
              <div className="mdu-modal-divider"/>
              <div className="mdu-modal-section-title">Menu / Produk Tersedia</div>
              <p className="mdu-modal-menu-text">{detailStand.menu}</p>

              {/* Actions */}
              <div className="mdu-modal-actions">
                <button className="mdu-modal-btn-back" onClick={closeDetail}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
                  Kembali
                </button>
                <button className="mdu-modal-btn-preorder" onClick={()=>openPreorder(detailStand)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                  Pre-Order Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* PRE-ORDER REDIRECT MODAL */}
      {preorderStand && createPortal(
        <div className="mdu-overlay" onClick={(e)=>e.target===e.currentTarget&&closePreorder()}>
          <div className="mdu-redirect-modal" onClick={(e)=>e.stopPropagation()}>
            <div className="mdu-redirect-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="#d90000" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </div>
            <h3 className="mdu-redirect-title">Pre-Order via Link Penjual</h3>
            <p className="mdu-redirect-sub">
              Pre-order di <strong>"{preorderStand.name}"</strong> dilakukan melalui{" "}
              {preorderStand.preorderType==="gform"?"Google Form":"website"} penjual.
              Kamu akan diarahkan keluar dari platform MITU.
            </p>
            <div className="mdu-redirect-destination">
              <div className="mdu-dest-icon">{preorderStand.preorderType==="gform"?"📋":"🌐"}</div>
              <div>
                <p className="mdu-dest-label">{preorderStand.preorderType==="gform"?"Google Form Penjual":"Website Penjual"}</p>
                <p className="mdu-dest-url">{preorderStand.preorderUrl}</p>
              </div>
            </div>
            <div className="mdu-redirect-btns">
              <button className="mdu-redirect-cancel" onClick={closePreorder}>Batal</button>
              <button className="mdu-redirect-go" onClick={()=>goToPreorder(preorderStand.preorderUrl)}>
                Buka Link
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MAPS */}
      {mapsOpen && <MapsModal onClose={()=>setMapsOpen(false)} onStandClick={openDetail}/>}

      {/* LOGOUT */}
      {logoutOpen && <LogoutModal onClose={()=>setLogoutOpen(false)} onConfirm={handleLogout}/>}
    </div>
  );
}