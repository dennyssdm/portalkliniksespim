import status from '@/data/implementation-status.json';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';

export default function StatusPage() {
  return (
    <>
      <PageHeader title="Implementation Status" description="Board status implementasi berbasis SOT untuk setiap fase pengerjaan." />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5">
            {status.phases.map((phase) => (
              <Card key={phase.id}>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">{phase.id}</p>
                    <h2 className="mt-2 text-2xl font-black text-polriBrown">{phase.name}</h2>
                  </div>
                  <span className="rounded-full bg-softBrown px-4 py-2 text-sm font-black text-polriBrown">{phase.status}</span>
                </div>
                <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {phase.items.map((item) => (
                    <div key={item.task} className="rounded-2xl border border-polriGold/20 px-4 py-3 text-sm">
                      <p className="font-bold text-zinc-900">{item.task}</p>
                      <p className="mt-1 text-polriMaroon">{item.status}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
