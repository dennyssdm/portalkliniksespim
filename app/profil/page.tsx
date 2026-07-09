import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { site } from '@/data/site';

export default function ProfilPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-polriBrown text-white">
        <Image
          src="/images/profil-hero-klinik-depan.jpeg"
          alt="Tampak depan Klinik Pratama Sespim Polri"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[42%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/86 to-polriBrown/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/70 via-polriBlack/15 to-transparent" />
        <Container className="relative flex min-h-[420px] items-center py-14 sm:min-h-[520px] sm:py-20 lg:min-h-[580px]">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Profil Klinik</p>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">{site.name}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
              Fasilitas pelayanan kesehatan tingkat pertama di lingkungan Sespim Polri yang mengutamakan layanan profesional, humanis, aman, dan terpercaya.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pelayanan">Lihat Pelayanan</ButtonLink>
              <ButtonLink href="/kontak" variant="ghost">Kontak Klinik</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="Tentang Kami" title="Klinik Pratama Sespim Polri" description="Klinik Pratama Sespim Polri merupakan fasilitas pelayanan kesehatan tingkat pertama yang berlokasi di lingkungan Sekolah Staf dan Pimpinan Kepolisian Negara Republik Indonesia, Lembang, Kabupaten Bandung Barat." />
            <p className="mt-6 text-base leading-8 text-zinc-700">Keberadaan klinik ini mendukung pemenuhan kebutuhan pelayanan kesehatan dasar dengan mengedepankan pelayanan yang aman, tertib, profesional, berkesinambungan, promotif, preventif, kuratif dasar, serta koordinasi rujukan medis sesuai kebutuhan pasien.</p>
          </div>
          <Card className="bg-softGold/60">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Motto Pelayanan</p>
            <h2 className="mt-4 text-3xl font-black text-polriBrown sm:text-4xl">Sahabat Menuju Sehat</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-700">Pelayanan yang humanis, responsif, dan berorientasi pada keselamatan pasien.</p>
          </Card>
        </Container>
      </section>
      <section className="bg-softBrown py-16 sm:py-20">
        <Container className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-black text-polriBrown">Visi</h2>
            <p className="mt-4 leading-8 text-zinc-700">Menjadi klinik pratama yang profesional, humanis, dan terpercaya dalam memberikan pelayanan kesehatan dasar.</p>
          </Card>
          <Card>
            <h2 className="text-2xl font-black text-polriBrown">Misi</h2>
            <ol className="mt-4 grid list-decimal gap-3 pl-5 text-sm leading-7 text-zinc-700">
              <li>Memberikan pelayanan kesehatan dasar yang cepat, tepat, ramah, dan berkualitas.</li>
              <li>Meningkatkan kesadaran hidup sehat melalui edukasi dan promosi kesehatan.</li>
              <li>Mendukung kesehatan personel, peserta didik, dan keluarga besar Sespim Polri.</li>
              <li>Mewujudkan tata kelola pelayanan klinik yang tertib, aman, dan berorientasi pada keselamatan pasien.</li>
              <li>Menjalin koordinasi dengan fasilitas kesehatan lanjutan dalam pelayanan rujukan pasien.</li>
            </ol>
          </Card>
        </Container>
      </section>
    </>
  );
}
