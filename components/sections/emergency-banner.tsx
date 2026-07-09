import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';

export function EmergencyBanner() {
  return (
    <section className="bg-emergencyRed py-8 text-white">
      <Container className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-white/70">Unit Gawat Darurat</p>
          <h2 className="mt-2 text-xl font-black sm:text-2xl">Pelayanan awal untuk kondisi yang membutuhkan penanganan segera.</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-white/80">Pemeriksaan awal, pertolongan pertama, observasi sementara, stabilisasi pasien, serta koordinasi rujukan bila diperlukan.</p>
        </div>
        <ButtonLink href="/pelayanan/ugd" variant="ghost" className="shrink-0">Lihat UGD</ButtonLink>
      </Container>
    </section>
  );
}
