# Website Portal Klinik Pratama Sespim Polri — SOT Driven Front-End

Project ini adalah paket **Source of Truth + starter front-end Next.js + Tailwind CSS** untuk Website Portal Klinik Pratama Sespim Polri.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka:

```txt
http://localhost:3000
```

## Perintah Tambahan

```bash
npm run status
npm run lint
npm run build
```

`npm run status` membaca `data/implementation-status.json` dan menampilkan status phase implementasi.

## Struktur Penting

```txt
SOT.md                         # Source of Truth utama
CODEX_EXECUTION_PROMPT.md       # Prompt instruksi untuk Codex
docs/                          # Dokumen analisis dan implementasi
app/                           # Next.js App Router pages
components/                    # Reusable UI components
data/site.ts                   # Konten utama website
data/implementation-status.json # Status implementation board
source/                        # Dokumen profil website asli
```

## Status Saat Ini

- Phase 0 sampai Phase 5: Approved
- Phase 6: In Review / Final Review & Handover
- Approval berikutnya: Phase 6 — Final Review & Handover

## Handover Front-End

- Stack: Next.js App Router, TypeScript, Tailwind CSS.
- Konten UI utama berada di `data/site.ts`.
- Status fase berada di `data/implementation-status.json` dan `IMPLEMENTATION_STATUS.md`.
- Route utama mengikuti `docs/02-sitemap-routes.md`.
- Form antrian masih prototype front-end dengan nomor dummy.
- Nomor telepon dan email masih `Belum tersedia` karena belum ada pada dokumen sumber resmi.
- Peta lokasi masih placeholder untuk fase integrasi.

## Catatan

Paket ini memprioritaskan front-end. Fitur antrian masih prototype dummy dan belum terhubung database/backend.
# portalkliniksespim
