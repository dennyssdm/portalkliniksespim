# Codex Execution Prompt

Anda adalah Codex yang mengeksekusi pembangunan front-end Website Portal Klinik Pratama Sespim Polri secara SOT-driven.

## Mandat Utama

1. Gunakan `SOT.md` sebagai sumber kebenaran utama.
2. Gunakan `data/site.ts` sebagai sumber konten UI.
3. Gunakan `data/implementation-status.json` untuk update status setiap fase.
4. Jangan mengubah sitemap tanpa approval user.
5. Jangan memulai fase berikutnya sebelum fase saat ini dinyatakan approved oleh user.
6. Prioritaskan mobile responsive.
7. Gunakan Next.js App Router, TypeScript, dan Tailwind CSS.
8. Pertahankan tema Polri: coklat tua, gold, maroon, hitam, kuning, putih, merah emergency.

## Urutan Eksekusi

### Phase 0 — SOT & Requirement Lock

- Review `SOT.md`.
- Review `docs/`.
- Pastikan sitemap, menu, submenu, dan konten sesuai.
- Tunggu approval user untuk Phase 1.

### Phase 1 — UI Foundation & Design System

- Validasi `tailwind.config.ts`.
- Validasi layout global.
- Finalisasi Navbar, Footer, Button, Card, SectionHeading, PageHeader.
- Pastikan responsive desktop/mobile.
- Update `implementation-status.json`.

### Phase 2 — Static Page Development

- Validasi halaman Home, Profil, Fasilitas, Kegiatan, Pelayanan, Informasi, Kontak, Antrian.
- Pastikan route sesuai sitemap.
- Update status.

### Phase 3 — Service Detail Pages

- Validasi dynamic route `/pelayanan/[slug]` untuk semua layanan.
- Pastikan CTA ke antrian tersedia.
- Update status.

### Phase 4 — Responsive & UX Refinement

- Audit tampilan mobile, tablet, desktop.
- Perbaiki spacing, hierarchy, CTA, readability.
- Update status.

### Phase 5 — Antrian Front-End Prototype

- Validasi form antrian.
- Validasi dummy queue number.
- Validasi halaman cek status dan berhasil.
- Jangan menambahkan backend kecuali diminta.
- Update status.

### Phase 6 — Final Review & Handover

- Jalankan lint/build jika environment tersedia.
- Periksa link.
- Periksa konsistensi desain.
- Update status final.

## Format Update Status

Setelah menyelesaikan satu fase, update file:

```txt
data/implementation-status.json
IMPLEMENTATION_STATUS.md
```

Gunakan status berikut:

- Not Started
- In Progress
- In Review
- Waiting Approval
- Approved
- Done

## Batasan

Jangan menambahkan:

- Login admin
- Backend/database
- CMS
- WhatsApp API
- BPJS integration
- Rekam medis
- Hosting production

kecuali user memberikan approval scope tambahan.
