import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';
import { site } from '@/data/site';

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-polriBrown text-white">
      <Image
        src="/images/home-hero-klinik-dokter-hijab.jpg"
        alt="Dokter wanita berhijab dengan stetoskop di klinik modern"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_15%] sm:object-[center_15%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/88 to-polriBrown/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/60 via-transparent to-polriBlack/15" />
      <Container className="relative flex min-h-[420px] items-center py-14 sm:min-h-[520px] sm:py-20 lg:min-h-[560px]">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-black uppercase text-polriGold">{site.tagline}</p>
          <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">Website Portal {site.name}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
            Fasilitas pelayanan kesehatan tingkat pertama yang berkomitmen memberikan layanan kesehatan dasar secara profesional, ramah, cepat, aman, dan terpercaya.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
            <ButtonLink href="/pelayanan" variant="ghost">Lihat Pelayanan</ButtonLink>
            <ButtonLink href="/kontak" variant="ghost">Hubungi Kami</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
