import { EmergencyBanner } from '@/components/sections/emergency-banner';
import { HeroSection } from '@/components/sections/hero-section';
import { ServiceCard } from '@/components/sections/service-card';
import { ButtonLink } from '@/components/ui/button-link';
import { Card, LinkedCard } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { activities, facilities, services, site } from '@/data/site';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EmergencyBanner />

      <section className="bg-softBrown py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Profil Singkat"
            title="Sahabat Menuju Sehat untuk lingkungan Sespim Polri"
            description="Klinik Pratama Sespim Polri hadir sebagai fasilitas pelayanan kesehatan tingkat pertama bagi personel, peserta didik, keluarga besar Sespim Polri, serta masyarakat sesuai kebijakan klinik."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {['Profesional', 'Humanis', 'Responsif'].map((value) => (
              <Card key={value}>
                <p className="text-2xl font-black text-polriBrown">{value}</p>
                <p className="mt-3 text-sm leading-7 text-zinc-700">Pelayanan yang mengutamakan keselamatan pasien, ketertiban alur layanan, dan kenyamanan pengguna.</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Pelayanan" title="Jenis poli dan layanan klinik" description="Daftar layanan utama sesuai struktur sitemap dan kebutuhan portal." />
            <ButtonLink href="/pelayanan" variant="secondary">Semua Pelayanan</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </Container>
      </section>

      <section className="bg-softGold/50 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Fasilitas" title="Fasilitas pendukung pelayanan kesehatan dasar" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {facilities.slice(0, 10).map((facility) => (
              <div key={facility.title} className="rounded-3xl bg-white px-5 py-6 text-sm font-bold text-polriBrown shadow-soft">{facility.title}</div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Kegiatan" title="Aktivitas kesehatan Klinik Pratama Sespim Polri" />
            <ButtonLink href="/kegiatan" variant="secondary">Lihat Kegiatan</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {activities.map((item) => (
              <LinkedCard key={item.slug} href={`/kegiatan/${item.slug}`}>
                <h3 className="font-black text-polriBlack">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-700">{item.summary}</p>
              </LinkedCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-polriBrown py-16 text-white sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-polriGold">Alamat</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{site.name}</h2>
            <p className="mt-4 max-w-2xl text-white/75">{site.address}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href="/kontak">Kontak Klinik</ButtonLink>
            <ButtonLink href="/antrian/daftar" variant="ghost">Daftar Antrian</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
