import { notFound } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { informationItems, patientFlow, site } from '@/data/site';

export function generateStaticParams() {
  return informationItems.map((item) => ({ slug: item.slug }));
}

export default function InformasiDetailPage({ params }: { params: { slug: string } }) {
  const item = informationItems.find((info) => info.slug === params.slug);
  if (!item) notFound();

  return (
    <>
      <PageHeader title={item.title} description={item.summary} />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Card>
            {params.slug === 'alur-pelayanan' ? (
              <ol className="grid list-decimal gap-4 pl-5 leading-8 text-zinc-700">
                {patientFlow.map((flow) => <li key={flow}>{flow}</li>)}
              </ol>
            ) : params.slug === 'jadwal-pelayanan' ? (
              <p className="leading-8 text-zinc-700">Jam operasional: <strong>{site.operationalHours}</strong>. Data ini dapat diganti setelah jadwal resmi klinik ditetapkan.</p>
            ) : (
              <p className="leading-8 text-zinc-700">Konten {item.title.toLowerCase()} dapat diisi dengan artikel, pengumuman, panduan pasien, atau informasi operasional klinik sesuai kebutuhan.</p>
            )}
          </Card>
        </Container>
      </section>
    </>
  );
}
