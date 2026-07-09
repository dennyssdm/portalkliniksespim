import Image from 'next/image';
import { ServiceCard } from '@/components/sections/service-card';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { patientFlow, services } from '@/data/site';

export default function PelayananPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-polriBrown text-white">
        <Image
          src="/images/pelayanan-hero-ruang-poli-umum.png"
          alt="Ruang Poli Umum modern dengan meja konsultasi dan bed pemeriksaan"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] sm:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/86 to-polriBrown/18" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/80 via-polriBlack/18 to-transparent" />
        <div className="absolute inset-y-0 left-0 -z-10 w-full bg-[linear-gradient(105deg,rgba(58,36,21,0.96)_0%,rgba(58,36,21,0.84)_38%,rgba(58,36,21,0.18)_68%,rgba(58,36,21,0)_100%)]" />
        <Container className="relative flex min-h-[470px] items-center py-16 sm:min-h-[560px] sm:py-20 lg:min-h-[620px]">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Pelayanan Klinik</p>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">Layanan kesehatan dasar untuk kunjungan yang lebih tertib</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/84 sm:text-lg">
              Pilih poli, pahami alur pasien, dan mulai pendaftaran awal sebelum datang ke Klinik Pratama Sespim Polri.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-black uppercase tracking-[0.16em] text-white/90">
              <span className="rounded-full border border-polriGold/50 bg-polriBlack/25 px-4 py-2">{services.length} layanan</span>
              <span className="rounded-full border border-polriGold/50 bg-polriBlack/25 px-4 py-2">UGD 24 Jam</span>
              <span className="rounded-full border border-polriGold/50 bg-polriBlack/25 px-4 py-2">Rujukan Medis</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
              <ButtonLink href="/pelayanan/ugd" variant="ghost">Lihat UGD</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Jenis Pelayanan" title="Daftar poli dan layanan" description="Setiap layanan disiapkan untuk mendukung pemeriksaan, konsultasi, tindakan medis dasar, edukasi kesehatan, dan rujukan bila diperlukan." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </Container>
      </section>
      <section className="bg-softBrown py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Alur Pasien" title="Alur pelayanan pasien" />
            <div className="mt-8"><ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink></div>
          </div>
          <div className="grid gap-4">
            {patientFlow.map((step, index) => (
              <Card key={step}>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-polriGold text-sm font-black text-polriBlack">{index + 1}</div>
                  <p className="pt-2 font-semibold text-zinc-800">{step}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
