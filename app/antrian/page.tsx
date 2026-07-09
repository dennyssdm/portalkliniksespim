import { PageHero } from '@/components/sections/page-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';

const activeQueues = [
  { poli: 'Poli Umum', prefix: 'A', active: 'A-012', next: 'A-013', waiting: 5, estTime: '09:00 - 10:00', status: 'Sedang Dilayani' },
  { poli: 'Poli Gigi', prefix: 'B', active: 'B-005', next: 'B-006', waiting: 2, estTime: '09:30 - 10:00', status: 'Menunggu Giliran' },
  { poli: 'Poli KIA', prefix: 'C', active: 'C-003', next: 'C-004', waiting: 1, estTime: '10:00 - 10:30', status: 'Sedang Dilayani' },
  { poli: 'Poli Dinas', prefix: 'D', active: 'D-008', next: 'D-009', waiting: 4, estTime: '09:15 - 09:45', status: 'Menunggu Giliran' },
  { poli: 'UGD', prefix: 'UGD', active: 'UGD-001', next: '-', waiting: 0, estTime: 'Prioritas Utama', status: 'Tanggap Darurat' },
];

export default function AntrianPage() {
  return (
    <>
      <PageHero
        eyebrow="Antrian Online"
        title="Pendaftaran Awal Kunjungan Klinik"
        description="Gunakan fitur antrian untuk mengisi data kunjungan, memilih layanan, dan mendapatkan nomor antrian prototype sebelum datang ke klinik."
        imageSrc="/images/kunjungan_klinik_hero.png"
        imageAlt="Konsultasi dokter ramah pada kunjungan Klinik Pratama Sespim Polri"
        imagePosition="center"
      />
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <Card className="bg-softGold/60 h-fit">
            <h2 className="text-2xl font-black text-polriBrown">Mulai Antrian</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-700">Prototype front-end menghasilkan nomor antrian dummy. Integrasi database dilakukan pada fase backend.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
              <ButtonLink href="/antrian/cek-status" variant="secondary">Cek Status</ButtonLink>
            </div>
          </Card>
          <Card className="border border-polriGold/20 shadow-soft">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
              <h2 className="text-2xl font-black text-polriBrown">Status Nomor Urut Antrian</h2>
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-500 italic">Data diperbarui secara realtime (Simulasi Prototype)</p>
            <div className="mt-6 divide-y divide-zinc-100">
              {activeQueues.map((q) => (
                <div key={q.poli} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-black text-zinc-900">{q.poli}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-bold ${
                        q.status === 'Tanggap Darurat' 
                          ? 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20' 
                          : q.status === 'Sedang Dilayani' 
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20' 
                          : 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20'
                      }`}>
                        {q.status}
                      </span>
                      <span className="text-xs text-zinc-500">{q.waiting} antrian menunggu</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:text-right">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">Nomor Aktif</p>
                      <p className="text-xl font-black text-polriGold">{q.active}</p>
                    </div>
                    <div className="border-l border-zinc-200 pl-4">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">Estimasi Pelayanan</p>
                      <p className="text-xs font-bold text-polriBrown">{q.estTime}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
