import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { LinkedCard } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { activities } from '@/data/site';

export default function KegiatanPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-polriBrown text-white">
        <Image
          src="/images/kegiatan-hero-tim-dokter.jpeg"
          alt="Tim tenaga kesehatan Klinik Pratama Sespim Polri"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_34%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/88 to-polriBrown/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/75 via-polriBlack/10 to-transparent" />
        <Container className="relative flex min-h-[420px] items-center py-14 sm:min-h-[520px] sm:py-20 lg:min-h-[560px]">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Kegiatan Klinik</p>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">Aktivitas Kesehatan Klinik Pratama Sespim Polri</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
              Dokumentasi kegiatan pemeriksaan, edukasi kesehatan, dan dukungan pelayanan untuk personel, peserta didik, serta lingkungan Sespim Polri.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pelayanan">Lihat Pelayanan</ButtonLink>
              <ButtonLink href="/kontak" variant="ghost">Kontak Klinik</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {activities.map((item) => (
              <LinkedCard key={item.slug} href={`/kegiatan/${item.slug}`}>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Kegiatan</p>
                <h2 className="mt-4 text-xl font-black text-polriBrown">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-700">{item.summary}</p>
              </LinkedCard>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
