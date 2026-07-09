import { cn } from '@/lib/utils';

export function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow?: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">{eyebrow}</p> : null}
      <h2 className="text-2xl font-black tracking-tight text-polriBlack sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-zinc-700">{description}</p> : null}
    </div>
  );
}
