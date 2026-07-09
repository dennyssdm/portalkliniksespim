import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const variants: Record<Variant, string> = {
  primary: 'bg-polriGold text-polriBlack hover:bg-polriYellow shadow-gold',
  secondary: 'bg-polriBrown text-white hover:bg-polriMaroon shadow-soft',
  ghost: 'bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20',
  danger: 'bg-emergencyRed text-white hover:bg-polriMaroon shadow-soft',
};

export function ButtonLink({ href, children, variant = 'primary', className, onClick }: { href: string; children: React.ReactNode; variant?: Variant; className?: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={cn('focus-ring inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-center text-sm font-bold leading-tight transition sm:w-auto', variants[variant], className)}>
      {children}
    </Link>
  );
}
