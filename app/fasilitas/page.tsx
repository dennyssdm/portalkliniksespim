import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { facilities } from '@/data/site';

export default function FasilitasPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-polriBrown text-white">
        <Image
          src="/images/fasilitas-hero-ruang-tunggu.jpeg"
          alt="Ruang tunggu dan fasilitas pelayanan Klinik Pratama Sespim Polri"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/88 to-polriBrown/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/70 via-polriBlack/10 to-transparent" />
        <Container className="relative flex min-h-[420px] items-center py-14 sm:min-h-[520px] sm:py-20 lg:min-h-[560px]">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Fasilitas Klinik</p>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">Sarana Pendukung Pelayanan Kesehatan Dasar</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
              Ruang pelayanan, area tunggu, dan sarana klinik disiapkan untuk menunjang kenyamanan, keamanan, dan ketertiban alur pasien.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
              <ButtonLink href="/kontak" variant="ghost">Kontak Klinik</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <Card key={facility.title} className="min-h-44">
                <p className="text-sm font-black text-polriGold">{String(index + 1).padStart(2, '0')}</p>
                <h2 className="mt-4 text-xl font-black text-polriBrown">{facility.title}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-700">{facility.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
