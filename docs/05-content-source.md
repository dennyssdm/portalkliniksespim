# Content Source

Konten utama disimpan pada:

```txt
data/site.ts
```

## Konten yang Tersedia

- Identitas klinik
- Menu utama
- Daftar layanan/poli
- Daftar fasilitas
- Daftar kegiatan
- Daftar informasi
- Alur pelayanan pasien
- Field form antrian

## Catatan Update Konten

Untuk mengganti nomor telepon, email, atau jam operasional, edit objek `site` pada `data/site.ts`.

```ts
export const site = {
  phone: 'Belum tersedia',
  email: 'Belum tersedia',
  operationalHours: 'UGD 24 Jam; pelayanan poli mengikuti jadwal klinik'
}
```

Nomor telepon dan email belum tercantum pada dokumen sumber resmi. Jika data final sudah tersedia, nilai tersebut dapat langsung diganti tanpa mengubah struktur halaman.
