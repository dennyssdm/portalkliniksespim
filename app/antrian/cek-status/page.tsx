import { QueueStatusCheck } from '@/components/sections/queue-status-check';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';

type PageSearchParams = Record<string, string | string[] | undefined>;

function getSearchParam(searchParams: PageSearchParams | undefined, key: string) {
  const value = searchParams?.[key];
  return Array.isArray(value) ? value[0] : value;
}

export default function CekStatusPage({ searchParams }: { searchParams?: PageSearchParams }) {
  return (
    <>
      <PageHeader title="Cek Status Antrian" description="Halaman prototype untuk cek status nomor antrian." />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Card>
            <QueueStatusCheck initialQueueNumber={getSearchParam(searchParams, 'nomor')} />
          </Card>
        </Container>
      </section>
    </>
  );
}
