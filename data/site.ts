export const site = {
  name: 'Klinik Pratama Sespim Polri',
  tagline: 'Sahabat Menuju Sehat',
  address: 'Jalan Maribaya No.53, Kayuambon, Lembang, Kabupaten Bandung Barat, Jawa Barat 40391',
  phone: 'Belum tersedia',
  email: 'Belum tersedia',
  operationalHours: 'UGD 24 Jam; pelayanan poli mengikuti jadwal klinik',
  copyright: '2026 © Klinik Pratama Sespim Polri. Seluruh hak cipta dilindungi.',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Profil', href: '/profil' },
  { label: 'Fasilitas', href: '/fasilitas' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Pelayanan', href: '/pelayanan' },
  { label: 'Informasi', href: '/informasi' },
  { label: 'Kontak', href: '/kontak' },
  { label: 'Antrian', href: '/antrian' },
];

export const services = [
  {
    title: 'Poli Umum',
    slug: 'poli-umum',
    href: '/pelayanan/poli-umum',
    summary: 'Pemeriksaan kesehatan dasar, konsultasi dokter, tindakan medis ringan, dan rujukan sesuai indikasi medis.',
    items: ['Pemeriksaan kondisi kesehatan pasien', 'Konsultasi dokter', 'Pemberian terapi sesuai indikasi medis', 'Tindakan medis dasar', 'Surat keterangan dokter apabila diperlukan', 'Rujukan ke fasilitas kesehatan lanjutan'],
  },
  {
    title: 'Poli Gigi',
    slug: 'poli-gigi',
    href: '/pelayanan/poli-gigi',
    summary: 'Pelayanan kesehatan gigi dan mulut untuk menjaga kesehatan rongga mulut serta menangani keluhan dasar.',
    items: ['Pemeriksaan gigi dan mulut', 'Konsultasi kesehatan gigi', 'Penanganan keluhan gigi ringan', 'Edukasi perawatan gigi dan mulut', 'Rujukan bila diperlukan'],
  },
  {
    title: 'Poli KIA',
    slug: 'poli-kia',
    href: '/pelayanan/poli-kia',
    summary: 'Pelayanan kesehatan dasar bagi ibu dan anak, edukasi keluarga, dan pemantauan tumbuh kembang anak.',
    items: ['Pemeriksaan kesehatan ibu', 'Pemeriksaan kesehatan anak', 'Edukasi kesehatan ibu dan anak', 'Pemantauan tumbuh kembang anak', 'Konsultasi kesehatan keluarga'],
  },
  {
    title: 'Poli Dinas',
    slug: 'poli-dinas',
    href: '/pelayanan/poli-dinas',
    summary: 'Layanan kesehatan untuk personel, peserta didik, dan unsur kedinasan di lingkungan Sespim Polri.',
    items: ['Pemeriksaan kesehatan personel', 'Pemeriksaan kesehatan peserta didik', 'Pemantauan kesehatan selama pendidikan dan pelatihan', 'Pemeriksaan tekanan darah dan tanda vital', 'Konsultasi keluhan kesehatan kedinasan', 'Dukungan kesehatan kegiatan Sespim Polri'],
  },
  {
    title: 'Tindakan Medis Dasar',
    slug: 'tindakan-medis-dasar',
    href: '/pelayanan/tindakan-medis-dasar',
    summary: 'Pelayanan tindakan ringan sesuai kewenangan fasilitas kesehatan tingkat pertama.',
    items: ['Perawatan luka ringan', 'Pembersihan luka', 'Tindakan medis sederhana', 'Observasi kondisi pasien', 'Penanganan awal cedera ringan', 'Rujukan medis apabila diperlukan'],
  },
  {
    title: 'UGD',
    slug: 'ugd',
    href: '/pelayanan/ugd',
    summary: 'Pelayanan awal bagi pasien yang membutuhkan penanganan segera sesuai kapasitas klinik pratama.',
    items: ['Pemeriksaan awal pasien gawat darurat', 'Pertolongan pertama', 'Penanganan awal kondisi darurat ringan', 'Observasi sementara', 'Stabilisasi pasien sebelum rujukan', 'Koordinasi rujukan ke fasilitas kesehatan lanjutan'],
    urgent: true,
    imageSrc: '/images/ugd_ambulance.png',
    imageAlt: 'Mobil Ambulans Gawat Darurat Klinik Pratama Sespim Polri',
  },
  {
    title: 'Farmasi',
    slug: 'farmasi',
    href: '/pelayanan/farmasi',
    summary: 'Penyediaan obat sesuai resep dokter dan edukasi penggunaan obat untuk pasien.',
    items: ['Pelayanan obat sesuai resep dokter', 'Informasi aturan minum obat', 'Edukasi dosis dan efek samping', 'Pengelolaan obat sesuai standar'],
  },
  {
    title: 'Rujukan',
    slug: 'rujukan',
    href: '/pelayanan/rujukan',
    summary: 'Arahan rujukan ke fasilitas kesehatan lanjutan sesuai kondisi medis pasien.',
    items: ['Pemeriksaan awal pasien', 'Penilaian kebutuhan rujukan', 'Penerbitan surat rujukan bila diperlukan', 'Edukasi tindak lanjut pelayanan kesehatan'],
  },
];

export const facilities = [
  {
    title: 'Ruang pendaftaran',
    description: 'Area awal pelayanan untuk registrasi pasien, verifikasi data, dan pengaturan alur kunjungan sebelum pemeriksaan.',
  },
  {
    title: 'Ruang tunggu pasien',
    description: 'Area tunggu yang disiapkan agar pasien dapat menunggu panggilan pelayanan dengan tertib dan nyaman.',
  },
  {
    title: 'Ruang pemeriksaan dokter',
    description: 'Ruang konsultasi dan pemeriksaan dasar untuk menilai kondisi kesehatan pasien serta menentukan tindak lanjut pelayanan.',
  },
  {
    title: 'Ruang tindakan medis dasar',
    description: 'Ruang untuk tindakan ringan sesuai kewenangan klinik pratama, seperti perawatan luka dan tindakan medis sederhana.',
  },
  {
    title: 'Ruang observasi',
    description: 'Area pemantauan sementara bagi pasien yang membutuhkan observasi kondisi sebelum pulang atau dirujuk.',
  },
  {
    title: 'Ruang farmasi',
    description: 'Area pelayanan obat sesuai resep dokter, termasuk informasi aturan pakai dan edukasi penggunaan obat.',
  },
  {
    title: 'Unit Gawat Darurat / pelayanan gawat darurat',
    description: 'Unit pelayanan awal untuk kondisi darurat sesuai kapasitas klinik, termasuk pertolongan pertama dan koordinasi rujukan.',
  },
  {
    title: 'Sarana administrasi',
    description: 'Fasilitas pendukung pencatatan, verifikasi, dan pengelolaan kebutuhan administrasi pelayanan pasien.',
  },
  {
    title: 'Sarana kebersihan dan keselamatan pasien',
    description: 'Sarana pendukung untuk menjaga lingkungan pelayanan tetap bersih, aman, tertib, dan berorientasi pada keselamatan pasien.',
  },
  {
    title: 'Galeri foto fasilitas',
    description: 'Ruang dokumentasi visual untuk menampilkan kondisi aktual fasilitas klinik dan suasana pelayanan.',
  },
];

export const activities = [
  {
    title: 'Pemeriksaan Kesehatan Personel',
    slug: 'pemeriksaan-kesehatan-personel',
    summary: 'Kegiatan pemantauan kesehatan personel untuk mendukung kesiapan tugas dan kegiatan kedinasan.',
  },
  {
    title: 'Pemeriksaan Kesehatan Peserta Didik',
    slug: 'pemeriksaan-kesehatan-peserta-didik',
    summary: 'Pemeriksaan kesehatan berkala bagi peserta didik di lingkungan Sespim Polri.',
  },
  {
    title: 'Penyuluhan dan Edukasi Kesehatan',
    slug: 'penyuluhan-edukasi-kesehatan',
    summary: 'Kegiatan edukasi pola hidup bersih dan sehat untuk meningkatkan kesadaran kesehatan.',
  },
  {
    title: 'Dukungan Kesehatan Kegiatan Sespim Polri',
    slug: 'dukungan-kesehatan-sespim-polri',
    summary: 'Dukungan kesehatan pada kegiatan pendidikan, pelatihan, dan kedinasan Sespim Polri.',
  },
];

export const informationItems = [
  {
    title: 'Jadwal Pelayanan',
    slug: 'jadwal-pelayanan',
    summary: 'Informasi hari dan jam pelayanan Klinik Pratama Sespim Polri.',
  },
  {
    title: 'Alur Pelayanan Pasien',
    slug: 'alur-pelayanan',
    summary: 'Panduan alur mulai dari pendaftaran, verifikasi, pemeriksaan, hingga selesai pelayanan.',
  },
  {
    title: 'Edukasi Kesehatan',
    slug: 'edukasi-kesehatan',
    summary: 'Artikel edukasi penyakit umum, pencegahan, dan pola hidup sehat.',
  },
  {
    title: 'Pengumuman Klinik',
    slug: 'pengumuman',
    summary: 'Pengumuman operasional dan informasi penting untuk pasien.',
  },
];

export const patientFlow = [
  'Pasien melakukan pendaftaran.',
  'Petugas melakukan verifikasi data.',
  'Pasien menunggu panggilan antrian.',
  'Pasien mendapatkan pemeriksaan awal.',
  'Pasien mendapatkan pelayanan dokter atau tindakan medis dasar.',
  'Pasien menerima edukasi, obat, surat keterangan, atau rujukan bila diperlukan.',
  'Pelayanan selesai.',
];

export const queueFields = [
  'Nama lengkap',
  'Nomor identitas',
  'Nomor handphone',
  'Jenis kelamin',
  'Tanggal lahir',
  'Jenis pasien',
  'Jenis pelayanan',
  'Keluhan singkat',
  'Tanggal kunjungan',
  'Jam kunjungan',
  'Catatan tambahan',
];
