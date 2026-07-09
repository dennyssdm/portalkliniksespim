import { services } from '@/data/site';
import { LinkedCard } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  return (
    <LinkedCard href={service.href} className={cn(service.urgent && 'border-emergencyRed/40 bg-red-50')}>
      <div className={cn('mb-5 inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.18em]', service.urgent ? 'bg-emergencyRed text-white' : 'bg-softGold text-polriBrown')}>
        {service.urgent ? 'Emergency' : 'Pelayanan'}
      </div>
      <h3 className="text-xl font-black text-polriBlack">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-zinc-700">{service.summary}</p>
      <p className="mt-5 text-sm font-bold text-polriMaroon">Lihat detail →</p>
    </LinkedCard>
  );
}
