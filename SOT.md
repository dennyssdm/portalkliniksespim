# Source of Truth — Website Portal Klinik Pratama Sespim Polri

## 1. Identitas Proyek

- Nama proyek: Website Portal Klinik Pratama Sespim Polri
- Tagline: Sahabat Menuju Sehat
- Alamat: Jalan Maribaya No.53, Kayuambon, Lembang, Kabupaten Bandung Barat, Jawa Barat 40391
- Pendekatan: Front-end driven development
- Teknologi: Next.js, Tailwind CSS, TypeScript
- Target output: Website portal mobile responsive dengan nuansa Polri dan layanan kesehatan.

## 2. Tujuan

Website dibangun sebagai portal informasi dan layanan digital Klinik Pratama Sespim Polri. Fokus tahap awal adalah membangun front-end terlebih dahulu agar struktur halaman, UI, UX, komponen, warna, konten, dan alur pengguna dapat disetujui sebelum integrasi backend.

## 3. Tema Visual

Karakter visual harus modern, resmi, profesional, humanis, bersih, dan mudah diakses. Nuansa warna mengacu pada identitas Polri dengan kombinasi:

- Coklat tua
- Gold
- Maroon
- Hitam
- Kuning
- Putih
- Merah untuk emergency/UGD

Token warna utama sudah didefinisikan pada `tailwind.config.ts`.

## 4. Menu Utama

| Menu | URL |
|---|---|
| Home | `/` |
| Profil | `/profil` |
| Fasilitas | `/fasilitas` |
| Kegiatan | `/kegiatan` |
| Pelayanan | `/pelayanan` |
| Informasi | `/informasi` |
| Kontak | `/kontak` |
| Antrian | `/antrian` |

## 5. Submenu Pelayanan

| Submenu | URL |
|---|---|
| Poli Umum | `/pelayanan/poli-umum` |
| Poli Gigi | `/pelayanan/poli-gigi` |
| Poli KIA | `/pelayanan/poli-kia` |
| Poli Dinas | `/pelayanan/poli-dinas` |
| Tindakan Medis Dasar | `/pelayanan/tindakan-medis-dasar` |
| UGD | `/pelayanan/ugd` |
| Farmasi | `/pelayanan/farmasi` |
| Rujukan | `/pelayanan/rujukan` |

## 6. Fase Implementasi

| Phase | Nama | Status Awal | Approval |
|---|---|---|---|
| Phase 0 | SOT & Requirement Lock | In Review | Ya |
| Phase 1 | UI Foundation & Design System | Not Started | Ya |
| Phase 2 | Static Page Development | Not Started | Ya |
| Phase 3 | Service Detail Pages | Not Started | Ya |
| Phase 4 | Responsive & UX Refinement | Not Started | Ya |
| Phase 5 | Antrian Front-End Prototype | Not Started | Ya |
| Phase 6 | Final Review & Handover | Not Started | Ya |

## 7. Definition of Done

Satu fase dianggap selesai jika:

1. Struktur halaman sesuai sitemap.
2. Komponen tampil sesuai desain.
3. Mobile responsive berjalan baik.
4. Warna dan nuansa sesuai tema Polri.
5. Tidak ada broken link pada fase terkait.
6. Konten utama sudah masuk.
7. User memberi approval untuk lanjut ke fase berikutnya.

## 8. Scope Front-End

Termasuk:

- UI halaman
- Layout responsive
- Komponen reusable
- Navigasi desktop/mobile
- Form antrian prototype
- Dummy data
- Struktur route
- Visual theme Polri

Belum termasuk:

- Backend database
- Login admin
- CMS berita/kegiatan
- Real-time queue system
- Integrasi WhatsApp API
- Integrasi BPJS
- Integrasi rekam medis
- Dashboard admin
- Hosting production
