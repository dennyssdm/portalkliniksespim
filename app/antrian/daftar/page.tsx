import { QueueForm } from '@/components/sections/queue-form';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';

export default function DaftarAntrianPage() {
  return (
    <>
      <PageHeader title="Daftar Antrian" description="Isi formulir pendaftaran awal untuk mendapatkan nomor antrian prototype." />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <QueueForm />
        </Container>
      </section>
    </>
  );
}
