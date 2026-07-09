import { notFound } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { activities } from '@/data/site';

export function generateStaticParams() {
  return activities.map((item) => ({ slug: item.slug }));
}

export default function KegiatanDetailPage({ params }: { params: { slug: string } }) {
  const activity = activities.find((item) => item.slug === params.slug);
  if (!activity) notFound();

  return (
    <>
      <PageHeader title={activity.title} description={activity.summary} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Card>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Template Detail Kegiatan</p>
            <h2 className="mt-4 text-2xl font-black text-polriBrown">Konten dapat dikelola sebagai artikel kegiatan</h2>
            <p className="mt-4 leading-8 text-zinc-700">Halaman ini disiapkan untuk dokumentasi foto, tanggal kegiatan, deskripsi kegiatan, sasaran kegiatan, dan catatan pelaksanaan. Pada fase backend, data dapat dipindahkan ke CMS.</p>
          </Card>
        </Container>
      </section>
    </>
  );
}
