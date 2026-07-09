import { PageHero } from '@/components/sections/page-hero';
import { LinkedCard } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { informationItems } from '@/data/site';

export default function InformasiPage() {
  return (
    <>
      <PageHero
        eyebrow="Informasi Klinik"
        title="Pengumuman, Jadwal, dan Edukasi Kesehatan"
        description="Temukan informasi pelayanan, alur pasien, pengumuman operasional, dan edukasi kesehatan dasar dari Klinik Pratama Sespim Polri."
        imageSrc="/images/informasi-hero-gedung-klinik.jpeg"
        imageAlt="Gedung Klinik Pratama Sespim Polri dan papan informasi klinik"
        imagePosition="center"
        actions={[
          { href: '/informasi/jadwal-pelayanan', label: 'Jadwal Pelayanan' },
          { href: '/informasi/alur-pelayanan', label: 'Alur Pasien', variant: 'ghost' },
        ]}
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {informationItems.map((item) => (
              <LinkedCard key={item.slug} href={`/informasi/${item.slug}`}>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Informasi</p>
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
