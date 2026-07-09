import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { PageHero } from '@/components/sections/page-hero';
import { services } from '@/data/site';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

interface Service {
  title: string;
  slug: string;
  href: string;
  summary: string;
  items: string[];
  urgent?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((item) => item.slug === params.slug) as Service | undefined;
  if (!service) notFound();

  return (
    <>
      {service.imageSrc ? (
        <PageHero
          eyebrow="Pelayanan Klinik"
          title={service.title}
          description={service.summary}
          imageSrc={service.imageSrc}
          imageAlt={service.imageAlt ?? service.title}
          imagePosition="center"
        />
      ) : (
        <PageHeader title={service.title} description={service.summary} />
      )}
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.4fr]">
          <Card>
            <h2 className="text-2xl font-black text-polriBrown">Rincian Layanan</h2>
            <ul className="mt-6 grid gap-4">
              {service.items.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-softBrown px-4 py-4 text-sm font-semibold text-zinc-800"><span className="text-polriGold">●</span>{item}</li>
              ))}
            </ul>
          </Card>
          <Card className="h-fit bg-softGold/60">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Aksi Cepat</p>
            <h3 className="mt-4 text-2xl font-black text-polriBrown">Butuh layanan ini?</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-700">Gunakan fitur antrian online untuk pendaftaran awal.</p>
            <div className="mt-6 grid gap-3">
              <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
              <ButtonLink href="/kontak" variant="secondary">Kontak Klinik</ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
