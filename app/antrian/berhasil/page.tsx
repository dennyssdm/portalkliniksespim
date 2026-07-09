import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';

type PageSearchParams = Record<string, string | string[] | undefined>;

function getSearchParam(searchParams: PageSearchParams | undefined, key: string) {
  const value = searchParams?.[key];
  return Array.isArray(value) ? value[0] : value;
}

export default function BerhasilPage({
  searchParams,
}: {
  searchParams?: PageSearchParams;
}) {
  const queueNumber = getSearchParam(searchParams, 'nomor') ?? 'KPS-017';
  const service = getSearchParam(searchParams, 'layanan') ?? 'Pelayanan Klinik';
  const visitDate = getSearchParam(searchParams, 'tanggal') || 'Sesuai tanggal kunjungan';
  const visitTime = getSearchParam(searchParams, 'jam') || 'Sesuai jam kunjungan';

  return (
    <>
      <PageHeader title="Pendaftaran Berhasil" description="Halaman konfirmasi setelah pasien berhasil melakukan pendaftaran antrian." />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Card className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Nomor Antrian</p>
            <h2 className="mt-4 text-4xl font-black text-polriBrown sm:text-5xl">{queueNumber}</h2>
            <div className="mx-auto mt-6 grid max-w-2xl gap-3 rounded-3xl bg-softBrown p-5 text-left text-sm leading-7 text-zinc-700 sm:grid-cols-3">
              <p><strong>Layanan:</strong><br />{service}</p>
              <p><strong>Tanggal:</strong><br />{visitDate}</p>
              <p><strong>Jam:</strong><br />{visitTime}</p>
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-700">Pasien diharapkan hadir sesuai jadwal yang dipilih dan membawa dokumen yang diperlukan. Nomor ini adalah hasil simulasi front-end.</p>
            <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={`/antrian/cek-status?nomor=${encodeURIComponent(queueNumber)}`} variant="secondary">Cek Status</ButtonLink>
              <ButtonLink href="/antrian/daftar">Daftar Lagi</ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
