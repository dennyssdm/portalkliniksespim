'use client';

import { useRouter } from 'next/navigation';
import { services } from '@/data/site';
import { formatQueueNumber } from '@/lib/utils';

export function QueueForm() {
  const router = useRouter();

  return (
    <form
      className="grid gap-5 rounded-3xl border border-polriGold/30 bg-white p-6 shadow-soft sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const sequence = (Date.now() % 900) + 100;
        const queueNumber = formatQueueNumber(sequence);
        const params = new URLSearchParams({
          nomor: queueNumber,
          layanan: String(formData.get('service') ?? 'Pelayanan Klinik'),
          tanggal: String(formData.get('visitDate') ?? ''),
          jam: String(formData.get('visitTime') ?? ''),
        });

        router.push(`/antrian/berhasil?${params.toString()}`);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">Nama Lengkap<input name="name" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
        <label className="grid gap-2 text-sm font-bold">Nomor Identitas<input name="identityNumber" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
        <label className="grid gap-2 text-sm font-bold">Nomor Handphone<input name="phone" type="tel" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
        <label className="grid gap-2 text-sm font-bold">Jenis Kelamin<select name="gender" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"><option value="">Pilih</option><option>Laki-laki</option><option>Perempuan</option></select></label>
        <label className="grid gap-2 text-sm font-bold">Tanggal Lahir<input name="birthDate" type="date" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
        <label className="grid gap-2 text-sm font-bold">Jenis Pasien<select name="patientType" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"><option value="">Pilih</option><option>Personel Sespim Polri</option><option>Peserta Didik</option><option>Keluarga Besar Sespim Polri</option><option>Masyarakat Umum</option></select></label>
        <label className="grid gap-2 text-sm font-bold">Jenis Pelayanan<select name="service" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"><option value="">Pilih</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}</select></label>
        <label className="grid gap-2 text-sm font-bold">Tanggal Kunjungan<input name="visitDate" type="date" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
        <label className="grid gap-2 text-sm font-bold">Jam Kunjungan<select name="visitTime" required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"><option value="">Pilih</option><option>08.00 - 09.00</option><option>09.00 - 10.00</option><option>10.00 - 11.00</option><option>13.00 - 14.00</option></select></label>
      </div>
      <label className="grid gap-2 text-sm font-bold">Keluhan Singkat<textarea name="complaint" rows={4} required className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
      <label className="grid gap-2 text-sm font-bold">Catatan Tambahan<textarea name="notes" rows={3} className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none" /></label>
      <p className="text-sm leading-7 text-zinc-600">Nomor antrian yang ditampilkan adalah simulasi front-end. Integrasi database dan status real-time masuk scope backend berikutnya.</p>
      <button type="submit" className="focus-ring min-h-12 rounded-full bg-polriGold px-6 py-4 text-sm font-black text-polriBlack shadow-gold hover:bg-polriYellow">Daftar Antrian</button>
    </form>
  );
}
